import { Suspense, lazy } from "react";
import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import ErrorBoundary from "@/components/shared/ErrorBoundary";
import ModuleLoader from "@/components/shared/ModuleLoader";
import RouteGuard from "@/components/shared/RouteGuard";

const LoginPage = lazy(() => import("@/features/auth/LoginPage"));
const RegisterPage = lazy(() => import("@/features/auth/RegisterPage"));
const AnalyticsDashboard = lazy(() => import("@/features/analytics/AnalyticsDashboard"));
const SettingsPage = lazy(() => import("@/features/settings/SettingsPage"));

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <Suspense fallback={<ModuleLoader label="Loading module" />}>
          <Routes>
            <Route path="/" element={<Navigate to="/login" replace />} />
            <Route
              path="/login"
              element={
                <ErrorBoundary moduleName="Auth">
                  <LoginPage />
                </ErrorBoundary>
              }
            />
            <Route
              path="/register"
              element={
                <ErrorBoundary moduleName="Auth">
                  <RegisterPage />
                </ErrorBoundary>
              }
            />
            <Route
              path="/dashboard"
              element={
                <RouteGuard>
                  <ErrorBoundary moduleName="Analytics">
                    <AnalyticsDashboard />
                  </ErrorBoundary>
                </RouteGuard>
              }
            />
            <Route
              path="/settings"
              element={
                <RouteGuard>
                  <ErrorBoundary moduleName="Settings">
                    <SettingsPage />
                  </ErrorBoundary>
                </RouteGuard>
              }
            />
            <Route path="*" element={<Navigate to="/login" replace />} />
          </Routes>
        </Suspense>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
