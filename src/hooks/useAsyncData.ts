import { useCallback, useEffect, useState } from 'react';

interface AsyncState<T> {
  data: T | null;
  loading: boolean;
  error: unknown;
  reload: () => void;
}

export function useAsyncData<T>(
  fetcher: () => Promise<T>,
  deps: ReadonlyArray<unknown>,
): AsyncState<T> {
  const [reloadCount, setReloadCount] = useState<number>(0);
  const requestKey = `${JSON.stringify(deps)}#${reloadCount}`;

  const [settled, setSettled] = useState<{
    key: string;
    data: T | null;
    error: unknown;
  }>({
    key: '',
    data: null,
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
          setSettled({ key: requestKey, data: res, error: null });
        }
      })
      .catch((err: unknown) => {
        if (!cancelled) {
          setSettled({ key: requestKey, data: null, error: err });
        }
      });

    return () => {
      cancelled = true;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [requestKey]);

  const loading = settled.key !== requestKey;

  return {
    data: loading ? null : settled.data,
    loading,
    error: loading ? null : settled.error,
    reload,
  };
}
