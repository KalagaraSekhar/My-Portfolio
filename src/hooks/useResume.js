import { useEffect, useSyncExternalStore } from 'react';
import { resumeConfig } from '../config/site.js';
import { getPublishedResume } from '../lib/publicResume.js';

// One lookup shared by every resume button on the page.
// status: 'checking' | 'online' | 'bundled' | 'unavailable'
const fallback = resumeConfig.bundledUrl ? 'bundled' : 'unavailable';
let status = resumeConfig.supabase ? 'checking' : fallback;
let started = false;
const listeners = new Set();

const setStatus = (next) => {
  status = next;
  listeners.forEach((listener) => listener());
};

export async function refreshResume() {
  if (!resumeConfig.supabase) return;
  try {
    setStatus((await getPublishedResume()) ? 'online' : fallback);
  } catch {
    setStatus(fallback);
  }
}

const subscribe = (listener) => {
  listeners.add(listener);
  return () => listeners.delete(listener);
};

export function useResume() {
  useEffect(() => {
    if (started) return;
    started = true;
    refreshResume();
  }, []);
  return useSyncExternalStore(subscribe, () => status);
}
