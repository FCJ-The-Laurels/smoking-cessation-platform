import React, { useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { ThemeProvider } from '@mui/material/styles';
import CssBaseline from '@mui/material/CssBaseline';
import { AuthProvider } from './contexts/AuthContext';
import { ToastProvider } from './components/ui';
import { theme } from './theme/mui-theme';
import HomePage from './pages/HomePage';
import CommunityPage from './pages/CommunityPage';
import ProfilePage from './pages/ProfilePage';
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
                <Route path="/" element={<HomePage />} />
                <Route path="/community" element={<CommunityPage />} />
                <Route path="/profile" element={<ProfilePage />} />
                <Route path="/cookie-settings" element={<CookieSettings />} />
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
