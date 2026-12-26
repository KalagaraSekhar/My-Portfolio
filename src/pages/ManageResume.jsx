import { useCallback, useEffect, useRef, useState } from 'react';
import { CircleAlert, CircleCheck, Eye, FileUp, LogOut } from 'lucide-react';
import Button from '../components/Button.jsx';
import { resumeConfig } from '../config/site.js';
import { refreshResume } from '../hooks/useResume.js';
import { getPublishedResume } from '../lib/publicResume.js';
import * as admin from '../lib/resumeAdmin.js';
import { checkResumeFile, formatDate, formatSize } from '../lib/resumeFile.js';

// Anyone can open this address, but only the owner's account can use it. The
// database rules enforce that, not this page.

const field = 'mt-1.5 block min-h-11 w-full rounded-md border border-line bg-ink px-4 text-base text-text';
const card = 'rounded-xl border border-line bg-panel p-6 sm:p-8';

function Message({ message }) {
  const box = useRef(null);
  useEffect(() => {
    if (message) box.current?.scrollIntoView({ block: 'nearest' });
  }, [message]);
  return (
    <div ref={box} role="status" className="min-h-7 scroll-mt-24">
      {message && (
        <p className={`flex gap-3 ${message.ok ? 'text-cyan' : 'text-violet'}`}>
          {message.ok ? (
            <CircleCheck size={20} aria-hidden="true" className="mt-1 shrink-0" />
          ) : (
            <CircleAlert size={20} aria-hidden="true" className="mt-1 shrink-0" />
          )}
          {message.text}
        </p>
      )}
    </div>
  );
}

function readable(error) {
  const text = error?.message ?? '';
  if (/failed to fetch|network|load failed/i.test(text)) return 'Could not reach the storage service. Check your connection and try again.';
  if (/invalid login credentials/i.test(text)) return 'That email and password do not match.';
  if (/row-level security|not authorized|unauthorized/i.test(text)) return 'This account is not allowed to do that.';
  if (/exceeded the maximum/i.test(text)) return `The file is larger than ${formatSize(resumeConfig.maxBytes)}.`;
  if (/jwt expired|session/i.test(text)) return 'Your sign-in has expired. Sign in again.';
  return text || 'Something went wrong. Try again.';
}

function SignIn() {
  const [message, setMessage] = useState(null);
  const [busy, setBusy] = useState(false);

  async function submit(event) {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    setBusy(true);
    setMessage(null);
    try {
      await admin.signIn(form.get('email').trim(), form.get('password'));
    } catch (error) {
      setMessage({ ok: false, text: readable(error) });
      setBusy(false);
    }
  }

  return (
    <form onSubmit={submit} className={`${card} max-w-md space-y-5`}>
      <label className="block">
        Email
        <input name="email" type="email" autoComplete="username" required className={field} />
      </label>
      <label className="block">
        Password
        <input name="password" type="password" autoComplete="current-password" required className={field} />
      </label>
      <Button type="submit" disabled={busy} className="w-full">
        {busy ? 'Signing in' : 'Sign in'}
      </Button>
      <Message message={message} />
    </form>
  );
}

