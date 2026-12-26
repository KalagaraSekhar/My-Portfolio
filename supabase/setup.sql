-- Resume storage for the portfolio.
--
-- Before you run this:
--   1. Create your own user in Authentication > Users.
--   2. Set owner_email near the end of this file to that user's email.
-- Then paste the whole file into the SQL Editor and run it.
-- It is safe to run again.
--
-- How it works:
--   * One private bucket holds every uploaded PDF. Uploads cannot be changed.
--   * One row in public.published_resume names the PDF that visitors may read.
--   * Publishing changes only that row, so a failed upload changes nothing.

-- 1. Who may manage the resume ------------------------------------------------

create schema if not exists private;
revoke all on schema private from public;
grant usage on schema private to authenticated;

create table if not exists private.resume_owner (
  only_one boolean primary key default true check (only_one),
  user_id uuid not null references auth.users (id) on delete cascade
);
alter table private.resume_owner enable row level security;
revoke all on private.resume_owner from public, anon, authenticated;

create or replace function private.is_resume_owner()
returns boolean
language sql
stable
security definer
set search_path = ''
as $$
  select exists (
    select 1 from private.resume_owner o where o.user_id = (select auth.uid())
  );
$$;
revoke all on function private.is_resume_owner() from public;
grant execute on function private.is_resume_owner() to authenticated;

create or replace function public.is_resume_owner()
returns boolean
language sql
stable
security invoker
set search_path = ''
as $$ select private.is_resume_owner(); $$;
revoke all on function public.is_resume_owner() from public, anon;
grant execute on function public.is_resume_owner() to authenticated;

-- 2. Which PDF is public --------------------------------------------------------

create table if not exists public.published_resume (
  only_one boolean primary key default true check (only_one),
  path text not null,
  file_size bigint not null,
  uploaded_at timestamptz not null,
  published_at timestamptz not null default now()
);
alter table public.published_resume enable row level security;
revoke all on public.published_resume from public, anon, authenticated;
grant select on public.published_resume to anon, authenticated;

drop policy if exists "Anyone can see which resume is published" on public.published_resume;
create policy "Anyone can see which resume is published"
  on public.published_resume for select
  to anon, authenticated
  using (true);

-- 3. The private bucket: PDF only, 5 MB at most ---------------------------------

insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values ('resumes', 'resumes', false, 5242880, array['application/pdf'])
on conflict (id) do update
  set public = false,
      file_size_limit = excluded.file_size_limit,
      allowed_mime_types = excluded.allowed_mime_types;

drop policy if exists "Visitors can read only the published resume" on storage.objects;
create policy "Visitors can read only the published resume"
  on storage.objects for select
  to anon, authenticated
  using (
    bucket_id = 'resumes'
    and exists (select 1 from public.published_resume p where p.path = objects.name)
  );

drop policy if exists "Owner can read every resume version" on storage.objects;
create policy "Owner can read every resume version"
  on storage.objects for select
  to authenticated
  using (bucket_id = 'resumes' and (select private.is_resume_owner()));

drop policy if exists "Owner can upload new resume versions" on storage.objects;
create policy "Owner can upload new resume versions"
  on storage.objects for insert
  to authenticated
  with check (
    bucket_id = 'resumes'
    and name ~ '^versions/[A-Za-z0-9_-]+\.pdf$'
    and (select private.is_resume_owner())
  );

-- There is no update or delete policy on purpose: a version never changes.

-- 4. Publishing -------------------------------------------------------------------

create or replace function public.publish_resume(
  new_path text,
  expected_path text default null,
  allow_older boolean default false
)
returns public.published_resume
language plpgsql
security definer
set search_path = ''
as $$
declare
  current_row public.published_resume;
  file record;
  result public.published_resume;
begin
  if not private.is_resume_owner() then
    raise exception 'Only the portfolio owner can publish a resume.' using errcode = '42501';
  end if;

  -- One publish at a time.
  perform pg_advisory_xact_lock(hashtext('publish_resume'));

  select o.name, o.created_at, (o.metadata ->> 'size')::bigint as size, o.metadata ->> 'mimetype' as mimetype
    into file
    from storage.objects o
   where o.bucket_id = 'resumes' and o.name = new_path;
  if not found then
    raise exception 'That upload does not exist.' using errcode = 'P0002';
  end if;
  if file.mimetype is distinct from 'application/pdf' or coalesce(file.size, 0) = 0 then
    raise exception 'That upload is not a complete PDF.' using errcode = '22023';
  end if;

  select * into current_row from public.published_resume where only_one;
  if current_row.path is distinct from expected_path then
    raise exception 'A different version was published in the meantime. Reload and try again.' using errcode = '40001';
  end if;
  if current_row.uploaded_at > file.created_at and not allow_older then
    raise exception 'A newer version is already published.' using errcode = '22023';
  end if;

  insert into public.published_resume as r (only_one, path, file_size, uploaded_at, published_at)
  values (true, file.name, file.size, file.created_at, now())
  on conflict (only_one) do update
    set path = excluded.path,
        file_size = excluded.file_size,
        uploaded_at = excluded.uploaded_at,
        published_at = excluded.published_at
  returning r.* into result;
  return result;
end;
$$;
revoke all on function public.publish_resume(text, text, boolean) from public, anon;
grant execute on function public.publish_resume(text, text, boolean) to authenticated;

-- 5. Your account -------------------------------------------------------------------

do $$
declare
  owner_email constant text := '2400032407cse3@gmail.com';
  owner_id uuid;
begin
  select id into owner_id from auth.users where lower(email) = lower(owner_email);
  if owner_id is null then
    raise exception 'No user with the email % yet. Create it in Authentication > Users, then run this file again.', owner_email;
  end if;
  insert into private.resume_owner (only_one, user_id) values (true, owner_id)
  on conflict (only_one) do update set user_id = excluded.user_id;
end;
$$;
