// src/main.tsx
import React from 'react';
import ReactDOM from 'react-dom/client';
import './index.css';
import { RouterProvider } from '@tanstack/react-router';
import { router } from './router';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { ThemeProvider } from '@/components/providers/theme-provider';
import { ActiveAccountProvider } from './context/ActiveAccountContext';
import { SidebarProvider } from './context/SidebarContext';
import { Toaster } from 'sonner';

const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      retry: 1,
      refetchOnWindowFocus: false,
      staleTime: 5 * 60 * 1000, // 5 minutes
    },
  },
});

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <ThemeProvider defaultTheme="dark" storageKey="bettermail-ui-theme">
      <QueryClientProvider client={queryClient}>
        <ActiveAccountProvider>
          <SidebarProvider>
            <RouterProvider router={router} />
          </SidebarProvider>
        </ActiveAccountProvider>
      </QueryClientProvider>
    </ThemeProvider>
  </React.StrictMode>
);
