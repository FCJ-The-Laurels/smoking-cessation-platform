/* eslint-disable no-unused-vars */
import React, { useEffect, useRef, useState, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { TextField, IconButton, InputAdornment } from "@mui/material";
import {
  FiX,
  FiMail,
  FiLock,
  FiEye,
  FiEyeOff,
  FiArrowRight,
  FiArrowLeft,
  FiUser,
  FiCalendar,
  FiPhone,
  FiMapPin,
  FiCheckCircle,
} from "react-icons/fi";
import { z } from "zod";
import PropTypes from "prop-types";
import { useAuth } from "../../contexts/AuthContext";
import { useToast } from "../ui";
import { useVietnamAddress } from "../../hooks/useVietnamAddress";

// Enhanced auth modal with Forgot Password feature

const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

// Validation schemas
const loginSchema = z.object({
  email: z.string().trim().regex(emailRegex, { message: "Email không hợp lệ" }),
  password: z.string().min(6, "Mật khẩu ≥ 6 ký tự"),
});

const registerStep1Schema = z
  .object({
    email: z.string().trim().regex(emailRegex, { message: "Email không hợp lệ" }),
    password: z.string().min(6, "≥ 6 ký tự"),
    confirmPassword: z.string().min(6, "≥ 6 ký tự"),
  })
  .refine((d) => d.password === d.confirmPassword, {
    message: "Không khớp",
    path: ["confirmPassword"],
  });

const registerStep2Schema = z.object({
  otp: z.string().length(6, "OTP 6 số")
});

const registerStep3Schema = z.object({
  fullName: z.string().trim().min(2, "Tên quá ngắn"),
  phone: z.string().optional(),
  dateOfBirth: z.string().optional(),
  gender: z.string().optional(),
  address: z.string().optional(),
});

// Forgot Password schemas
const forgotPasswordStep1Schema = z.object({
  email: z.string().trim().regex(emailRegex, { message: "Email không hợp lệ" }),
});

const forgotPasswordStep2Schema = z.object({
  code: z.string().length(6, "Mã xác nhận phải có 6 ký tự"),
  newPassword: z.string().min(6, "≥ 6 ký tự"),
});

// New Password Challenge schema
const newPasswordChallengeSchema = z
  .object({
    newPassword: z.string().min(6, "≥ 6 ký tự"),
    newPasswordConfirm: z.string().min(6, "≥ 6 ký tự"),
  })
  .refine((d) => d.newPassword === d.newPasswordConfirm, {
    message: "Không khớp",
    path: ["newPasswordConfirm"],
  });

// ============ STEP COMPONENTS ============

const LoginStep = ({ form, errors, update, showPw, setShowPw, onForgotPassword }) => (
  <div className="space-y-5">
    <TextField
      fullWidth
      size="small"
      id="login-email"
      label="Email"
      type="email"
      value={form.email}
      onChange={(e) => update("email", e.target.value)}
      error={!!errors.email}
      helperText={errors.email}
      placeholder="ban@example.com"
      autoComplete="email"
      sx={{
        "& .MuiInputBase-root": { fontSize: "0.9rem", marginTop: "4px" },
        "& .MuiInputLabel-root": { fontSize: "0.9rem" },
      }}
      InputLabelProps={{ shrink: true }}
      InputProps={{
        startAdornment: (
          <InputAdornment position="start">
            <FiMail className="text-neutral-500 text-sm" />
          </InputAdornment>
        ),
      }}
    />

    <TextField
      fullWidth
      size="small"
      id="login-password"
      label="Mật khẩu"
      type={showPw ? "text" : "password"}
      value={form.password}
      onChange={(e) => update("password", e.target.value)}
      error={!!errors.password}
      helperText={errors.password}
      placeholder="••••••••"
      autoComplete="current-password"
      sx={{
        "& .MuiInputBase-root": { fontSize: "0.9rem", marginTop: "4px" },
        "& .MuiInputLabel-root": { fontSize: "0.9rem" },
      }}
      InputLabelProps={{ shrink: true }}
      InputProps={{
        startAdornment: (
          <InputAdornment position="start">
            <FiLock className="text-neutral-500 text-sm" />
          </InputAdornment>
        ),
        endAdornment: (
          <InputAdornment position="end">
            <IconButton onClick={() => setShowPw((s) => !s)} edge="end" size="small">
              {showPw ? <FiEyeOff className="text-sm" /> : <FiEye className="text-sm" />}
            </IconButton>
          </InputAdornment>
        ),
      }}
    />

    {/* Forgot Password Link */}
    <div className="text-right">
      <button
        type="button"
        onClick={onForgotPassword}
        className="text-xs text-forest-600 hover:text-forest-700 hover:underline font-medium"
      >
        Quên mật khẩu?
      </button>
    </div>
  </div>
);

const RegisterStep1 = ({ form, errors, update, showPw, setShowPw, showPw2, setShowPw2 }) => (
  <div className="space-y-5">
    <TextField
      fullWidth
      size="small"
      id="reg-email"
      label="Email"
      type="email"
      value={form.email}
      onChange={(e) => update("email", e.target.value)}
      error={!!errors.email}
      helperText={errors.email}
      placeholder="ban@example.com"
      autoComplete="email"
      sx={{
        "& .MuiInputBase-root": { fontSize: "0.9rem", marginTop: "4px" },
        "& .MuiInputLabel-root": { fontSize: "0.9rem" },
      }}
      InputLabelProps={{ shrink: true }}
      InputProps={{
        startAdornment: (
          <InputAdornment position="start">
            <FiMail className="text-neutral-500 text-sm" />
          </InputAdornment>
        ),
      }}
    />

    <TextField
      fullWidth
      size="small"
      id="reg-password"
      label="Mật khẩu"
      type={showPw ? "text" : "password"}
      value={form.password}
      onChange={(e) => update("password", e.target.value)}
      error={!!errors.password}
      helperText={errors.password}
      placeholder="••••••••"
      autoComplete="new-password"
      sx={{
        "& .MuiInputBase-root": { fontSize: "0.9rem", marginTop: "4px" },
        "& .MuiInputLabel-root": { fontSize: "0.9rem" },
      }}
      InputLabelProps={{ shrink: true }}
      InputProps={{
        startAdornment: (
          <InputAdornment position="start">
            <FiLock className="text-neutral-500 text-sm" />
          </InputAdornment>
        ),
        endAdornment: (
          <InputAdornment position="end">
            <IconButton onClick={() => setShowPw((s) => !s)} edge="end" size="small">
              {showPw ? <FiEyeOff className="text-sm" /> : <FiEye className="text-sm" />}
            </IconButton>
          </InputAdornment>
        ),
      }}
    />

    <TextField
      fullWidth
      size="small"
      id="reg-confirmPassword"
      label="Xác nhận mật khẩu"
      type={showPw2 ? "text" : "password"}
      value={form.confirmPassword}
      onChange={(e) => update("confirmPassword", e.target.value)}
      error={!!errors.confirmPassword}
      helperText={errors.confirmPassword}
      placeholder="••••••••"
      autoComplete="new-password"
      sx={{
        "& .MuiInputBase-root": { fontSize: "0.9rem", marginTop: "4px" },
        "& .MuiInputLabel-root": { fontSize: "0.9rem" },
      }}
      InputLabelProps={{ shrink: true }}
      InputProps={{
        startAdornment: (
          <InputAdornment position="start">
            <FiLock className="text-neutral-500 text-sm" />
          </InputAdornment>
        ),
        endAdornment: (
          <InputAdornment position="end">
            <IconButton onClick={() => setShowPw2((s) => !s)} edge="end" size="small">
              {showPw2 ? <FiEyeOff className="text-sm" /> : <FiEye className="text-sm" />}
            </IconButton>
          </InputAdornment>
        ),
      }}
    />
  </div>
);

const RegisterStep2 = ({ form, errors, update, resendCountdown, resendOTP }) => (
  <div className="space-y-5">
    <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 text-sm text-blue-800">
      <p className="font-medium mb-1">📧 Kiểm tra email của bạn</p>
      <p className="text-xs">Chúng tôi đã gửi mã xác nhận 6 số đến email bạn đăng ký. Vui lòng nhập mã để hoàn tất.</p>
    </div>

    <TextField
      fullWidth
      size="small"
      id="reg-otp"
      label="Mã OTP (6 số)"
      value={form.otp}
      onChange={(e) => update("otp", e.target.value.replace(/\D/g, "").slice(0, 6))}
      error={!!errors.otp}
      helperText={errors.otp}
      placeholder="123456"
      inputProps={{ maxLength: 6 }}
      sx={{
        "& .MuiInputBase-root": { fontSize: "0.9rem", marginTop: "4px" },
        "& .MuiInputLabel-root": { fontSize: "0.9rem" },
      }}
      InputLabelProps={{ shrink: true }}
    />

    <div className="text-center">
      {resendCountdown > 0 ? (
        <p className="text-xs text-neutral-500">Gửi lại sau {resendCountdown}s</p>
      ) : (
        <button onClick={resendOTP} className="text-xs text-forest-600 hover:text-forest-700 hover:underline font-medium">
          Gửi lại mã OTP
        </button>
      )}
    </div>
  </div>
);

const RegisterStep3 = ({ form, errors, update }) => (
  <div className="space-y-5">
    <div className="bg-green-50 border border-green-200 rounded-lg p-4 text-sm text-green-800">
      <p className="font-medium mb-1">✅ Email đã xác nhận!</p>
      <p className="text-xs">Vui lòng điền thông tin của bạn để hoàn tất đăng ký.</p>
    </div>

    <TextField
      fullWidth
      size="small"
      id="reg-fullName"
      label="Họ và tên"
      value={form.fullName}
      onChange={(e) => update("fullName", e.target.value)}
      error={!!errors.fullName}
      helperText={errors.fullName}
      placeholder="Nguyễn Văn A"
      autoComplete="name"
      sx={{
        "& .MuiInputBase-root": { fontSize: "0.9rem", marginTop: "4px" },
        "& .MuiInputLabel-root": { fontSize: "0.9rem" },
      }}
      InputLabelProps={{ shrink: true }}
      InputProps={{
        startAdornment: (
          <InputAdornment position="start">
            <FiUser className="text-neutral-500 text-sm" />
          </InputAdornment>
        ),
      }}
    />

    <TextField
      fullWidth
      size="small"
      id="reg-phone"
      label="Số điện thoại (tùy chọn)"
      type="tel"
      value={form.phone}
      onChange={(e) => update("phone", e.target.value)}
      error={!!errors.phone}
      helperText={errors.phone}
      placeholder="0912345678"
      autoComplete="tel"
      sx={{
        "& .MuiInputBase-root": { fontSize: "0.9rem", marginTop: "4px" },
        "& .MuiInputLabel-root": { fontSize: "0.9rem" },
      }}
      InputLabelProps={{ shrink: true }}
      InputProps={{
        startAdornment: (
          <InputAdornment position="start">
            <FiPhone className="text-neutral-500 text-sm" />
          </InputAdornment>
        ),
      }}
    />

    <TextField
      fullWidth
      size="small"
      id="reg-dateOfBirth"
      label="Ngày sinh (tùy chọn)"
      type="date"
      value={form.dateOfBirth}
      onChange={(e) => update("dateOfBirth", e.target.value)}
      error={!!errors.dateOfBirth}
      helperText={errors.dateOfBirth}
      sx={{
        "& .MuiInputBase-root": { fontSize: "0.9rem", marginTop: "4px" },
        "& .MuiInputLabel-root": { fontSize: "0.9rem" },
      }}
      InputLabelProps={{ shrink: true }}
      InputProps={{
        startAdornment: (
          <InputAdornment position="start">
            <FiCalendar className="text-neutral-500 text-sm" />
          </InputAdornment>
        ),
      }}
    />

    <div>
      <label className="block text-sm font-medium text-neutral-700 mb-2">Giới tính (tùy chọn)</label>
      <div className="flex gap-4">
        {["Nam", "Nữ", "Khác"].map((g) => (
          <label key={g} className="flex items-center gap-2 cursor-pointer">
            <input
              type="radio"
              name="gender"
              value={g}
              checked={form.gender === g}
              onChange={(e) => update("gender", e.target.value)}
              className="w-4 h-4 text-forest-600 focus:ring-forest-500"
            />
            <span className="text-sm text-neutral-700">{g}</span>
          </label>
        ))}
      </div>
    </div>

    <TextField
      fullWidth
      size="small"
      id="reg-address"
      label="Địa chỉ (tùy chọn)"
      value={form.address}
      onChange={(e) => update("address", e.target.value)}
      error={!!errors.address}
      helperText={errors.address}
      placeholder="123 Đường ABC, Quận 1, TP.HCM"
      multiline
      rows={2}
      sx={{
        "& .MuiInputBase-root": { fontSize: "0.9rem", marginTop: "4px" },
        "& .MuiInputLabel-root": { fontSize: "0.9rem" },
      }}
      InputLabelProps={{ shrink: true }}
      InputProps={{
        startAdornment: (
          <InputAdornment position="start">
            <FiMapPin className="text-neutral-500 text-sm self-start mt-2" />
          </InputAdornment>
        ),
      }}
    />
  </div>
);

// ============ FORGOT PASSWORD STEPS ============

const ForgotPasswordStep1 = ({ form, errors, update }) => (
  <div className="space-y-5">
    <div className="bg-amber-50 border border-amber-200 rounded-lg p-4 text-sm text-amber-800">
      <p className="font-medium mb-1">🔑 Khôi phục mật khẩu</p>
      <p className="text-xs">Nhập email đã đăng ký, chúng tôi sẽ gửi mã xác nhận để bạn đặt lại mật khẩu mới.</p>
    </div>

    <TextField
      fullWidth
      size="small"
      id="forgot-email"
      label="Email"
      type="email"
      value={form.email}
      onChange={(e) => update("email", e.target.value)}
      error={!!errors.email}
      helperText={errors.email}
      placeholder="ban@example.com"
      autoComplete="email"
      sx={{
        "& .MuiInputBase-root": { fontSize: "0.9rem", marginTop: "4px" },
        "& .MuiInputLabel-root": { fontSize: "0.9rem" },
      }}
      InputLabelProps={{ shrink: true }}
      InputProps={{
        startAdornment: (
          <InputAdornment position="start">
            <FiMail className="text-neutral-500 text-sm" />
          </InputAdornment>
        ),
      }}
    />
  </div>
);

const ForgotPasswordStep2 = ({ form, errors, update, showPw, setShowPw, resendCountdown, resendCode }) => (
  <div className="space-y-5">
    <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 text-sm text-blue-800">
      <p className="font-medium mb-1">📧 Kiểm tra email</p>
      <p className="text-xs">Nhập mã xác nhận 6 số và mật khẩu mới của bạn.</p>
    </div>

    <TextField
      fullWidth
      size="small"
      id="forgot-code"
      label="Mã xác nhận (6 ký tự)"
      value={form.code}
      onChange={(e) => update("code", e.target.value.slice(0, 6))}
      error={!!errors.code}
      helperText={errors.code}
      placeholder="123456"
      inputProps={{ maxLength: 6 }}
      sx={{
        "& .MuiInputBase-root": { fontSize: "0.9rem", marginTop: "4px" },
        "& .MuiInputLabel-root": { fontSize: "0.9rem" },
      }}
      InputLabelProps={{ shrink: true }}
    />

    <TextField
      fullWidth
      size="small"
      id="forgot-newPassword"
      label="Mật khẩu mới"
      type={showPw ? "text" : "password"}
      value={form.newPassword}
      onChange={(e) => update("newPassword", e.target.value)}
      error={!!errors.newPassword}
      helperText={errors.newPassword}
      placeholder="••••••••"
      autoComplete="new-password"
      sx={{
        "& .MuiInputBase-root": { fontSize: "0.9rem", marginTop: "4px" },
        "& .MuiInputLabel-root": { fontSize: "0.9rem" },
      }}
      InputLabelProps={{ shrink: true }}
      InputProps={{
        startAdornment: (
          <InputAdornment position="start">
            <FiLock className="text-neutral-500 text-sm" />
          </InputAdornment>
        ),
        endAdornment: (
          <InputAdornment position="end">
            <IconButton onClick={() => setShowPw((s) => !s)} edge="end" size="small">
              {showPw ? <FiEyeOff className="text-sm" /> : <FiEye className="text-sm" />}
            </IconButton>
          </InputAdornment>
        ),
      }}
    />

    <div className="text-center">
      {resendCountdown > 0 ? (
        <p className="text-xs text-neutral-500">Gửi lại sau {resendCountdown}s</p>
      ) : (
        <button onClick={resendCode} className="text-xs text-forest-600 hover:text-forest-700 hover:underline font-medium">
          Gửi lại mã xác nhận
        </button>
      )}
    </div>
  </div>
);

// New Password Challenge Step (for admin-created users)
const NewPasswordChallengeStep = ({ form, errors, update, showPw, setShowPw, showPw2, setShowPw2 }) => (
  <div className="space-y-5">
    <div className="bg-amber-50 border border-amber-200 rounded-lg p-4 text-sm text-amber-800">
      <p className="font-medium mb-1">🔐 Đặt mật khẩu mới</p>
      <p className="text-xs">Đây là lần đăng nhập đầu tiên. Vui lòng đặt mật khẩu mới để hoàn tất kích hoạt tài khoản.</p>
    </div>

    <TextField
      fullWidth
      size="small"
      id="new-password"
      label="Mật khẩu mới"
      type={showPw ? "text" : "password"}
      value={form.newPassword}
      onChange={(e) => update("newPassword", e.target.value)}
      error={!!errors.newPassword}
      helperText={errors.newPassword}
      placeholder="••••••••"
      autoComplete="new-password"
      sx={{
        "& .MuiInputBase-root": { fontSize: "0.9rem", marginTop: "4px" },
        "& .MuiInputLabel-root": { fontSize: "0.9rem" },
      }}
      InputLabelProps={{ shrink: true }}
      InputProps={{
        startAdornment: (
          <InputAdornment position="start">
            <FiLock className="text-neutral-500 text-sm" />
          </InputAdornment>
        ),
        endAdornment: (
          <InputAdornment position="end">
            <IconButton onClick={() => setShowPw((s) => !s)} edge="end" size="small">
              {showPw ? <FiEyeOff className="text-sm" /> : <FiEye className="text-sm" />}
            </IconButton>
          </InputAdornment>
        ),
      }}
    />

    <TextField
      fullWidth
      size="small"
      id="new-password-confirm"
      label="Xác nhận mật khẩu"
      type={showPw2 ? "text" : "password"}
      value={form.newPasswordConfirm}
      onChange={(e) => update("newPasswordConfirm", e.target.value)}
      error={!!errors.newPasswordConfirm}
      helperText={errors.newPasswordConfirm}
      placeholder="••••••••"
      autoComplete="new-password"
      sx={{
        "& .MuiInputBase-root": { fontSize: "0.9rem", marginTop: "4px" },
        "& .MuiInputLabel-root": { fontSize: "0.9rem" },
      }}
      InputLabelProps={{ shrink: true }}
      InputProps={{
        startAdornment: (
          <InputAdornment position="start">
            <FiLock className="text-neutral-500 text-sm" />
          </InputAdornment>
        ),
        endAdornment: (
          <InputAdornment position="end">
            <IconButton onClick={() => setShowPw2((s) => !s)} edge="end" size="small">
              {showPw2 ? <FiEyeOff className="text-sm" /> : <FiEye className="text-sm" />}
            </IconButton>
          </InputAdornment>
        ),
      }}
    />

    <div className="bg-neutral-50 border border-neutral-200 rounded-lg p-3 text-xs text-neutral-600">
      <p className="font-medium mb-1">Yêu cầu mật khẩu:</p>
      <ul className="list-disc list-inside space-y-0.5 ml-1">
        <li>Ít nhất 6 ký tự</li>
        <li>Nên có chữ hoa, chữ thường và số</li>
      </ul>
    </div>
  </div>
);

// ============ MAIN COMPONENT ============

const AuthModal = ({ open, onClose, initialMode = "login" }) => {
  const { login, register, confirmSignUp, resendCode: resendSignupCode, forgotPassword, confirmForgotPassword, completeNewPassword } = useAuth();
  const toast = useToast();
  const [mode, setMode] = useState(initialMode);
  const [step, setStep] = useState(1);
  const [form, setForm] = useState({
    email: "",
    password: "",
    confirmPassword: "",
    fullName: "",
    phone: "",
    dateOfBirth: "",
    gender: "",
    address: "",
    province: "",
    district: "",
    ward: "",
    otp: "",
    code: "",
    newPassword: "",
    newPasswordConfirm: "",
  });
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);
  const [showPw, setShowPw] = useState(false);
  const [showPw2, setShowPw2] = useState(false);
  const [resendCountdown, setResendCountdown] = useState(0);
  const [requiresNewPassword, setRequiresNewPassword] = useState(false);

  const dialogRef = useRef(null);
  const announceRef = useRef(null);
  const addressData = useVietnamAddress(form.province, form.district);

  // Reset on close
  useEffect(() => {
    if (!open) {
      setForm({
        email: "",
        password: "",
        confirmPassword: "",
        fullName: "",
        phone: "",
        dateOfBirth: "",
        gender: "",
        address: "",
        province: "",
        district: "",
        ward: "",
        otp: "",
        code: "",
        newPassword: "",
      });
      setErrors({});
      setStep(1);
      setMode(initialMode);
    }
  }, [open, initialMode]);

  // Countdown timer
  useEffect(() => {
    if (resendCountdown > 0) {
      const timer = setTimeout(() => setResendCountdown(resendCountdown - 1), 1000);
      return () => clearTimeout(timer);
    }
  }, [resendCountdown]);

  // Screen reader announcement
  useEffect(() => {
    if (mode === "register" && announceRef.current) {
      announceRef.current.textContent = `Bước ${step} / 3`;
    } else if (mode === "forgot" && announceRef.current) {
      announceRef.current.textContent = `Quên mật khẩu - Bước ${step} / 2`;
    }
  }, [step, mode]);

  const update = useCallback((key, val) => {
    setForm((prev) => ({ ...prev, [key]: val }));
    setErrors((prev) => ({ ...prev, [key]: undefined }));
  }, []);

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

  // ============ SUBMIT HANDLERS ============

  const submit = async () => {
    if (mode === "login") {
      if (!validate(loginSchema)) return;
      setLoading(true);
      try {
        await login(form.email, form.password);
        toast.success("Đăng nhập thành công!");
        onClose();
      } catch (err) {
        // Check if it's NEW_PASSWORD_REQUIRED challenge
        if (err.message && err.message.includes('đặt mật khẩu mới')) {
          setRequiresNewPassword(true);
          toast.info("Vui lòng đặt mật khẩu mới để hoàn tất đăng nhập");
        } else {
          toast.error(err.message || "Đăng nhập thất bại");
        }
      } finally {
        setLoading(false);
      }
    } else if (mode === "register") {
      if (step === 1) {
        // Step 1: Email + Password → Cognito
        if (!validate(registerStep1Schema)) return;
        setLoading(true);
        try {
          await register({ email: form.email, password: form.password });
          setResendCountdown(60);
          setStep(2);
          toast.info("Đã gửi OTP đến email của bạn");
        } catch (err) {
          toast.error(err.message || "Đăng ký thất bại");
        } finally {
          setLoading(false);
        }
      } else if (step === 2) {
        // Step 2: OTP confirmation → Auto login
        if (!validate(registerStep2Schema)) return;
        setLoading(true);
        try {
          await confirmSignUp(form.email, form.otp);
          await login(form.email, form.password);
          setStep(3);
          toast.info("Email đã xác nhận! Hãy nhập thông tin của bạn.");
        } catch (err) {
          toast.error(err.message || "Xác thực thất bại");
        } finally {
          setLoading(false);
        }
      } else if (step === 3) {
        // Step 3: Create user info → User Service API
        if (!validate(registerStep3Schema)) return;
        setLoading(true);
        try {
          const { userService } = await import('../../service/user.service');

          // Build address from province/district/ward or use form.address
          let address = form.address || '';
          if (form.ward || form.district || form.province) {
            const provinceName = addressData.provinces.find(p => p.code === form.province)?.name || '';
            const districtName = addressData.districts.find(d => d.code === form.district)?.name || '';
            const wardName = addressData.wards.find(w => w.code === form.ward)?.name || '';
            address = [wardName, districtName, provinceName].filter(Boolean).join(', ');
          }

          await userService.createUserInfo({
            fullName: form.fullName,
            phoneNumber: form.phone || null,
            dateOfBirth: form.dateOfBirth || null,
            gender: form.gender || null,
            address: address || null,
          });

          toast.success("Đăng ký hoàn tất!");
          onClose();
        } catch (err) {
          toast.error(err.message || "Tạo thông tin thất bại");
        } finally {
          setLoading(false);
        }
      }
    } else if (mode === "forgot") {
      if (step === 1) {
        if (!validate(forgotPasswordStep1Schema)) return;
        setLoading(true);
        try {
          await forgotPassword(form.email);
          setResendCountdown(60);
          setStep(2);
          toast.info("Đã gửi mã xác nhận đến email");
        } catch (err) {
          toast.error(err.message || "Gửi mã thất bại");
        } finally {
          setLoading(false);
        }
      } else if (step === 2) {
        if (!validate(forgotPasswordStep2Schema)) return;
        setLoading(true);
        try {
          await confirmForgotPassword(form.email, form.code, form.newPassword);
          toast.success("Đặt lại mật khẩu thành công!");
          switchMode("login");
        } catch (err) {
          toast.error(err.message || "Xác nhận thất bại");
        } finally {
          setLoading(false);
        }
      }
    }
  };

  const resendOTP = async () => {
    try {
      await resendSignupCode(form.email);
      setResendCountdown(60);
      toast.info("Đã gửi lại OTP");
    } catch (err) {
      toast.error("Gửi lại thất bại: " + err.message);
    }
  };

  const resendCode = async () => {
    try {
      await forgotPassword(form.email);
      setResendCountdown(60);
      toast.info("Đã gửi lại mã xác nhận");
    } catch (err) {
      toast.error("Gửi lại thất bại");
    }
  };

  const submitNewPassword = async () => {
    if (!validate(newPasswordChallengeSchema)) return;
    setLoading(true);
    try {
      await completeNewPassword(form.newPassword);
      toast.success("Đặt mật khẩu thành công! Đăng nhập hoàn tất.");
      onClose();
    } catch (err) {
      toast.error(err.message || "Đặt mật khẩu thất bại");
    } finally {
      setLoading(false);
    }
  };

  const goBack = () => {
    if ((mode === "register" || mode === "forgot") && step > 1) setStep(step - 1);
  };

  const switchMode = (newMode) => {
    setMode(newMode);
    setStep(1);
    setErrors({});
  };

  const handleForgotPassword = () => {
    switchMode("forgot");
  };

  if (!open) return null;

  // Mode index for slider: 0 = login, 1 = register, 2 = forgot
  const modeIndex = mode === "login" ? 0 : mode === "register" ? 1 : 2;

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          className="fixed inset-0 z-[100] flex items-center justify-center bg-neutral-900/55 backdrop-blur-sm p-4"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
        >
          <span ref={announceRef} className="sr-only" aria-live="polite" />
          <dialog
            open
            ref={dialogRef}
            aria-labelledby="auth-modal-title"
            className="relative w-[95vw] sm:w-[85vw] md:w-[75vw] lg:w-[60vw] xl:w-[55vw] min-w-[380px] max-w-[1200px] bg-white rounded-3xl shadow-2xl overflow-hidden p-0 border-0 aspect-[4/3]"
          >
            {/* Desktop Triple Slider */}
            <div className="hidden md:block absolute inset-0">
              <motion.div
                className="flex w-[300%] h-full"
                animate={{ x: `${-modeIndex * 33.333}%` }}
                transition={{ type: "spring", stiffness: 300, damping: 35 }}
              >
                {/* LOGIN VIEW */}
                <div className="w-1/3 h-full grid grid-cols-2">
                  <div className="relative flex flex-col justify-center h-full p-8 bg-white">
                    <button
                      onClick={onClose}
                      aria-label="Đóng"
                      className="absolute top-4 right-4 text-neutral-500 hover:text-neutral-700 p-1.5 rounded-full hover:bg-neutral-100"
                    >
                      <FiX className="w-5 h-5" />
                    </button>
                    <div className="max-h-[calc(100%-4rem)] overflow-y-auto pr-2">
                      <h1 id="auth-modal-title" className="text-2xl font-bold text-forest-700 mb-6">
                        Đăng Nhập
                      </h1>
                      <div className="mb-6">
                        <LoginStep
                          form={form}
                          errors={errors}
                          update={update}
                          showPw={showPw}
                          setShowPw={setShowPw}
                          onForgotPassword={handleForgotPassword}
                        />
                      </div>
                      <div className="space-y-3">
                        <button
                          onClick={submit}
                          disabled={loading}
                          className="relative w-full inline-flex justify-center items-center gap-2 rounded-xl bg-forest-600 disabled:opacity-60 text-white px-5 py-2.5 text-sm font-semibold shadow-sm hover:bg-forest-500 focus:outline-none focus-visible:ring-2 focus-visible:ring-forest-400 overflow-hidden group"
                        >
                          <span className="relative z-10 flex items-center gap-2">
                            {loading ? "Đang xử lý..." : "Đăng Nhập"}
                            {!loading && <FiArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />}
                          </span>
                          <span className="absolute inset-0 -translate-x-full group-hover:translate-x-0 transition-transform duration-700 bg-gradient-to-r from-forest-400/0 via-forest-300/25 to-golden-300/10" />
                        </button>
                        <div className="text-xs text-neutral-500 text-center">
                          Chưa có tài khoản?{" "}
                          <button onClick={() => switchMode("register")} className="text-forest-600 font-medium hover:underline">
                            Đăng ký
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="relative flex flex-col justify-center items-center text-center p-10 bg-gradient-to-br from-forest-600 via-forest-500 to-teal-500 text-white">
                    <div className="max-w-sm mx-auto space-y-5">
                      <h2 className="text-3xl font-bold">Hello, Friend!</h2>
                      <p className="text-white/85 text-sm leading-relaxed">
                        Nhập thông tin cá nhân và bắt đầu hành trình chữa lành cùng chúng tôi.
                      </p>
                      <button
                        onClick={() => switchMode("register")}
                        className="inline-flex items-center justify-center px-6 py-3 rounded-full border border-white/40 hover:border-white font-semibold text-sm tracking-wide backdrop-blur-sm hover:bg-white/10 transition"
                      >
                        SIGN UP
                      </button>
                    </div>
                    <div
                      className="absolute inset-0 opacity-20 pointer-events-none"
                      style={{ background: "radial-gradient(circle at 30% 20%, rgba(255,255,255,0.4), transparent 70%)" }}
                    />
                  </div>
                </div>

                {/* REGISTER VIEW */}
                <div className="w-1/3 h-full grid grid-cols-2">
                  <div className="relative flex flex-col justify-center items-center text-center p-10 bg-gradient-to-br from-forest-600 via-forest-500 to-teal-500 text-white">
                    <div className="max-w-sm mx-auto space-y-5">
                      <h2 className="text-3xl font-bold">Welcome Back!</h2>
                      <p className="text-white/85 text-sm leading-relaxed">
                        Để tiếp tục kết nối & theo dõi tiến trình, hãy đăng nhập tài khoản của bạn.
                      </p>
                      <button
                        onClick={() => switchMode("login")}
                        className="inline-flex items-center justify-center px-6 py-3 rounded-full border border-white/40 hover:border-white font-semibold text-sm tracking-wide backdrop-blur-sm hover:bg-white/10 transition"
                      >
                        SIGN IN
                      </button>
                    </div>
                    <div
                      className="absolute inset-0 opacity-20 pointer-events-none"
                      style={{ background: "radial-gradient(circle at 70% 30%, rgba(255,255,255,0.45), transparent 70%)" }}
                    />
                  </div>
                  <div className="relative flex flex-col justify-center h-full p-8 bg-white">
                    <button
                      onClick={onClose}
                      aria-label="Đóng"
                      className="absolute top-4 right-4 text-neutral-500 hover:text-neutral-700 p-1.5 rounded-full hover:bg-neutral-100"
                    >
                      <FiX className="w-5 h-5" />
                    </button>
                    <div className="max-h-[calc(100%-4rem)] overflow-y-auto pr-2">
                      <h1 className="text-2xl font-bold text-forest-700 mb-2">Tạo Tài Khoản</h1>
                      <p className="text-xs uppercase tracking-widest font-medium text-neutral-500 mb-5">Bước {step} / 4</p>
                      <div className="mb-6">
                        {step === 1 && (
                          <RegisterStep1
                            form={form}
                            errors={errors}
                            update={update}
                            showPw={showPw}
                            setShowPw={setShowPw}
                            showPw2={showPw2}
                            setShowPw2={setShowPw2}
                          />
                        )}
                        {step === 2 && (
                          <RegisterStep2
                            form={form}
                            errors={errors}
                            update={update}
                            resendCountdown={resendCountdown}
                            resendOTP={resendOTP}
                          />
                        )}
                        {step === 3 && <RegisterStep3 form={form} errors={errors} update={update} />}
                      </div>
                      <div className="space-y-3">
                        <button
                          onClick={submit}
                          disabled={loading}
                          className="relative w-full inline-flex justify-center items-center gap-2 rounded-xl bg-forest-600 disabled:opacity-60 text-white px-5 py-2.5 text-sm font-semibold shadow-sm hover:bg-forest-500 focus:outline-none focus-visible:ring-2 focus-visible:ring-forest-400 overflow-hidden group"
                        >
                          <span className="relative z-10 flex items-center gap-2">
                            {loading ? "Đang xử lý..." : step < 3 ? "Tiếp Tục" : "Hoàn Tất"}
                            {!loading && <FiArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />}
                          </span>
                          <span className="absolute inset-0 -translate-x-full group-hover:translate-x-0 transition-transform duration-700 bg-gradient-to-r from-forest-400/0 via-forest-300/25 to-golden-300/10" />
                        </button>
                        {step > 1 && step <= 3 && (
                          <button
                            onClick={goBack}
                            className="inline-flex justify-center items-center gap-2 rounded-xl border border-neutral-300 px-5 py-2 text-sm text-neutral-600 hover:bg-neutral-50 transition"
                          >
                            <FiArrowLeft className="w-4 h-4" /> Quay Lại
                          </button>
                        )}
                        <div className="text-xs text-neutral-500 text-center">
                          Đã có tài khoản?{" "}
                          <button onClick={() => switchMode("login")} className="text-forest-600 font-medium hover:underline">
                            Đăng nhập
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                {/* FORGOT PASSWORD VIEW */}
                <div className="w-1/3 h-full grid grid-cols-2">
                  <div className="relative flex flex-col justify-center h-full p-8 bg-white">
                    <button
                      onClick={onClose}
                      aria-label="Đóng"
                      className="absolute top-4 right-4 text-neutral-500 hover:text-neutral-700 p-1.5 rounded-full hover:bg-neutral-100"
                    >
                      <FiX className="w-5 h-5" />
                    </button>
                    <div className="max-h-[calc(100%-4rem)] overflow-y-auto pr-2">
                      <h1 className="text-2xl font-bold text-forest-700 mb-2">Quên Mật Khẩu</h1>
                      <p className="text-xs uppercase tracking-widest font-medium text-neutral-500 mb-5">Bước {step} / 2</p>
                      <div className="mb-6">
                        {step === 1 && <ForgotPasswordStep1 form={form} errors={errors} update={update} />}
                        {step === 2 && (
                          <ForgotPasswordStep2
                            form={form}
                            errors={errors}
                            update={update}
                            showPw={showPw}
                            setShowPw={setShowPw}
                            resendCountdown={resendCountdown}
                            resendCode={resendCode}
                          />
                        )}
                      </div>
                      <div className="space-y-3">
                        <button
                          onClick={submit}
                          disabled={loading}
                          className="relative w-full inline-flex justify-center items-center gap-2 rounded-xl bg-forest-600 disabled:opacity-60 text-white px-5 py-2.5 text-sm font-semibold shadow-sm hover:bg-forest-500 focus:outline-none focus-visible:ring-2 focus-visible:ring-forest-400 overflow-hidden group"
                        >
                          <span className="relative z-10 flex items-center gap-2">
                            {loading ? "Đang xử lý..." : step === 1 ? "Gửi Mã" : "Xác Nhận"}
                            {!loading && <FiArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />}
                          </span>
                          <span className="absolute inset-0 -translate-x-full group-hover:translate-x-0 transition-transform duration-700 bg-gradient-to-r from-forest-400/0 via-forest-300/25 to-golden-300/10" />
                        </button>
                        {step > 1 && (
                          <button
                            onClick={goBack}
                            className="inline-flex justify-center items-center gap-2 rounded-xl border border-neutral-300 px-5 py-2 text-sm text-neutral-600 hover:bg-neutral-50 transition"
                          >
                            <FiArrowLeft className="w-4 h-4" /> Quay Lại
                          </button>
                        )}
                        <div className="text-xs text-neutral-500 text-center">
                          Nhớ mật khẩu?{" "}
                          <button onClick={() => switchMode("login")} className="text-forest-600 font-medium hover:underline">
                            Đăng nhập
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="relative flex flex-col justify-center items-center text-center p-10 bg-gradient-to-br from-amber-500 via-orange-500 to-red-500 text-white">
                    <div className="max-w-sm mx-auto space-y-5">
                      <div className="w-16 h-16 mx-auto bg-white/20 rounded-full flex items-center justify-center backdrop-blur-sm">
                        <FiLock className="w-8 h-8" />
                      </div>
                      <h2 className="text-3xl font-bold">Đừng Lo!</h2>
                      <p className="text-white/85 text-sm leading-relaxed">
                        Chúng tôi sẽ giúp bạn khôi phục quyền truy cập vào tài khoản ngay lập tức.
                      </p>
                      <button
                        onClick={() => switchMode("login")}
                        className="inline-flex items-center justify-center px-6 py-3 rounded-full border border-white/40 hover:border-white font-semibold text-sm tracking-wide backdrop-blur-sm hover:bg-white/10 transition"
                      >
                        BACK TO LOGIN
                      </button>
                    </div>
                    <div
                      className="absolute inset-0 opacity-20 pointer-events-none"
                      style={{ background: "radial-gradient(circle at 50% 50%, rgba(255,255,255,0.4), transparent 70%)" }}
                    />
                  </div>
                </div>
              </motion.div>
            </div>

            {/* Mobile View */}
            <div className="md:hidden relative flex flex-col h-full p-7 bg-white">
              <button
                onClick={onClose}
                aria-label="Đóng"
                className="absolute top-4 right-4 text-neutral-500 hover:text-neutral-700 p-2 rounded-full hover:bg-neutral-100"
              >
                <FiX className="w-5 h-5" />
              </button>
              <h1 className="text-2xl font-bold text-forest-700 mb-3">
                {requiresNewPassword
                  ? "Đặt Mật Khẩu Mới"
                  : mode === "login" ? "Đăng Nhập" : mode === "register" ? "Tạo Tài Khoản" : "Quên Mật Khẩu"}
              </h1>
              {(mode === "register" || mode === "forgot") && (
                <p className="text-xs uppercase tracking-widest font-medium text-neutral-500 mb-5">
                  Bước {step} / {mode === "register" ? "4" : "2"}
                </p>
              )}
              <div className="flex-1 overflow-y-auto space-y-6 pr-2">
                {requiresNewPassword ? (
                  <NewPasswordChallengeStep
                    form={form}
                    errors={errors}
                    update={update}
                    showPw={showPw}
                    setShowPw={setShowPw}
                    showPw2={showPw2}
                    setShowPw2={setShowPw2}
                  />
                ) : mode === "login" ? (
                  <LoginStep
                    form={form}
                    errors={errors}
                    update={update}
                    showPw={showPw}
                    setShowPw={setShowPw}
                    onForgotPassword={handleForgotPassword}
                  />
                ) : null}
                {mode === "register" && step === 1 && (
                  <RegisterStep1
                    form={form}
                    errors={errors}
                    update={update}
                    showPw={showPw}
                    setShowPw={setShowPw}
                    showPw2={showPw2}
                    setShowPw2={setShowPw2}
                  />
                )}
                {mode === "register" && step === 2 && (
                  <RegisterStep2 form={form} errors={errors} update={update} resendCountdown={resendCountdown} resendOTP={resendOTP} />
                )}
                {mode === "register" && step === 3 && <RegisterStep3 form={form} errors={errors} update={update} />}
                {mode === "forgot" && step === 1 && <ForgotPasswordStep1 form={form} errors={errors} update={update} />}
                {mode === "forgot" && step === 2 && (
                  <ForgotPasswordStep2
                    form={form}
                    errors={errors}
                    update={update}
                    showPw={showPw}
                    setShowPw={setShowPw}
                    resendCountdown={resendCountdown}
                    resendCode={resendCode}
                  />
                )}
              </div>
              <div className="mt-6 space-y-3">
                <button
                  onClick={requiresNewPassword ? submitNewPassword : submit}
                  disabled={loading}
                  className="relative w-full inline-flex justify-center items-center gap-2 rounded-xl bg-forest-600 disabled:opacity-60 text-white px-5 py-3 font-semibold shadow-sm hover:bg-forest-500 focus:outline-none focus-visible:ring-2 focus-visible:ring-forest-400 overflow-hidden group"
                >
                  <span className="relative z-10 flex items-center gap-2">
                    {loading
                      ? "Đang xử lý..."
                      : requiresNewPassword
                        ? "Xác Nhận"
                        : mode === "login"
                        ? "Đăng Nhập"
                        : mode === "register"
                          ? step < 3
                            ? "Tiếp Tục"
                            : "Hoàn Tất"
                          : step === 1
                            ? "Gửi Mã"
                            : "Xác Nhận"}
                    {!loading && <FiArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />}
                  </span>
                  <span className="absolute inset-0 -translate-x-full group-hover:translate-x-0 transition-transform duration-700 bg-gradient-to-r from-forest-400/0 via-forest-300/25 to-golden-300/10" />
                </button>
                {((mode === "register" && step > 1 && step <= 3) || (mode === "forgot" && step > 1)) && (
                  <button
                    onClick={goBack}
                    className="inline-flex justify-center items-center gap-2 rounded-xl border border-neutral-300 px-5 py-3 text-neutral-600 hover:bg-neutral-50 transition"
                  >
                    <FiArrowLeft className="w-4 h-4" /> Quay Lại
                  </button>
                )}
                <div className="text-xs text-neutral-500 text-center">
                  {mode === "login" ? (
                    <button onClick={() => switchMode("register")} className="text-forest-600 font-medium hover:underline">
                      Chưa có tài khoản? Đăng ký
                    </button>
                  ) : mode === "register" ? (
                    <button onClick={() => switchMode("login")} className="text-forest-600 font-medium hover:underline">
                      Đã có tài khoản? Đăng nhập
                    </button>
                  ) : (
                    <button onClick={() => switchMode("login")} className="text-forest-600 font-medium hover:underline">
                      Nhớ mật khẩu? Đăng nhập
                    </button>
                  )}
                </div>
              </div>
            </div>
          </dialog>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default AuthModal;

AuthModal.propTypes = {
  open: PropTypes.bool.isRequired,
  onClose: PropTypes.func.isRequired,
  initialMode: PropTypes.oneOf(["login", "register", "forgot"]),
};