function Manager() {
  const [published, setPublished] = useState(null);
  const [versions, setVersions] = useState([]);
  const [file, setFile] = useState(null); // { file, url }
  const [draft, setDraft] = useState(null); // path of the upload waiting to be published
  const [confirming, setConfirming] = useState(null);
  const [busy, setBusy] = useState('');
  const [message, setMessage] = useState(null);
  const input = useRef(null);

  const load = useCallback(async () => {
    const [current, list] = await Promise.all([getPublishedResume(), admin.listVersions()]);
    setPublished(current);
    setVersions(list);
  }, []);

  useEffect(() => {
    let ignore = false;
    Promise.all([getPublishedResume(), admin.listVersions()])
      .then(([current, list]) => {
        if (ignore) return;
        setPublished(current);
        setVersions(list);
      })
      .catch((error) => !ignore && setMessage({ ok: false, text: readable(error) }));
    return () => {
      ignore = true;
    };
  }, []);

  useEffect(() => () => file && URL.revokeObjectURL(file.url), [file]);

  async function run(label, task) {
    setBusy(label);
    setMessage(null);
    try {
      await task();
    } catch (error) {
      setMessage({ ok: false, text: readable(error) });
    } finally {
      setBusy('');
    }
  }

  const choose = (event) => {
    const chosen = event.target.files[0];
    setDraft(null);
    setFile(null);
    if (!chosen) return undefined;
    return run('check', async () => {
      const problem = await checkResumeFile(chosen);
      if (problem) {
        event.target.value = '';
        setMessage({ ok: false, text: problem });
        return;
      }
      setFile({ file: chosen, url: URL.createObjectURL(chosen) });
    });
  };

  const upload = () =>
    run('upload', async () => {
      const path = await admin.uploadVersion(file.file);
      setDraft(path);
      setMessage({ ok: true, text: 'Uploaded privately. Nothing changes for visitors until you choose Publish Resume.' });
      await load();
    });

  const publish = (path, allowOlder = false) =>
    run('publish', async () => {
      try {
        await admin.publish({ path, expectedPath: published?.path, allowOlder });
      } catch (error) {
        await load().catch(() => {});
        throw error;
      }
      setConfirming(null);
      setDraft(null);
      setFile(null);
      if (input.current) input.current.value = '';
      await Promise.all([load(), refreshResume()]);
      const confirmed = await admin.visitorsGet(path).catch(() => false);
      setMessage(
        confirmed
          ? { ok: true, text: 'Published. A test download confirms that visitors now get this version.' }
          : { ok: false, text: 'Published, but the test download did not match. Wait a minute, then try the public button.' },
      );
    });

  const preview = (path) => {
    // Opened before the request, or the browser would block it as a pop-up.
    const tab = window.open('', '_blank');
    return run('preview', async () => {
      try {
        const url = await admin.previewUrl(path);
        if (tab) tab.location = url;
        else window.location.assign(url);
      } catch (error) {
        tab?.close();
        throw error;
      }
    });
  };

  const isPublished = (path) => path === published?.path;
  const isOlder = (version) => published && new Date(version.uploadedAt) < new Date(published.uploaded_at);

  return (
    <div className="space-y-6">
      <Message message={message} />

      <section aria-labelledby="current-title" className={card}>
        <h2 id="current-title" className="text-2xl font-medium">
          Public resume
        </h2>
        {published ? (
          <p className="mt-2 text-muted">
            Published {formatDate(published.published_at)}, {formatSize(published.file_size)}. Visitors download it as {resumeConfig.downloadName}.
          </p>
        ) : (
          <p className="mt-2 text-muted">Nothing is published yet.</p>
        )}
      </section>

      <section aria-labelledby="upload-title" className={card}>
        <h2 id="upload-title" className="text-2xl font-medium">
          Upload a new version
        </h2>
        <label className="mt-4 block text-muted">
          PDF, up to {formatSize(resumeConfig.maxBytes)}
          <input
            ref={input}
            type="file"
            accept="application/pdf,.pdf"
            onChange={choose}
            disabled={Boolean(busy)}
            className="mt-2 block w-full text-text file:mr-4 file:min-h-11 file:cursor-pointer file:rounded-md file:border file:border-solid file:border-line file:bg-raised file:px-4 file:text-text"
          />
        </label>
        {file && (
          <div className="mt-6">
            <p>
              {file.file.name}, {formatSize(file.file.size)}
            </p>
            <iframe src={file.url} title="Preview of the chosen PDF" className="mt-3 hidden h-[36rem] w-full rounded-lg border border-line bg-white sm:block" />
            <a href={file.url} target="_blank" rel="noopener noreferrer" className="mt-2 inline-flex min-h-11 items-center gap-2 text-blue hover:underline">
              <Eye size={18} aria-hidden="true" /> Open the preview in a new tab
            </a>
            <div className="mt-4 flex flex-wrap gap-3">
              <Button onClick={upload} disabled={Boolean(busy || draft)} variant={draft ? 'secondary' : 'primary'}>
                <FileUp size={18} aria-hidden="true" /> {busy === 'upload' ? 'Uploading' : draft ? 'Uploaded' : 'Upload'}
              </Button>
              <Button onClick={() => publish(draft)} disabled={Boolean(busy || !draft)} variant={draft ? 'primary' : 'secondary'}>
                {busy === 'publish' ? 'Publishing' : 'Publish Resume'}
              </Button>
            </div>
          </div>
        )}
      </section>

      {versions.length > 0 && (
        <section aria-labelledby="versions-title" className={card}>
          <h2 id="versions-title" className="text-2xl font-medium">
            All versions
          </h2>
          <p className="mt-1 text-muted">Only you can see these. Visitors can reach the published one and no other.</p>
          <ul className="mt-4 divide-y divide-line border-t border-line">
            {versions.map((version) => (
              <li key={version.path} className="flex flex-wrap items-center justify-between gap-x-6 gap-y-2 py-4">
                <p>
                  {formatDate(version.uploadedAt)}, {formatSize(version.size)}
                  {isPublished(version.path) && <span className="ml-3 text-cyan">Public</span>}
                </p>
                <div className="flex flex-wrap gap-2">
                  <Button variant="secondary" onClick={() => preview(version.path)} disabled={Boolean(busy)}>
                    Preview
                  </Button>
                  {!isPublished(version.path) &&
                    (confirming === version.path ? (
                      <Button onClick={() => publish(version.path, true)} disabled={Boolean(busy)}>
                        Yes, go back to this version
                      </Button>
                    ) : (
                      <Button
                        variant="secondary"
                        disabled={Boolean(busy)}
                        onClick={() => (isOlder(version) ? setConfirming(version.path) : publish(version.path))}
                      >
                        {isOlder(version) ? 'Use this older version' : 'Publish'}
                      </Button>
                    ))}
                </div>
              </li>
            ))}
          </ul>
        </section>
      )}

      <Button variant="secondary" onClick={() => admin.signOut()}>
        <LogOut size={18} aria-hidden="true" /> Sign out
      </Button>
    </div>
  );
}

