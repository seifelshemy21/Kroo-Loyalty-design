import { useCallback, useEffect, useState } from 'react';
import { getLabStateOverride } from '../services/mock';

interface AsyncState<T> {
  data: T | null;
  cachedData: T | null;
  loading: boolean;
  error: unknown;
  reload: () => void;
}

export function useAsyncData<T>(
  fetcher: () => Promise<T>,
  deps: ReadonlyArray<unknown>,
  cacheScope?: string,
): AsyncState<T> {
  const [reloadCount, setReloadCount] = useState<number>(0);
  const requestKey = `${JSON.stringify(deps)}#${reloadCount}`;
  const scopeKey = cacheScope ?? JSON.stringify(deps.slice(0, 1));

  const [settled, setSettled] = useState<{
    key: string;
    scope: string;
    data: T | null;
    lastData: T | null;
    error: unknown;
  }>({
    key: '',
    scope: scopeKey,
    data: null,
    lastData: null,
    error: null,
  });

  const reload = useCallback(() => {
    setReloadCount((c) => c + 1);
  }, []);

  useEffect(() => {
    let cancelled = false;

    fetcher()
      .then((res) => {
        if (!cancelled) {
          setSettled({
            key: requestKey,
            scope: scopeKey,
            data: res,
            lastData: res,
            error: null,
          });
        }
      })
      .catch((err: unknown) => {
        if (!cancelled) {
          setSettled((prev) => ({
            key: requestKey,
            scope: scopeKey,
            data: null,
            lastData: prev.scope === scopeKey ? prev.lastData : null,
            error: err,
          }));
        }
      });

    return () => {
      cancelled = true;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [requestKey, scopeKey]);

  const override = getLabStateOverride();
  const pending = settled.key !== requestKey;
  const sameScopeHasData =
    settled.scope === scopeKey && settled.lastData !== null && override === 'normal';

  // Keep displaying current scope data seamlessly during background refreshes (e.g. after redemption)
  // while still showing full skeletons on initial load or when the Loading override is active.
  const loading = pending && !sameScopeHasData;
  const activeData = pending && sameScopeHasData ? settled.lastData : settled.data;

  const allowOfflineCache = override !== 'error_offline_nocache';

  return {
    data: loading ? null : activeData,
    cachedData:
      loading || settled.scope !== scopeKey || !allowOfflineCache
        ? null
        : settled.lastData,
    loading,
    error: loading || (pending && sameScopeHasData) ? null : settled.error,
    reload,
  };
}
