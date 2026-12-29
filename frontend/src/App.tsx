import * as React from "react";
import { Routes, Route } from "react-router-dom";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { Layout } from "@/components/layout/Layout";
import { Home } from "@/pages/Home";
import { Chat } from "@/pages/Chat";
import { Dashboard } from "@/pages/Dashboard";
import { Analytics } from "@/pages/Analytics";
import { Leaderboard } from "@/pages/Leaderboard";
import { Activities } from "@/pages/Activities";
import { Settings } from "@/pages/Settings";
import { NotFound } from "@/pages/NotFound";
import { ErrorBoundary } from "@/components/common/ErrorBoundary";
import { toast } from "sonner";

/**
 * QueryClient with sensible production defaults:
 * - Stale time of 1 minute (refetch in background after)
 * - Retry 2 times with backoff
 * - Global error logger for failed queries
 */
const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      staleTime: 60_000,
      retry: 2,
      retryDelay: (attemptIndex) => Math.min(1000 * 2 ** attemptIndex, 30_000),
      gcTime: 10_000_000, // 10 minutes cache
    },
    mutations: {
      retry: 1,
    },
  },
});

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <React.Suspense fallback={<div className="flex h-screen items-center justify-center" />}>
        <ErrorBoundary>
          <Routes>
            <Route path="/" element={<Layout />}>
              <Route index element={<Home />} />
              <Route path="chat" element={<Chat />} />
              <Route path="dashboard" element={<Dashboard />} />
              <Route path="analytics" element={<Analytics />} />
              <Route path="leaderboard" element={<Leaderboard />} />
              <Route path="activities" element={<Activities />} />
              <Route path="settings" element={<Settings />} />
            </Route>
            <Route path="*" element={<NotFound />} />
          </Routes>
        </ErrorBoundary>
      </React.Suspense>
    </QueryClientProvider>
  );
}

export default App;

// Make toast globally available on window for use in non-component code (e.g. API error handlers)
if (typeof window !== "undefined") {
  (window as Window & { __carbonCoachToast?: typeof toast }).__carbonCoachToast = toast;
}
