import { useEffect } from 'react';
import { useLocation } from 'react-router';
import { pageMeta } from '../data/meta.js';

// Keeps the title, description and scroll position right when the page changes.
export function usePageChange() {
  const { pathname, hash, key } = useLocation();

  useEffect(() => {
    const meta = pageMeta[pathname.replace(/(.)\/$/, '$1')];
    document.title = meta?.title ?? 'Page not found';
    if (meta) document.querySelector('meta[name="description"]')?.setAttribute('content', meta.description);
  }, [pathname]);

  useEffect(() => {
    if (hash) document.getElementById(hash.slice(1))?.scrollIntoView();
    else window.scrollTo({ top: 0, behavior: 'instant' });
  }, [pathname, hash, key]);
}