export default function ManageResume() {
  const configured = Boolean(resumeConfig.supabase);
  const [session, setSession] = useState(undefined);
  const [owner, setOwner] = useState(null); // { userId, allowed }
  const userId = session?.user.id;

  useEffect(() => (configured ? admin.onSessionChange(setSession) : undefined), [configured]);

  useEffect(() => {
    if (!userId) return undefined;
    let ignore = false;
    // Outside the auth callback, as Supabase advises.
    admin
      .isOwner()
      .then((allowed) => !ignore && setOwner({ userId, allowed }))
      .catch((error) => !ignore && setOwner({ userId, allowed: false, error: readable(error) }));
    return () => {
      ignore = true;
    };
  }, [userId]);

  const checked = owner && owner.userId === userId ? owner : null;

  return (
    <div className="mx-auto min-h-[70vh] max-w-4xl px-5 py-12 sm:px-8">
      <h1 className="text-4xl font-semibold md:text-5xl">Manage resume</h1>
      <div className="mt-8">
        {!configured && <p className="max-w-xl text-lg text-muted">Resume uploads are not set up on this site yet.</p>}
        {configured && session === undefined && <p className="text-muted">Checking your sign-in</p>}
        {configured && session === null && <SignIn />}
        {session && !checked && <p className="text-muted">Checking your account</p>}
        {checked?.allowed && <Manager />}
        {checked && !checked.allowed && (
          <div className={`${card} max-w-md`}>
            <p>{checked.error ?? 'This account cannot manage the resume.'}</p>
            <Button variant="secondary" onClick={() => admin.signOut()} className="mt-5">
              Sign out
            </Button>
          </div>
        )}
      </div>
    </div>
  );
}
