import React, { createContext, useContext, useState, useEffect, ReactNode, useMemo } from 'react';
import authService from '../service/auth-service';
import { userService } from '../service/user.service.js';
import logger from '../utils/logger.js';
import { getUserGroups, getUserRole } from '../utils/permissions';

interface User {
  email: string;
  name: string;
  groups?: string[];
  role?: string;
  [key: string]: any;
}

interface AuthContextType {
  user: User | null;
  loading: boolean;
  isAuthenticated: boolean;
  login: (email: string, password: string) => Promise<void>;
  register: (params: {
    email: string;
    password: string;
    fullName: string;
    phone?: string;
    dateOfBirth?: string;
    gender?: 'male' | 'female' | 'other' | '';
  }) => Promise<void>;
  confirmSignUp: (email: string, code: string) => Promise<void>;
  resendCode: (email: string) => Promise<void>;
  completeNewPassword: (newPassword: string) => Promise<void>;
  logout: () => void;
  refreshUser: () => Promise<void>;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

interface AuthProviderProps {
  children: ReactNode;
}

export const AuthProvider: React.FC<AuthProviderProps> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);

  // Kiểm tra authentication khi load app (chỉ chạy 1 lần)
  useEffect(() => {
    checkAuth();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []); // Chỉ chạy khi mount

  // Setup auto-refresh token check mỗi 1 phút (riêng biệt)
  useEffect(() => {
    const interval = setInterval(async () => {
      if (user) {
        logger.debug('AuthContext', 'Checking token validity...');
        const isValid = await authService.ensureValidToken();
        if (!isValid) {
          logger.warning('AuthContext', 'Token refresh failed, logging out');
          setUser(null);
        }
      }
    }, 60 * 1000); // Check mỗi 1 phút

    return () => clearInterval(interval);
  }, [user]);

  const checkAuth = async () => {
    try {
      console.log('[AuthContext] checkAuth started');

      // Chỉ check token expiry, KHÔNG refresh
      // Refresh chỉ nên xảy ra khi user đang active (gọi API)
      const isAuthenticated = authService.isAuthenticated();
      console.log('[AuthContext] Is authenticated:', isAuthenticated);

      if (isAuthenticated) {
        // Token còn valid, lấy user info từ JWT token
        const groups = getUserGroups();
        const role = getUserRole();
        const idToken = authService.getIdToken();

        if (!idToken) {
          console.log('[AuthContext] No token found, clearing user');
          setUser(null);
          return;
        }

        // Decode JWT để lấy user info
        const payload = JSON.parse(atob(idToken.split('.')[1]));
        console.log('[AuthContext] User from token:', {
          email: payload.email,
          groups,
          role,
        });

        // Try to get additional attributes from Cognito if currentUser exists
        const currentUser = authService.getCurrentUser();
        if (currentUser) {
          try {
            console.log('[AuthContext] Attempting to get fresh attributes from Cognito...');
            const attributes = await authService.getUserAttributes();

            // Success! Use Cognito attributes
            console.log('[AuthContext] Successfully got attributes from Cognito');
            setUser({
              email: attributes.email || payload.email || '',
              name: attributes.name || payload.name || '',
              groups: groups,
              role: role ?? undefined,
              ...attributes,
            });
            return;
          } catch (attrError) {
            console.warn('[AuthContext] Could not get attributes from Cognito, using token data:', attrError);
            // Fall through to use token data
          }
        }

        // Fallback: Use token data (works even without valid session)
        console.log('[AuthContext] Using token data for user info');
        setUser({
          email: payload.email || '',
          name: payload.name || '',
          groups: groups,
          role: role ?? undefined,
          sub: payload.sub,
          email_verified: payload.email_verified || undefined,
        });
      } else {
        console.log('[AuthContext] Not authenticated, clearing user');
        setUser(null);
      }
    } catch (error) {
      logger.fail('AuthContext', 'Error checking auth:', error);
      console.error('[AuthContext] Error:', error);
      // Không signOut nếu chỉ là lỗi fetch attributes
      setUser(null);
    } finally {
      console.log('[AuthContext] Setting loading to false');
      setLoading(false);
    }
  };

  const login = async (email: string, password: string) => {
    try {
      logger.debug('AuthContext', 'Starting login...');
      console.log('[AuthContext] Login attempt:', email);
      const result = await authService.signIn(email, password);

      logger.success('AuthContext', 'SignIn successful, result:', result);
      console.log('[AuthContext] SignIn successful');

      // Lấy user attributes từ response (đã được fetch trong signIn)
      if (result.user) {
        const groups = getUserGroups();
        const role = getUserRole();

        console.log('[AuthContext] Setting user after login:', {
          email: result.user.email,
          groups,
          role,
        });

        setUser({
          email: result.user.email || '',
          name: result.user.name || '',
          groups: groups,
          role: role ?? undefined,
          ...result.user,
        });
        logger.success('AuthContext', 'User state updated:', result.user.name || result.user.email);
        logger.debug('AuthContext', 'User groups:', groups);
        logger.debug('AuthContext', 'User role:', role);

        // Fetch user info từ backend và cache vào cookie với TTL = refresh token (30 ngày)
        try {
          const userInfo = await userService.getUserInfo();
          authService.saveUserInfoCache(userInfo, 30 * 24);
          logger.debug('AuthContext', 'Cached user_info into cookie for 30 days');
        } catch (infoError) {
          logger.warning('AuthContext', 'Không cache được user_info:', infoError);
        }
      } else {
        logger.warning('AuthContext', 'No user data in signIn response, fetching manually...');
        console.log('[AuthContext] No user in response, calling checkAuth');
        // Fallback: nếu không có user trong response, fetch lại
        await checkAuth();
      }

      return Promise.resolve();
    } catch (error: any) {
      logger.fail('AuthContext', 'Login failed:', error);
      console.error('[AuthContext] Login error:', error);
      console.error('[AuthContext] Error details:', {
        code: error.code,
        message: error.message,
        name: error.name,
        fullError: error,
      });
      throw new Error(error.message || 'Đăng nhập thất bại');
    }
  };

  const register = async (params: {
    email: string;
    password: string;
    fullName: string;
    phone?: string;
    dateOfBirth?: string;
    gender?: 'male' | 'female' | 'other' | '';
  }) => {
    try {
      await authService.signUp(params);
      // Không tự động login, cần verify email trước
    } catch (error: any) {
      throw new Error(error.message || 'Đăng ký thất bại');
    }
  };

  const confirmSignUp = async (email: string, code: string) => {
    try {
      await authService.confirmSignUp(email, code);
      // OTP verified successfully
    } catch (error: any) {
      // Nếu user đã CONFIRMED, coi như thành công để không chặn flow
      if (error?.code === 'NotAuthorizedException' && /CONFIRMED/i.test(error?.message || '')) {
        logger.log('AuthContext', 'User already confirmed, continuing flow');
        return;
      }
      throw new Error(error.message || 'Xác thực OTP thất bại');
    }
  };

  const resendCode = async (email: string) => {
    try {
      await authService.resendConfirmationCode(email);
    } catch (error: any) {
      throw new Error(error.message || 'Không thể gửi lại mã');
    }
  };

  const completeNewPassword = async (newPassword: string) => {
    try {
      logger.debug('AuthContext', 'Completing new password challenge...');
      const result = await authService.completeNewPasswordChallenge(newPassword);

      logger.success('AuthContext', 'Password changed successfully');

      // Set user after successful password change
      if (result.user) {
        const groups = getUserGroups();
        const role = getUserRole();

        setUser({
          email: result.user.email || '',
          name: result.user.name || '',
          groups: groups,
          role: role,
          ...result.user,
        });
        logger.success('AuthContext', 'User logged in after password change');
      } else {
        await checkAuth();
      }

      return Promise.resolve();
    } catch (error: any) {
      logger.fail('AuthContext', 'Failed to complete new password:', error);
      console.error('[AuthContext] Complete password error details:', {
        code: error.code,
        message: error.message,
        name: error.name,
        fullError: error,
      });
      throw new Error(error.message || 'Đổi mật khẩu thất bại');
    }
  };

  const logout = () => {
    authService.signOut();
    setUser(null);
  };

  const refreshUser = async () => {
    await checkAuth();
  };

  const value: AuthContextType = useMemo(
    () => ({
      user,
      loading,
      isAuthenticated: !!user,
      login,
      register,
      confirmSignUp,
      resendCode,
      completeNewPassword,
      logout,
      refreshUser,
    }),
    [user, loading]
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};

// Custom hook để sử dụng auth context
export const useAuth = (): AuthContextType => {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};

export default AuthContext;
