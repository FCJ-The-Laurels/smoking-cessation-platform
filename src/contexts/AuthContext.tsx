import React, { createContext, useContext, useState, useEffect, ReactNode, useMemo } from 'react';
import authService from '../service/auth-service';
import logger from '../utils/logger.js';

interface User {
  email: string;
  name: string;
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

  // Kiểm tra authentication khi load app
  useEffect(() => {
    checkAuth();
  }, []);

  const checkAuth = async () => {
    try {
      if (authService.isAuthenticated()) {
        const attributes = await authService.getUserAttributes();
        setUser({
          email: attributes.email || '',
          name: attributes.name || '',
          ...attributes,
        });
      }
    } catch (error) {
      logger.fail('AuthContext', 'Error checking auth:', error);
      authService.signOut();
    } finally {
      setLoading(false);
    }
  };

  const login = async (email: string, password: string) => {
    try {
      logger.debug('AuthContext', 'Starting login...');
      const result = await authService.signIn(email, password);

      logger.success('AuthContext', 'SignIn successful, result:', result);

      // Lấy user attributes từ response (đã được fetch trong signIn)
      if (result.user) {
        setUser({
          email: result.user.email || '',
          name: result.user.name || '',
          ...result.user,
        });
        logger.success('AuthContext', 'User state updated:', result.user.name || result.user.email);
      } else {
        logger.warning('AuthContext', 'No user data in signIn response, fetching manually...');
        // Fallback: nếu không có user trong response, fetch lại
        await checkAuth();
      }

      return Promise.resolve();
    } catch (error: any) {
      logger.fail('AuthContext', 'Login failed:', error);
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
