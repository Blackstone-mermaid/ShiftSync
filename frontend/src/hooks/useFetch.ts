import { useCallback, useEffect, useState } from 'react';
import { api } from '../services/api';

export function useFetch<T = any>(url: string | null, deps: any[] = []) {
  const [data, setData] = useState<T | null>(null);
  const [loading, setLoading] = useState(!!url);
  const [error, setError] = useState<string | null>(null);

  const refetch = useCallback(async () => {
    if (!url) return;
    setLoading(true);
    setError(null);
    try {
      const { data: res } = await api.get(url);
      setData(res.data ?? res);
    } catch (err: any) {
      setError(err.response?.data?.error || 'Failed to load data');
    } finally {
      setLoading(false);
    }
  }, [url]);

  useEffect(() => {
    refetch();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [url, ...deps]);

  return { data, loading, error, refetch, setData };
}

export async function apiPost(url: string, body: any) {
  const { data } = await api.post(url, body);
  return data;
}

export async function apiPatch(url: string, body: any) {
  const { data } = await api.patch(url, body);
  return data;
}

export async function apiDelete(url: string) {
  const { data } = await api.delete(url);
  return data;
}
