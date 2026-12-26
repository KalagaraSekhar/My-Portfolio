import { createClient } from '@supabase/supabase-js';
import { resumeConfig } from '../config/site.js';
import { createDownloadUrl } from './publicResume.js';
import { sha256 } from './resumeFile.js';

// Used only by the owner's page. Hiding buttons is not the protection here:
// the rules in supabase/setup.sql refuse everyone except the owner.

const { supabase, bucket } = resumeConfig;
const client = supabase && createClient(supabase.url, supabase.key);

// A lost connection must not leave the page waiting for ever. A late upload is
// harmless, because it stays private.
const UPLOAD_LIMIT_MS = 90_000;
const withLimit = (promise) => {
  let timer;
  const limit = new Promise((_, reject) => {
    timer = setTimeout(() => reject(new Error('The upload took too long. Check your connection and try again.')), UPLOAD_LIMIT_MS);
  });
  return Promise.race([promise, limit]).finally(() => clearTimeout(timer));
};

const unwrap = ({ data, error }) => {
  if (error) throw error;
  return data;
};

export const onSessionChange = (callback) => {
  const { data } = client.auth.onAuthStateChange((_event, session) => callback(session));
  return () => data.subscription.unsubscribe();
};
export const signIn = async (email, password) => unwrap(await client.auth.signInWithPassword({ email, password }));
export const signOut = async () => client.auth.signOut({ scope: 'local' });
export const isOwner = async () => unwrap(await client.rpc('is_resume_owner'));

export async function listVersions() {
  const files = unwrap(
    await client.storage.from(bucket).list('versions', { limit: 100, sortBy: { column: 'created_at', order: 'desc' } }),
  );
  return files
    .filter((file) => file.id)
    .map((file) => ({ path: `versions/${file.name}`, size: file.metadata?.size ?? 0, uploadedAt: file.created_at }));
}

// Every upload gets a new name, so it can never replace an existing version.
export async function uploadVersion(file) {
  const stamp = new Date().toISOString().replace(/\D/g, '').slice(0, 14);
  const path = `versions/${stamp}-${crypto.randomUUID()}.pdf`;
  const upload = client.storage.from(bucket).upload(path, file, { contentType: 'application/pdf', upsert: false, cacheControl: '0' });
  unwrap(await withLimit(upload));
  return path;
}

export const previewUrl = async (path) => unwrap(await client.storage.from(bucket).createSignedUrl(path, 300)).signedUrl;

export const publish = async ({ path, expectedPath, allowOlder = false }) =>
  unwrap(await client.rpc('publish_resume', { new_path: path, expected_path: expectedPath ?? null, allow_older: allowOlder }));

// Downloads the resume exactly as a visitor would and compares it with the
// version that was meant to be published.
export async function visitorsGet(path) {
  const url = await createDownloadUrl();
  if (!url) return false;
  const [response, expected] = await Promise.all([fetch(url, { cache: 'no-store' }), client.storage.from(bucket).download(path)]);
  if (!response.ok) return false;
  return (await sha256(await response.blob())) === (await sha256(unwrap(expected)));
}
