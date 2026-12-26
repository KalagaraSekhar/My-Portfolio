import { resumeConfig } from '../config/site.js';

export const formatSize = (bytes) =>
  bytes < 1024 * 1024 ? `${Math.max(1, Math.round(bytes / 1024))} KB` : `${(bytes / 1024 / 1024).toFixed(1)} MB`;

export const formatDate = (value) => new Date(value).toLocaleString(undefined, { dateStyle: 'medium', timeStyle: 'short' });

// Returns a message to show, or null when the file can be uploaded.
export async function checkResumeFile(file) {
  if (!/\.pdf$/i.test(file.name)) return 'Choose a file that ends in .pdf.';
  if (file.type && file.type !== 'application/pdf') return 'This file is not a PDF. Export your resume as a PDF and try again.';
  if (file.size === 0) return 'This file is empty.';
  if (file.size > resumeConfig.maxBytes) {
    return `This file is ${formatSize(file.size)}. The limit is ${formatSize(resumeConfig.maxBytes)}.`;
  }
  const start = await file.slice(0, 1024).text();
  if (!start.includes('%PDF-')) return 'This file has a .pdf name, but it is not a PDF inside.';
  const end = await file.slice(-2048).text();
  if (!end.includes('%%EOF')) return 'This PDF looks cut off. Export it again and retry.';
  return null;
}

export async function sha256(blob) {
  const digest = await crypto.subtle.digest('SHA-256', await blob.arrayBuffer());
  return [...new Uint8Array(digest)].map((byte) => byte.toString(16).padStart(2, '0')).join('');
}
