import React, { useState, useEffect } from 'react';
import { useNavigate, useLocation, Link } from 'react-router-dom';
import { TextField, IconButton, InputAdornment } from '@mui/material';
import { FiMail, FiLock, FiEye, FiEyeOff, FiArrowRight, FiHome } from 'react-icons/fi';
import { motion } from 'framer-motion';
import { useAuth } from '../contexts/AuthContext';
import { useToast } from '../components/ui';
import { z } from 'zod';

const loginSchema = z.object({
  email: z.string().trim().email('Email không hợp lệ'),
  password: z.string().min(6, 'Mật khẩu ≥ 6 ký tự'),
});

const newPasswordSchema = z
  .object({
    newPassword: z
      .string()
      .min(8, 'Ít nhất 8 ký tự')
      .regex(/[a-z]/, 'Cần có chữ thường')
      .regex(/[A-Z]/, 'Cần có chữ HOA')
      .regex(/[0-9]/, 'Cần có số')
      .regex(/[@$!%*?&]/, 'Cần có ký tự đặc biệt (@$!%*?&)'),
    confirmPassword: z.string().min(8, 'Ít nhất 8 ký tự'),
  })
  .refine((d) => d.newPassword === d.confirmPassword, {
    message: 'Mật khẩu không khớp',
    path: ['confirmPassword'],
  });

