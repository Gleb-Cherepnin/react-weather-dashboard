import { QueryClient } from '@tanstack/react-query';
import { CACHE_TTL } from '../config/cacheTtl.ts';
import { ApiError } from './github.ts';

export function shouldRetry(failureCount: number, error: Error): boolean {
  if (failureCount >= 1) {
    return false;
  }

  if (error instanceof ApiError) {
    return error.status >= 500;
  }

  return true;
}

export const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      staleTime: CACHE_TTL,
      gcTime: CACHE_TTL,
      retry: shouldRetry,
      networkMode: 'always',
    },
  },
});
