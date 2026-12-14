import {
  useCallback,
  useEffect,
  useMemo,
  useState,
  type AnchorHTMLAttributes,
  type MouseEvent,
  type ReactNode,
} from 'react';
import { RouterContext, useRouterContext } from './routerState';

function normalizeTo(to: string): { pathname: string; search: string } {
  const [rawPath, rawSearch = ''] = to.split('?');
  const pathname = rawPath ? (rawPath.startsWith('/') ? rawPath : `/${rawPath}`) : '/';
  const cleanPath =
    pathname.length > 1 && pathname.endsWith('/') ? pathname.slice(0, -1) : pathname;
  const search = rawSearch ? `?${rawSearch}` : '';
  return { pathname: cleanPath, search };
}

function prefersReducedMotion(): boolean {
  return (
    typeof window !== 'undefined' &&
    typeof window.matchMedia === 'function' &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches
  );
}

export function RouterProvider({ children }: { children: ReactNode }) {
  const [locationState, setLocationState] = useState<{ pathname: string; search: string }>(() => {
    if (typeof window === 'undefined') return { pathname: '/', search: '' };
    return normalizeTo(`${window.location.pathname}${window.location.search}`);
  });

  useEffect(() => {
    const onPopState = () => {
      setLocationState(normalizeTo(`${window.location.pathname}${window.location.search}`));
    };
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  const navigate = useCallback((to: string, options?: { replace?: boolean }) => {
    const next = normalizeTo(to);
    const url = `${next.pathname}${next.search}`;
    const currentUrl = `${window.location.pathname}${window.location.search}`;
    if (url !== currentUrl) {
      if (options?.replace) {
        window.history.replaceState(null, '', url);
      } else {
        window.history.pushState(null, '', url);
      }
    }
    setLocationState(next);
    window.scrollTo({
      top: 0,
      behavior: prefersReducedMotion() ? 'auto' : 'smooth',
    });
  }, []);

  const value = useMemo(
    () => ({
      pathname: locationState.pathname,
      search: locationState.search,
      navigate,
    }),
    [locationState.pathname, locationState.search, navigate],
  );

  return <RouterContext.Provider value={value}>{children}</RouterContext.Provider>;
}

interface LinkProps extends Omit<AnchorHTMLAttributes<HTMLAnchorElement>, 'href'> {
  to: string;
  replace?: boolean;
}

export function Link({ to, replace, onClick, children, ...rest }: LinkProps) {
  const { navigate } = useRouterContext();

  const handleClick = (e: MouseEvent<HTMLAnchorElement>) => {
    onClick?.(e);
    if (
      e.defaultPrevented ||
      e.button !== 0 ||
      e.metaKey ||
      e.altKey ||
      e.ctrlKey ||
      e.shiftKey
    ) {
      return;
    }
    e.preventDefault();
    navigate(to, { replace });
  };

  return (
    <a href={to} onClick={handleClick} {...rest}>
      {children}
    </a>
  );
}
