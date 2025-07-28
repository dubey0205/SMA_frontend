import { useState, useCallback, useEffect } from 'react';
import type { ApiResponse } from '../types';

interface UseApiState<T> {
  data: T | null;
  loading: boolean;
  error: string | null;
}

interface UseApiReturn<T> extends UseApiState<T> {
  execute: (...args: any[]) => Promise<void>;
  reset: () => void;
}

export function useApi<T>(
  apiFunction: (...args: any[]) => Promise<ApiResponse<T>>,
  immediate = false,
  dependencies: any[] = []
): UseApiReturn<T> {
  const [state, setState] = useState<UseApiState<T>>({
    data: null,
    loading: false,
    error: null,
  });

  const execute = useCallback(
    async (...args: any[]) => {
      setState(prev => ({ ...prev, loading: true, error: null }));
      
      try {
        const response = await apiFunction(...args);
        
        if (response.success && response.data) {
          setState({
            data: response.data,
            loading: false,
            error: null,
          });
        } else {
          setState({
            data: null,
            loading: false,
            error: response.error || 'An error occurred',
          });
        }
      } catch (error) {
        setState({
          data: null,
          loading: false,
          error: error instanceof Error ? error.message : 'An unexpected error occurred',
        });
      }
    },
    [apiFunction]
  );

  const reset = useCallback(() => {
    setState({
      data: null,
      loading: false,
      error: null,
    });
  }, []);

  useEffect(() => {
    if (immediate) {
      execute();
    }
  }, [immediate, execute, ...dependencies]);

  return {
    ...state,
    execute,
    reset,
  };
}

// Specialized hooks for common operations
export function useApiWithCache<T>(
  apiFunction: (...args: any[]) => Promise<ApiResponse<T>>,
  cacheKey: string,
  immediate = false
): UseApiReturn<T> {
  const [cache, setCache] = useState<Record<string, { data: T; timestamp: number }>>({});
  const [state, setState] = useState<UseApiState<T>>({
    data: null,
    loading: false,
    error: null,
  });

  const execute = useCallback(
    async (...args: any[]) => {
      const cacheEntry = cache[cacheKey];
      const cacheAge = Date.now() - (cacheEntry?.timestamp || 0);
      const cacheValid = cacheAge < 5 * 60 * 1000; // 5 minutes

      if (cacheEntry && cacheValid) {
        setState({
          data: cacheEntry.data,
          loading: false,
          error: null,
        });
        return;
      }

      setState(prev => ({ ...prev, loading: true, error: null }));
      
      try {
        const response = await apiFunction(...args);
        
        if (response.success && response.data) {
          setCache(prev => ({
            ...prev,
            [cacheKey]: { data: response.data!, timestamp: Date.now() },
          }));
          
          setState({
            data: response.data,
            loading: false,
            error: null,
          });
        } else {
          setState({
            data: null,
            loading: false,
            error: response.error || 'An error occurred',
          });
        }
      } catch (error) {
        setState({
          data: null,
          loading: false,
          error: error instanceof Error ? error.message : 'An unexpected error occurred',
        });
      }
    },
    [apiFunction, cacheKey, cache]
  );

  const reset = useCallback(() => {
    setState({
      data: null,
      loading: false,
      error: null,
    });
    setCache(prev => {
      const newCache = { ...prev };
      delete newCache[cacheKey];
      return newCache;
    });
  }, [cacheKey]);

  useEffect(() => {
    if (immediate) {
      execute();
    }
  }, [immediate, execute]);

  return {
    ...state,
    execute,
    reset,
  };
}

// Hook for paginated data
export function usePaginatedApi<T>(
  apiFunction: (params: any) => Promise<ApiResponse<{ data: T[]; total: number; page: number; limit: number; totalPages: number }>>,
  initialParams: any = {}
) {
  const [params, setParams] = useState(initialParams);
  const [data, setData] = useState<T[]>([]);
  const [total, setTotal] = useState(0);
  const [page, setPage] = useState(1);
  const [limit, setLimit] = useState(10);
  const [totalPages, setTotalPages] = useState(0);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const execute = useCallback(async () => {
    setLoading(true);
    setError(null);
    
    try {
      const response = await apiFunction(params);
      
      if (response.success && response.data) {
        setData(response.data.data);
        setTotal(response.data.total);
        setPage(response.data.page);
        setLimit(response.data.limit);
        setTotalPages(response.data.totalPages);
      } else {
        setError(response.error || 'An error occurred');
      }
    } catch (error) {
      setError(error instanceof Error ? error.message : 'An unexpected error occurred');
    } finally {
      setLoading(false);
    }
  }, [apiFunction, params]);

  const updateParams = useCallback((newParams: any) => {
    setParams((prev: any) => ({ ...prev, ...newParams }));
  }, []);

  const goToPage = useCallback((newPage: number) => {
    setParams((prev: any) => ({ ...prev, page: newPage }));
  }, []);

  const setSearch = useCallback((search: string) => {
    setParams((prev: any) => ({ ...prev, search, page: 1 }));
  }, []);

  useEffect(() => {
    execute();
  }, [execute]);

  return {
    data,
    total,
    page,
    limit,
    totalPages,
    loading,
    error,
    execute,
    updateParams,
    goToPage,
    setSearch,
  };
} 