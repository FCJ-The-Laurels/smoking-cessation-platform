import React, { useEffect, lazy, Suspense } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { ThemeProvider } from '@mui/material/styles';
import { Box, CircularProgress } from '@mui/material';
import CssBaseline from '@mui/material/CssBaseline';
import { AuthProvider } from './contexts/AuthContext';
import { ToastProvider } from './components/ui';
import { QueryProvider } from './providers/QueryProvider';
import { ApolloAppProvider } from './providers/ApolloProvider';
import { theme } from './theme/mui-theme';
import ProtectedRoute from './components/ProtectedRoute';
import { handleCookieConsentOnLoad } from './utils/cookieConsent';

// Eager load critical pages (needed immediately)
import HomePage from './pages/HomePage';
import LoginPage from './pages/LoginPage';
import Unauthorized from './pages/Unauthorized';

// Lazy load other pages (loaded on demand)
const CommunityPage = lazy(() => import('./pages/CommunityPage'));
const ProfilePage = lazy(() => import('./pages/ProfilePage'));
const CookieConsent = lazy(() => import('./components/ui/CookieConsent'));
const CookieSettings = lazy(() => import('./components/ui/CookieSettings'));

// Program Feature Pages (feature-program chunk)
const OnboardingFlow = lazy(() => import('./pages/OnboardingFlow'));
const ProgramDashboard = lazy(() => import('./pages/ProgramDashboard'));
const ProgramSettingsPage = lazy(() => import('./pages/ProgramSettingsPage'));

// Quiz Feature (feature-quiz chunk)
const QuizTakingPage = lazy(() => import('./pages/QuizTakingPage'));

// Daily Tasks Feature (feature-tasks chunk)
const DailyTasksPage = lazy(() => import('./pages/DailyTasksPage'));

// Smoke Tracking Feature (feature-tracking chunk)
const SmokeTrackingPage = lazy(() => import('./pages/SmokeTrackingPage'));

// Badges Feature (feature-badges chunk)
const BadgeGalleryPage = lazy(() => import('./pages/BadgeGalleryPage'));

// Blog Feature (feature-blog chunk)
const BlogListPage = lazy(() => import('./pages/BlogListPage'));
const BlogDetailPage = lazy(() => import('./pages/BlogDetailPage'));
const BlogCreatePage = lazy(() => import('./pages/BlogCreatePage'));
const BlogEditPage = lazy(() => import('./pages/BlogEditPage'));

// Payment Feature
const PaymentCallbackPage = lazy(() => import('./pages/PaymentCallbackPage'));
const PaymentHistoryPage = lazy(() => import('./pages/PaymentHistoryPage'));

// Admin/Coach Features (feature-admin chunk)
const AdminDashboard = lazy(() => import('./pages/AdminDashboard'));
const CoachDashboard = lazy(() => import('./pages/CoachDashboard'));

// Chat Feature (VIP only)
const ChatPage = lazy(() => import('./pages/ChatPage'));

// Loading component
const PageLoader = () => (
  <Box
    display="flex"
    justifyContent="center"
    alignItems="center"
    minHeight="100vh"
  >
    <CircularProgress size={60} />
  </Box>
);

function App() {
  useEffect(() => {
    // Xử lý cookie consent khi app load
    handleCookieConsentOnLoad();
  }, []);

  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <QueryProvider>
        <ApolloAppProvider>
          <AuthProvider>
            <ToastProvider>
              <Router>
                <Suspense fallback={<PageLoader />}>
                  <div className="min-h-screen bg-light">
                    <Routes>
                    {/* Public Routes */}
                    <Route path="/" element={<HomePage />} />
                    <Route path="/login" element={<LoginPage />} />
                    <Route path="/community" element={<CommunityPage />} />
                    <Route path="/cookie-settings" element={<CookieSettings />} />
                    <Route path="/unauthorized" element={<Unauthorized />} />

                {/* Onboarding Route */}
                <Route
                  path="/onboarding"
                  element={
                    <ProtectedRoute allowedRoles={['customer', 'coach', 'admin']}>
                      <OnboardingFlow />
                    </ProtectedRoute>
                  }
                />

                {/* Dashboard Routes */}
                <Route
                  path="/dashboard"
                  element={
                    <ProtectedRoute allowedRoles={['customer']}>
                      <ProgramDashboard />
                    </ProtectedRoute>
                  }
                />
                <Route
                  path="/badges"
                  element={
                    <ProtectedRoute allowedRoles={['customer']}>
                      <BadgeGalleryPage />
                    </ProtectedRoute>
                  }
                />
                <Route
                  path="/tasks"
                  element={
                    <ProtectedRoute allowedRoles={['customer']}>
                      <DailyTasksPage />
                    </ProtectedRoute>
                  }
                />
                <Route
                  path="/quiz/:templateId"
                  element={
                    <ProtectedRoute allowedRoles={['customer']}>
                      <QuizTakingPage />
                    </ProtectedRoute>
                  }
                />
                <Route
                  path="/tracking"
                  element={
                    <ProtectedRoute allowedRoles={['customer']}>
                      <SmokeTrackingPage />
                    </ProtectedRoute>
                  }
                />
                <Route
                  path="/program/settings"
                  element={
                    <ProtectedRoute allowedRoles={['customer']}>
                      <ProgramSettingsPage />
                    </ProtectedRoute>
                  }
                />

                {/* Blog Routes */}
                <Route path="/blogs" element={<BlogListPage />} />
                <Route
                  path="/blogs/create"
                  element={
                    <ProtectedRoute allowedRoles={['customer', 'coach']}>
                      <BlogCreatePage />
                    </ProtectedRoute>
                  }
                />
                <Route path="/blogs/:id" element={<BlogDetailPage />} />
                <Route
                  path="/blogs/:id/edit"
                  element={
                    <ProtectedRoute allowedRoles={['customer', 'coach']}>
                      <BlogEditPage />
                    </ProtectedRoute>
                  }
                />

                {/* Payment Routes */}
                <Route
                  path="/payment/callback"
                  element={
                    <ProtectedRoute allowedRoles={['customer']}>
                      <PaymentCallbackPage />
                    </ProtectedRoute>
                  }
                />
                <Route
                  path="/payment/history"
                  element={
                    <ProtectedRoute allowedRoles={['customer']}>
                      <PaymentHistoryPage />
                    </ProtectedRoute>
                  }
                />

                {/* Chat Route (VIP/Premium users - Customer only) */}
                <Route
                  path="/chat"
                  element={
                    <ProtectedRoute allowedRoles={['customer']}>
                      <ChatPage />
                    </ProtectedRoute>
                  }
                />

                {/* Protected Routes - Customer */}
                <Route
                  path="/profile"
                  element={
                    <ProtectedRoute allowedRoles={['customer', 'coach', 'admin']}>
                      <ProfilePage />
                    </ProtectedRoute>
                  }
                />

                {/* Protected Routes - Coach */}
                <Route
                  path="/coach/*"
                  element={
                    <ProtectedRoute allowedRoles={['coach', 'admin']}>
                      <CoachDashboard />
                    </ProtectedRoute>
                  }
                />

                {/* Protected Routes - Admin */}
                <Route
                  path="/admin/*"
                  element={
                    <ProtectedRoute allowedRoles={['admin']}>
                      <AdminDashboard />
                    </ProtectedRoute>
                  }
                />
                    </Routes>
                  </div>
                </Suspense>
              </Router>
              {/* Cookie Consent Modal */}
              <CookieConsent />
            </ToastProvider>
          </AuthProvider>
        </ApolloAppProvider>
      </QueryProvider>
    </ThemeProvider>
  );
}

export default App;
