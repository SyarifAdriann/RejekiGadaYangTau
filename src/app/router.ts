import { useEffect, useState } from 'preact/hooks';
import type { BaseLocationHook } from 'wouter-preact';

const currentHash = (): string => {
  if (typeof window === 'undefined') return '/';
  const hash = window.location.hash.replace(/^#/, '');
  return hash.startsWith('/') ? hash : '/' + hash;
};

export const useHashLocation: BaseLocationHook = () => {
  const [loc, setLoc] = useState<string>(currentHash());

  useEffect(() => {
    if (typeof window === 'undefined') return;
    const handler = () => setLoc(currentHash());
    window.addEventListener('hashchange', handler);
    return () => window.removeEventListener('hashchange', handler);
  }, []);

  const navigate = (to: string, options?: { replace?: boolean }) => {
    if (typeof window === 'undefined') return;
    const cleanTo = to.startsWith('/') ? to : '/' + to;
    const target = '#' + cleanTo;
    if (options?.replace) {
      window.location.replace(target);
    } else {
      window.location.hash = target;
    }
    setLoc(cleanTo);
  };

  return [loc, navigate];
};
