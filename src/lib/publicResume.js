import { resumeConfig } from '../config/site.js';

// What a visitor's browser does. It uses two plain requests, so the public
// pages do not load the Supabase library.

const { supabase, bucket, downloadName } = resumeConfig;

async function request(path, options = {}) {
  const response = await fetch(`${supabase.url}${path}`, {
    ...options,
    cache: 'no-store',
    headers: { apikey: supabase.key, Authorization: `Bearer ${supabase.key}`, ...options.headers },
  });
  if (!response.ok) throw new Error(`Resume request failed (${response.status})`);
  return response.json();
}

// Resolves to the published version, or null when nothing is published.
export async function getPublishedResume() {
  const rows = await request('/rest/v1/published_resume?select=path,file_size,uploaded_at,published_at');
  return rows[0] ?? null;
}

// Looks up the current version each time, then makes a link that works for a
// minute and downloads with the right file name.
export async function createDownloadUrl() {
  const published = await getPublishedResume();
  if (!published) return null;
  const { signedURL } = await request(`/storage/v1/object/sign/${bucket}/${published.path}`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ expiresIn: 60 }),
  });
  return `${supabase.url}/storage/v1${signedURL}&download=${encodeURIComponent(downloadName)}`;
}
