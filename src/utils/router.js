import { useCallback, useEffect, useState } from 'react';

export const VALID_ROUTES = ['/', '/facilities', '/gallery', '/attractions', '/contact'];

export function normalizePathname(rawPathname) {
  if (!rawPathname || rawPathname === '/') return '/';
  const clean = rawPathname.replace(/\/+$/, '') || '/';
  return VALID_ROUTES.includes(clean) ? clean : '/';
}

function scrollToTarget(hash) {
  if (!hash) {
    window.scrollTo({ top: 0, behavior: 'smooth' });
    return;
  }
  const id = hash.replace(/^#/, '');
  window.requestAnimationFrame(() => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  });
}

export function useRouter() {
  const [pathname, setPathname] = useState(() =>
    normalizePathname(typeof window !== 'undefined' ? window.location.pathname : '/')
  );

  useEffect(() => {
    const onPopState = () => {
      setPathname(normalizePathname(window.location.pathname));
      scrollToTarget(window.location.hash);
    };
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  const navigate = useCallback((to) => {
    if (!to) return;
    const [rawPath, rawHash] = to.split('#');
    const targetPath = normalizePathname(rawPath || '/');
    const targetHash = rawHash ? `#${rawHash}` : '';
    const fullUrl = `${targetPath}${targetHash}`;

    if (window.location.pathname + window.location.hash !== fullUrl) {
      window.history.pushState({}, '', fullUrl);
    }

    setPathname(targetPath);

    if (targetHash) {
      setTimeout(() => scrollToTarget(targetHash), 40);
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }, []);

  return { pathname, navigate };
}
