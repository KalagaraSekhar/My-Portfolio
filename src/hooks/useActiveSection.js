import { useEffect, useState } from 'react';

// Returns the id of the section currently under the header.
// Pass a stable array, or the listeners are attached again on every render.
export function useActiveSection(ids, enabled) {
  const [active, setActive] = useState(ids[0]);

  useEffect(() => {
    if (!enabled) return undefined;
    let frame = 0;
    const update = () => {
      frame = 0;
      const atBottom = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4;
      let current = null;
      let currentTop = -Infinity;
      let lowest = null;
      let lowestTop = -Infinity;
      for (const id of ids) {
        const element = document.getElementById(id);
        if (!element) continue;
        const { top } = element.getBoundingClientRect();
        if (top <= window.innerHeight * 0.35 && top > currentTop) [current, currentTop] = [id, top];
        if (top > lowestTop) [lowest, lowestTop] = [id, top];
      }
      setActive((atBottom ? lowest : current) ?? ids[0]);
    };
    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    schedule();
    window.addEventListener('scroll', schedule, { passive: true });
    window.addEventListener('resize', schedule);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener('scroll', schedule);
      window.removeEventListener('resize', schedule);
    };
  }, [ids, enabled]);

  return enabled ? active : null;
}
