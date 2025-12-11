import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { ReactQueryDevtools } from '@tanstack/react-query-devtools';

/**
 * React Query Client Configuration
 *
 * Default query options:
 * - staleTime: 5 minutes (data considered fresh for 5 mins)
 * - cacheTime: 30 minutes (cache kept in memory for 30 mins)
 * - retry: 3 attempts on failure
 * - refetchOnWindowFocus: true (refetch when user returns to tab)
 */
const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      staleTime: 1000 * 60 * 5, // 5 minutes
      cacheTime: 1000 * 60 * 30, // 30 minutes
      refetchOnWindowFocus: true,
      refetchOnReconnect: true,
      refetchOnMount: false, // Only fetch if stale
      retry: 3,
      retryDelay: (attemptIndex) => Math.min(1000 * 2 ** attemptIndex, 30000),
    },
    mutations: {
      retry: 1,
    },
  },
});

/**
 * QueryProvider Component
 * Wraps the app with React Query client provider
 *
 * @param {Object} props
 * @param {React.ReactNode} props.children - Child components
 */
export function QueryProvider({ children }) {
  return (
    <QueryClientProvider client={queryClient}>
      {children}
      {/* Show React Query DevTools in development mode */}
      {import.meta.env.DEV && (
        <ReactQueryDevtools initialIsOpen={false} position="bottom-right" />
      )}
    </QueryClientProvider>
  );
}

export default QueryProvider;