const LoginPage = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const { login, completeNewPassword, isAuthenticated, user, loading: authLoading } = useAuth();
  const toast = useToast();

  const [form, setForm] = useState({
    email: '',
    password: '',
    newPassword: '',
    confirmPassword: '',
  });
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [showNewPassword, setShowNewPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [requiresNewPassword, setRequiresNewPassword] = useState(false);

  // Redirect if already authenticated
  useEffect(() => {
    console.log('[LoginPage] useEffect check:', {
      isAuthenticated,
      authLoading,
      user: user?.email,
      role: user?.role,
      from: location.state?.from?.pathname
    });

    if (isAuthenticated && !authLoading) {
      // Determine redirect path based on user role
      let defaultPath = '/';

      if (user?.role === 'admin') {
        defaultPath = '/admin';
      } else if (user?.role === 'coach') {
        defaultPath = '/coach';
      } else if (user?.role === 'customer') {
        // Customer goes to dashboard (dashboard will redirect to onboarding if no active program)
        defaultPath = '/dashboard';
      }

      // Use saved location if available, otherwise use role-based default
      const from = location.state?.from?.pathname || defaultPath;
      console.log('[LoginPage] Redirecting to:', from);
      navigate(from, { replace: true });
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isAuthenticated, authLoading]);

  const update = (key, val) => {
    setForm((prev) => ({ ...prev, [key]: val }));
    setErrors((prev) => ({ ...prev, [key]: undefined }));
  };

  const validate = (schema) => {
    const result = schema.safeParse(form);
    if (!result.success) {
      const newErrors = {};
      result.error.errors.forEach((err) => {
        newErrors[err.path[0]] = err.message;
      });
      setErrors(newErrors);
      return false;
    }
    setErrors({});
    return true;
  };

  const handleLogin = async (e) => {
    e.preventDefault();
    if (!validate(loginSchema)) return;

    setLoading(true);
    try {
      await login(form.email, form.password);
      toast.success('Đăng nhập thành công!');
      // Let useEffect handle navigation when isAuthenticated changes
    } catch (err) {
      if (err.message && err.message.includes('đặt mật khẩu mới')) {
        setRequiresNewPassword(true);
        toast.info('Vui lòng đặt mật khẩu mới để hoàn tất đăng nhập');
      } else {
        toast.error(err.message || 'Đăng nhập thất bại');
      }
    } finally {
      setLoading(false);
    }
  };

  const handleNewPassword = async (e) => {
    e.preventDefault();
    if (!validate(newPasswordSchema)) return;

    setLoading(true);
    try {
      await completeNewPassword(form.newPassword);
      toast.success('Đặt mật khẩu thành công!');
      // Let useEffect handle navigation when isAuthenticated changes
    } catch (err) {
      toast.error(err.message || 'Đặt mật khẩu thất bại');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-forest-50 via-white to-blue-50 p-4">
      {/* Background decorations */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-20 left-10 w-72 h-72 bg-forest-200/20 rounded-full blur-3xl" />
        <div className="absolute bottom-20 right-10 w-96 h-96 bg-blue-200/20 rounded-full blur-3xl" />
      </div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="relative w-full max-w-md"
      >
        {/* Logo/Brand */}
        <div className="text-center mb-8">
          <Link to="/" className="inline-flex items-center gap-2 text-forest-700 hover:text-forest-600 transition mb-4">
            <FiHome className="w-5 h-5" />
            <span className="text-sm font-medium">Về trang chủ</span>
          </Link>
          <h1 className="text-3xl font-bold text-forest-700 mb-2">
            {requiresNewPassword ? 'Đặt Mật Khẩu Mới' : 'Đăng Nhập'}
          </h1>
          <p className="text-neutral-600">
            {requiresNewPassword
              ? 'Đặt mật khẩu mới để hoàn tất kích hoạt tài khoản'
              : 'Chào mừng bạn trở lại!'}
          </p>
        </div>

        {/* Login Card */}
        <div className="bg-white rounded-2xl shadow-xl p-8 border border-neutral-200">
          {requiresNewPassword ? (
            // New Password Form
            <form onSubmit={handleNewPassword} className="space-y-5">
              <div className="bg-amber-50 border border-amber-200 rounded-lg p-4 text-sm text-amber-800 mb-6">
                <p className="font-medium mb-1">🔐 Đặt mật khẩu mới</p>
                <p className="text-xs mb-2">Đây là lần đăng nhập đầu tiên. Vui lòng đặt mật khẩu mới.</p>
                <div className="text-xs mt-2 space-y-1">
                  <p className="font-medium">Yêu cầu mật khẩu:</p>
                  <ul className="list-disc list-inside pl-2 space-y-0.5">
                    <li>Ít nhất 8 ký tự</li>
                    <li>Có chữ HOA và chữ thường</li>
                    <li>Có ít nhất 1 số</li>
                    <li>Có ký tự đặc biệt (@$!%*?&)</li>
                  </ul>
                </div>
              </div>

              <TextField
                fullWidth
                label="Mật khẩu mới"
                type={showNewPassword ? 'text' : 'password'}
                value={form.newPassword}
                onChange={(e) => update('newPassword', e.target.value)}
                error={!!errors.newPassword}
                helperText={errors.newPassword}
                placeholder="••••••••"
                autoComplete="new-password"
                InputProps={{
                  startAdornment: (
                    <InputAdornment position="start">
                      <FiLock className="text-neutral-500" />
                    </InputAdornment>
                  ),
                  endAdornment: (
                    <InputAdornment position="end">
                      <IconButton onClick={() => setShowNewPassword(!showNewPassword)} edge="end">
                        {showNewPassword ? <FiEyeOff /> : <FiEye />}
                      </IconButton>
                    </InputAdornment>
                  ),
                }}
              />

              <TextField
                fullWidth
                label="Xác nhận mật khẩu"
                type={showConfirmPassword ? 'text' : 'password'}
                value={form.confirmPassword}
                onChange={(e) => update('confirmPassword', e.target.value)}
                error={!!errors.confirmPassword}
                helperText={errors.confirmPassword}
                placeholder="••••••••"
                autoComplete="new-password"
                InputProps={{
                  startAdornment: (
                    <InputAdornment position="start">
                      <FiLock className="text-neutral-500" />
                    </InputAdornment>
                  ),
                  endAdornment: (
                    <InputAdornment position="end">
                      <IconButton onClick={() => setShowConfirmPassword(!showConfirmPassword)} edge="end">
                        {showConfirmPassword ? <FiEyeOff /> : <FiEye />}
                      </IconButton>
                    </InputAdornment>
                  ),
                }}
              />

              <button
                type="submit"
                disabled={loading}
                className="w-full bg-forest-600 hover:bg-forest-500 text-white py-3 rounded-xl font-semibold shadow-sm disabled:opacity-60 transition-all flex items-center justify-center gap-2 group"
              >
                {loading ? 'Đang xử lý...' : 'Xác Nhận'}
                {!loading && <FiArrowRight className="group-hover:translate-x-1 transition-transform" />}
              </button>
            </form>
          ) : (
            // Login Form
            <form onSubmit={handleLogin} className="space-y-5">
              <TextField
                fullWidth
                label="Email"
                type="email"
                value={form.email}
                onChange={(e) => update('email', e.target.value)}
                error={!!errors.email}
                helperText={errors.email}
                placeholder="ban@example.com"
                autoComplete="email"
                InputProps={{
                  startAdornment: (
                    <InputAdornment position="start">
                      <FiMail className="text-neutral-500" />
                    </InputAdornment>
                  ),
                }}
              />

              <TextField
                fullWidth
                label="Mật khẩu"
                type={showPassword ? 'text' : 'password'}
                value={form.password}
                onChange={(e) => update('password', e.target.value)}
                error={!!errors.password}
                helperText={errors.password}
                placeholder="••••••••"
                autoComplete="current-password"
                InputProps={{
                  startAdornment: (
                    <InputAdornment position="start">
                      <FiLock className="text-neutral-500" />
                    </InputAdornment>
                  ),
                  endAdornment: (
                    <InputAdornment position="end">
                      <IconButton onClick={() => setShowPassword(!showPassword)} edge="end">
                        {showPassword ? <FiEyeOff /> : <FiEye />}
                      </IconButton>
                    </InputAdornment>
                  ),
                }}
              />

              <button
                type="submit"
                disabled={loading}
                className="w-full bg-forest-600 hover:bg-forest-500 text-white py-3 rounded-xl font-semibold shadow-sm disabled:opacity-60 transition-all flex items-center justify-center gap-2 group"
              >
                {loading ? 'Đang xử lý...' : 'Đăng Nhập'}
                {!loading && <FiArrowRight className="group-hover:translate-x-1 transition-transform" />}
              </button>

              <div className="text-center text-sm text-neutral-600">
                Chưa có tài khoản?{' '}
                <Link to="/" className="text-forest-600 font-medium hover:underline">
                  Đăng ký ngay
                </Link>
              </div>
            </form>
          )}
        </div>

        {/* Footer */}
        <p className="text-center text-xs text-neutral-500 mt-6">
          © 2024 LeafLungs. Hỗ trợ cai thuốc lá hiệu quả.
        </p>
      </motion.div>
    </div>
  );
};

export default LoginPage;
