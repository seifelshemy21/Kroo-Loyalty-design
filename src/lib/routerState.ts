import {
  createContext,
  useCallback,
  useContext,
  useMemo,
} from 'react';

export interface RouterContextValue {
  pathname: string;
  search: string;
  navigate: (to: string, options?: { replace?: boolean }) => void;
}

export const RouterContext = createContext<RouterContextValue | null>(null);

export function useRouterContext(): RouterContextValue {
  const ctx = useContext(RouterContext);
  if (!ctx) {
    throw new Error('Router hooks must be used inside RouterProvider');
  }
  return ctx;
}

export function useLocation() {
  const { pathname, search } = useRouterContext();
  return { pathname, search };
}

export function useNavigate() {
  const { navigate } = useRouterContext();
  return navigate;
}

export function useSearchParams(): [
  URLSearchParams,
  (
    updater:
      | URLSearchParams
      | Record<string, string | undefined | null>
      | ((prev: URLSearchParams) => URLSearchParams),
    options?: { replace?: boolean },
  ) => void,
] {
  const { pathname, search, navigate } = useRouterContext();
  const params = useMemo(() => new URLSearchParams(search), [search]);

  const setParams = useCallback(
    (
      updater:
        | URLSearchParams
        | Record<string, string | undefined | null>
        | ((prev: URLSearchParams) => URLSearchParams),
      options?: { replace?: boolean },
    ) => {
      const current = new URLSearchParams(search);
      let nextParams: URLSearchParams;

      if (typeof updater === 'function') {
        nextParams = updater(current);
      } else if (updater instanceof URLSearchParams) {
        nextParams = updater;
      } else {
        nextParams = new URLSearchParams(current);
        for (const [k, v] of Object.entries(updater)) {
          if (v === undefined || v === null || v === '') {
            nextParams.delete(k);
          } else {
            nextParams.set(k, v);
          }
        }
      }

      const qs = nextParams.toString();
      const target = qs ? `${pathname}?${qs}` : pathname;
      navigate(target, options);
    },
    [navigate, pathname, search],
  );

  return [params, setParams];
}

export function matchCafeProductPath(pathname: string): string | null {
  const prefix = '/cafe/product/';
  if (!pathname.startsWith(prefix)) return null;
  const rest = pathname.slice(prefix.length);
  if (!rest || rest.includes('/')) return null;
  return decodeURIComponent(rest);
}
