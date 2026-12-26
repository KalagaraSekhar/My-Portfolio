import { useState } from 'react';
import { Download } from 'lucide-react';
import { resumeConfig } from '../config/site.js';
import { useResume } from '../hooks/useResume.js';
import { createDownloadUrl } from '../lib/publicResume.js';
import Button from './Button.jsx';

// The label and behaviour for the current state of the public resume. Shared
// by the button below and the card in Professional Presence.
export function useResumeAction() {
  const status = useResume();
  const [step, setStep] = useState('idle');

  async function download() {
    if (step === 'busy') return;
    setStep('busy');
    try {
      const url = await createDownloadUrl();
      if (!url) throw new Error('Nothing is published');
      window.location.assign(url);
      setStep('idle');
    } catch {
      setStep('failed');
    }
  }

  if (status === 'unavailable') return { to: '/#contact', label: 'Request Resume' };
  if (status === 'bundled') return { href: resumeConfig.bundledUrl, download: resumeConfig.downloadName, label: 'Download Resume' };
  const labels = { idle: 'Download Resume', busy: 'Preparing download', failed: 'Download failed. Try again' };
  return { onDownload: download, busy: status === 'checking' || step === 'busy', label: labels[step] };
}

export default function ResumeButton({ variant = 'secondary', className = '', onClick }) {
  const { label, onDownload, busy, ...link } = useResumeAction();
  if (link.to || link.href) {
    return (
      <Button {...link} variant={variant} className={className} onClick={onClick}>
        {link.href && <Download size={18} aria-hidden="true" />}
        {label}
      </Button>
    );
  }
  return (
    <Button variant={variant} className={className} aria-disabled={busy || undefined} onClick={busy ? undefined : onDownload}>
      <Download size={18} aria-hidden="true" />
      <span aria-live="polite">{label}</span>
    </Button>
  );
}
