'use client';

import { useEffect } from 'react';

/** Re-aligns to the #section in the URL once images and fonts have shifted the layout. */
export default function HashScroll() {
  useEffect(() => {
    const go = () => {
      const id = decodeURIComponent(window.location.hash.slice(1));
      if (id) document.getElementById(id)?.scrollIntoView({ behavior: 'instant' as ScrollBehavior });
    };
    const timers = [150, 600, 1200].map((ms) => window.setTimeout(go, ms));
    window.addEventListener('hashchange', go);
    return () => {
      timers.forEach(clearTimeout);
      window.removeEventListener('hashchange', go);
    };
  }, []);
  return null;
}
