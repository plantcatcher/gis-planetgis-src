import { useCallback, useEffect, useRef, useState } from 'react';
import {
  FX_FALLBACK_RATES,
  fetchLiveRates,
  readFxCache,
  writeFxCache,
  type FxRates,
} from '@/lib/fx';

export type FxLiveStatus = 'loading' | 'live' | 'error';

/**
 * 实时汇率快照 hook：首屏固定用随站点发布的快照（SSR / hydration 逐字一致），
 * 挂载后优先读 15 分钟会话缓存，否则请求公开接口；失败时保留快照并标记 error。
 */
export function useFxRates() {
  const [snapshot, setSnapshot] = useState<FxRates>(FX_FALLBACK_RATES);
  const [status, setStatus] = useState<FxLiveStatus>('loading');
  const [refreshing, setRefreshing] = useState(false);
  const refreshAbortRef = useRef<AbortController | null>(null);

  useEffect(() => {
    let cancelled = false;
    const cached = readFxCache();
    if (cached) {
      setSnapshot(cached.snapshot);
      setStatus('live');
      return () => {
        cancelled = true;
      };
    }
    const ctrl = new AbortController();
    (async () => {
      try {
        const live = await fetchLiveRates(ctrl.signal);
        if (cancelled) return;
        setSnapshot(live);
        setStatus('live');
        writeFxCache(live);
      } catch {
        if (!cancelled) setStatus('error');
      }
    })();
    return () => {
      cancelled = true;
      ctrl.abort();
    };
  }, []);

  useEffect(
    () => () => {
      refreshAbortRef.current?.abort();
    },
    [],
  );

  const refresh = useCallback(async () => {
    if (refreshing) return;
    refreshAbortRef.current?.abort();
    const ctrl = new AbortController();
    refreshAbortRef.current = ctrl;
    setRefreshing(true);
    try {
      const live = await fetchLiveRates(ctrl.signal);
      if (ctrl.signal.aborted) return;
      setSnapshot(live);
      setStatus('live');
      writeFxCache(live);
    } catch {
      if (!ctrl.signal.aborted) setStatus('error');
    } finally {
      if (refreshAbortRef.current === ctrl) {
        refreshAbortRef.current = null;
        setRefreshing(false);
      }
    }
  }, [refreshing]);

  return { snapshot, status, refreshing, refresh };
}

export default useFxRates;
