import React, { useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { ThemeProvider } from '@mui/material/styles';
import CssBaseline from '@mui/material/CssBaseline';
import { AuthProvider } from './contexts/AuthContext';
import { ToastProvider } from './components/ui';
import { theme } from './theme/mui-theme';
import HomePage from './pages/HomePage';
import LoginPage from './pages/LoginPage';
import CommunityPage from './pages/CommunityPage';
import ProfilePage from './pages/ProfilePage';
import AdminDashboard from './pages/AdminDashboard';
import CoachDashboard from './pages/CoachDashboard';
import Unauthorized from './pages/Unauthorized';
import ProtectedRoute from './components/ProtectedRoute';
import CookieConsent from './components/ui/CookieConsent';
import CookieSettings from './components/ui/CookieSettings';
import { handleCookieConsentOnLoad } from './utils/cookieConsent';

function App() {
  useEffect(() => {
    // Xử lý cookie consent khi app load
    handleCookieConsentOnLoad();
  }, []);

  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <AuthProvider>
        <ToastProvider>
          <Router>
            <div className="min-h-screen bg-light">
              <Routes>
                {/* Public Routes */}
                <Route path="/" element={<HomePage />} />
                <Route path="/login" element={<LoginPage />} />
                <Route path="/community" element={<CommunityPage />} />
                <Route path="/cookie-settings" element={<CookieSettings />} />
                <Route path="/unauthorized" element={<Unauthorized />} />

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
          </Router>
          {/* Cookie Consent Modal */}
          <CookieConsent />
        </ToastProvider>
      </AuthProvider>
    </ThemeProvider>
  );
}

export default App;
