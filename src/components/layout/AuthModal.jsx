import React, { useEffect, useRef, useState, useCallback } from "react";
// eslint-disable-next-line no-unused-vars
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
} from "react-icons/fi";
import { z } from "zod";
import PropTypes from "prop-types";
import { useAuth } from "../../contexts/AuthContext";
import { useToast } from "../../components/ui/Toast";
import { useVietnamAddress } from "../../hooks/useVietnamAddress";
import authService from "../../service/auth-service";

// Lightweight auth modal integrated with AWS Cognito - Now with MUI TextField

const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

// Zod validation schemas
const loginSchema = z.object({
  email: z.string().trim().regex(emailRegex, { message: "Email không hợp lệ" }),
  password: z.string().min(6, "Mật khẩu ≥ 6 ký tự"),
});
const registerStep1Schema = z
  .object({
    email: z
      .string()
      .trim()
      .regex(emailRegex, { message: "Email không hợp lệ" }),
    password: z.string().min(6, "≥ 6 ký tự"),
    confirmPassword: z.string().min(6, "≥ 6 ký tự"),
  })
  .refine((d) => d.password === d.confirmPassword, {
    message: "Không khớp",
    path: ["confirmPassword"],
  });
const registerStep2Schema = z.object({
  fullName: z.string().trim().min(2, "Tên quá ngắn"),
  phone: z.string().optional(),
  dateOfBirth: z.string().optional(),
  gender: z.string().optional(),
});
const registerStep3Schema = z.object({
  province: z.string().optional(),
  district: z.string().optional(),
  ward: z.string().optional(),
});
const registerStep4Schema = z.object({ otp: z.string().length(6, "OTP 6 số") });

// Step subcomponents (pure presentational)
const LoginStep = ({ form, errors, update, showPw, setShowPw }) => (
  <div className="space-y-5">
    <TextField
      fullWidth
      size="small"
      variant="outlined"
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
        '& .MuiInputBase-root': { fontSize: '0.9rem', marginTop: '4px' },
        '& .MuiInputLabel-root': { fontSize: '0.9rem' },
        '& input': { lineHeight: 1.6 }
      }}
      slotProps={{ inputLabel: { shrink: true, sx: { bgcolor: 'background.paper', px: 0.5 } } }}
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
      variant="outlined"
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
        '& .MuiInputBase-root': { fontSize: '0.9rem', marginTop: '4px' },
        '& .MuiInputLabel-root': { fontSize: '0.9rem' },
        '& input': { lineHeight: 1.6 }
      }}
      slotProps={{ inputLabel: { shrink: true, sx: { bgcolor: 'background.paper', px: 0.5 } } }}
      InputProps={{
        startAdornment: (
          <InputAdornment position="start">
            <FiLock className="text-neutral-500 text-sm" />
          </InputAdornment>
        ),
        endAdornment: (
          <InputAdornment position="end">
            <IconButton
              onClick={() => setShowPw((s) => !s)}
              edge="end"
              size="small"
            >
              {showPw ? <FiEyeOff className="text-sm" /> : <FiEye className="text-sm" />}
            </IconButton>
          </InputAdornment>
        ),
      }}
    />
  </div>
);

const RegisterStep1 = ({
  form,
  errors,
  update,
  showPw,
  setShowPw,
  showPw2,
  setShowPw2,
}) => (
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
      sx={{ 
        '& .MuiInputBase-root': { fontSize: '0.9rem', marginTop: '4px' },
        '& .MuiInputLabel-root': { fontSize: '0.9rem' }
      }}
      slotProps={{ inputLabel: { shrink: true } }}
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
      placeholder="••••••"
      sx={{ 
        '& .MuiInputBase-root': { fontSize: '0.9rem', marginTop: '4px' },
        '& .MuiInputLabel-root': { fontSize: '0.9rem' }
      }}
      slotProps={{ inputLabel: { shrink: true } }}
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
      id="reg-confirm"
      label="Xác nhận mật khẩu"
      type={showPw2 ? "text" : "password"}
      value={form.confirmPassword}
      onChange={(e) => update("confirmPassword", e.target.value)}
      error={!!errors.confirmPassword}
      helperText={errors.confirmPassword}
      placeholder="••••••"
      sx={{ 
        '& .MuiInputBase-root': { fontSize: '0.9rem', marginTop: '4px' },
        '& .MuiInputLabel-root': { fontSize: '0.9rem' }
      }}
      slotProps={{ inputLabel: { shrink: true } }}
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

const RegisterStep2 = ({ form, errors, update }) => (
  <div className="space-y-5">
    <TextField
      fullWidth
      size="small"
      id="reg-fullname"
      label="Họ tên"
      value={form.fullName}
      onChange={(e) => update("fullName", e.target.value)}
      error={!!errors.fullName}
      helperText={errors.fullName}
      placeholder="Nguyễn Văn A"
      sx={{ 
        '& .MuiInputBase-root': { fontSize: '0.9rem', marginTop: '4px' },
        '& .MuiInputLabel-root': { fontSize: '0.9rem' }
      }}
      slotProps={{ inputLabel: { shrink: true } }}
      InputProps={{
        startAdornment: (
          <InputAdornment position="start">
            <FiUser className="text-neutral-500 text-sm" />
          </InputAdornment>
        ),
      }}
    />
    
    <div className="grid sm:grid-cols-2 gap-4">
      <TextField
        fullWidth
        size="small"
        id="reg-phone"
        label="SĐT (tuỳ chọn)"
        type="tel"
        value={form.phone}
        onChange={(e) => update("phone", e.target.value)}
        placeholder="090..."
        sx={{ 
          '& .MuiInputBase-root': { fontSize: '0.9rem', marginTop: '4px' },
          '& .MuiInputLabel-root': { fontSize: '0.9rem' }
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
        id="reg-dob"
        label="Ngày sinh"
        type="date"
        value={form.dateOfBirth}
        onChange={(e) => update("dateOfBirth", e.target.value)}
        InputLabelProps={{ shrink: true }}
        sx={{ 
          '& .MuiInputBase-root': { fontSize: '0.9rem', marginTop: '4px' },
          '& .MuiInputLabel-root': { fontSize: '0.9rem' }
        }}
        InputProps={{
          startAdornment: (
            <InputAdornment position="start">
              <FiCalendar className="text-neutral-500 text-sm" />
            </InputAdornment>
          ),
        }}
      />
    </div>
    
    <TextField
      fullWidth
      select
      size="small"
      id="reg-gender"
      label="Giới tính (tuỳ chọn)"
      value={form.gender}
      onChange={(e) => update("gender", e.target.value)}
      SelectProps={{ native: true }}
      sx={{ 
        '& .MuiInputBase-root': { fontSize: '0.9rem', marginTop: '4px' },
        '& .MuiInputLabel-root': { fontSize: '0.9rem' }
      }}
      slotProps={{ inputLabel: { shrink: true } }}
    >
      <option value="">-- Chọn --</option>
      <option value="male">Nam</option>
      <option value="female">Nữ</option>
      <option value="other">Khác</option>
    </TextField>
  </div>
);

const RegisterStep3 = ({ form, update, addressData }) => {
  const { provinces, districts, wards, fetchDistricts, fetchWards } = addressData;

  const handleProvinceChange = (provinceCode) => {
    update("province", provinceCode);
    update("district", "");
    update("ward", "");
    if (provinceCode) fetchDistricts(provinceCode);
  };

  const handleDistrictChange = (districtCode) => {
    update("district", districtCode);
    update("ward", "");
    if (districtCode) fetchWards(districtCode);
  };

  return (
    <div className="space-y-5">
      <p className="text-sm text-neutral-600 mb-1">
        Địa chỉ của bạn (tuỳ chọn - có thể bỏ qua)
      </p>

      <TextField
        fullWidth
        select
        size="small"
        id="reg-province"
        label="Tỉnh/Thành phố"
        value={form.province}
        onChange={(e) => handleProvinceChange(e.target.value)}
        SelectProps={{ native: true }}
        sx={{ 
          '& .MuiInputBase-root': { fontSize: '0.9rem', marginTop: '4px' },
          '& .MuiInputLabel-root': { fontSize: '0.9rem' }
        }}
        InputLabelProps={{ shrink: true }}
        InputProps={{
          startAdornment: (
            <InputAdornment position="start">
              <FiMapPin className="text-neutral-500 text-sm" />
            </InputAdornment>
          ),
        }}
      >
        <option value="">-- Chọn tỉnh/thành --</option>
        {provinces.map((p) => (
          <option key={p.code} value={p.code}>
            {p.name}
          </option>
        ))}
      </TextField>

      <div className="grid sm:grid-cols-2 gap-4">
        <TextField
          fullWidth
          select
          size="small"
          id="reg-district"
          label="Quận/Huyện"
          value={form.district}
          onChange={(e) => handleDistrictChange(e.target.value)}
          disabled={!form.province}
          SelectProps={{ native: true }}
          sx={{ 
            '& .MuiInputBase-root': { fontSize: '0.9rem', marginTop: '4px' },
            '& .MuiInputLabel-root': { fontSize: '0.9rem' }
          }}
          InputLabelProps={{ shrink: true }}
        >
          <option value="">-- Chọn quận/huyện --</option>
          {districts.map((d) => (
            <option key={d.code} value={d.code}>
              {d.name}
            </option>
          ))}
        </TextField>

        <TextField
          fullWidth
          select
          size="small"
          id="reg-ward"
          label="Phường/Xã"
          value={form.ward}
          onChange={(e) => update("ward", e.target.value)}
          disabled={!form.district}
          SelectProps={{ native: true }}
          sx={{ 
            '& .MuiInputBase-root': { fontSize: '0.9rem', marginTop: '4px' },
            '& .MuiInputLabel-root': { fontSize: '0.9rem' }
          }}
          InputLabelProps={{ shrink: true }}
        >
          <option value="">-- Chọn phường/xã --</option>
          {wards.map((w) => (
            <option key={w.code} value={w.code}>
              {w.name}
            </option>
          ))}
        </TextField>
      </div>
    </div>
  );
};

const RegisterStep4 = ({
  form,
  errors,
  update,
  resendCountdown,
  resendOTP,
}) => (
  <div className="space-y-5">
    <p className="text-sm text-neutral-600 leading-relaxed">
      Nhập mã OTP 6 số đã gửi đến{" "}
      <span className="font-medium text-forest-700">{form.email}</span>.
    </p>
    
    <TextField
      fullWidth
      size="small"
      id="reg-otp"
      label="Mã OTP"
      value={form.otp}
      onChange={(e) => update("otp", e.target.value.replace(/\D/g, ""))}
      error={!!errors.otp}
      helperText={errors.otp}
      inputProps={{ maxLength: 6 }}
      sx={{
        '& .MuiInputBase-root': { marginTop: '4px' },
        '& .MuiInputLabel-root': { fontSize: '0.9rem' },
        '& input': {
          letterSpacing: '0.3em',
          textAlign: 'center',
          fontSize: '1rem',
          fontWeight: 600,
        },
      }}
      slotProps={{ inputLabel: { shrink: true } }}
      placeholder="••••••"
    />
    
    <div className="text-xs text-neutral-500 flex items-center justify-center gap-2">
      {resendCountdown > 0 ? (
        <span>Gửi lại OTP sau {resendCountdown}s</span>
      ) : (
        <button
          type="button"
          onClick={resendOTP}
          className="text-forest-600 hover:underline font-medium"
        >
          Gửi lại mã
        </button>
      )}
    </div>
  </div>
);

LoginStep.propTypes = {
  form: PropTypes.object.isRequired,
  errors: PropTypes.object.isRequired,
  update: PropTypes.func.isRequired,
  showPw: PropTypes.bool.isRequired,
  setShowPw: PropTypes.func.isRequired,
};
RegisterStep1.propTypes = {
  form: PropTypes.object.isRequired,
  errors: PropTypes.object.isRequired,
  update: PropTypes.func.isRequired,
  showPw: PropTypes.bool.isRequired,
  setShowPw: PropTypes.func.isRequired,
  showPw2: PropTypes.bool.isRequired,
  setShowPw2: PropTypes.func.isRequired,
};
RegisterStep2.propTypes = {
  form: PropTypes.object.isRequired,
  errors: PropTypes.object.isRequired,
  update: PropTypes.func.isRequired,
};
RegisterStep3.propTypes = {
  form: PropTypes.object.isRequired,
  errors: PropTypes.object.isRequired,
  update: PropTypes.func.isRequired,
  addressData: PropTypes.object.isRequired,
};
RegisterStep4.propTypes = {
  form: PropTypes.object.isRequired,
  errors: PropTypes.object.isRequired,
  update: PropTypes.func.isRequired,
  resendCountdown: PropTypes.number.isRequired,
  resendOTP: PropTypes.func.isRequired,
};

const AuthModal = ({ open, onClose, initialMode = "login" }) => {
  const [mode, setMode] = useState(initialMode); // 'login' | 'register'
  const [step, setStep] = useState(1); // register steps 1..4 (now)
  const [showPw, setShowPw] = useState(false);
  const [showPw2, setShowPw2] = useState(false);
  const [form, setForm] = useState({
    email: "",
    password: "",
    confirmPassword: "",
    fullName: "",
    phone: "",
    dateOfBirth: "",
    gender: "",
    province: "",
    district: "",
    ward: "",
    otp: "",
  });
  const [forgot, setForgot] = useState({ code: "", newPassword: "" });
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);
  const [resendCountdown, setResendCountdown] = useState(0);
  const dialogRef = useRef(null);
  const announceRef = useRef(null);
  const [showForgot, setShowForgot] = useState(false);

  // Use auth context and toast
  const { login, register, confirmSignUp, resendCode } = useAuth();
  const toast = useToast();
  
  // Use Vietnam address hook
  const addressData = useVietnamAddress();

  useEffect(() => {
    if (open) {
      setMode(initialMode);
      setStep(1);
      setForm({
        email: "",
        password: "",
        confirmPassword: "",
        fullName: "",
        phone: "",
        dateOfBirth: "",
        gender: "",
        province: "",
        district: "",
        ward: "",
        otp: "",
      });
      setForgot({ code: "", newPassword: "" });
      setErrors({});
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [open, initialMode]);

  useEffect(() => {
    const handleKey = (e) => {
      if (!open) return;
      if (e.key === "Escape") onClose();
      if (e.key === "Tab") {
        const focusable = dialogRef.current?.querySelectorAll(
          'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])'
        );
        if (!focusable || focusable.length === 0) return;
        const first = focusable[0];
        const last = focusable[focusable.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [open, onClose]);

  // Autofocus first interactive element when opening / step change
  useEffect(() => {
    if (open) {
      setTimeout(() => {
        const target = dialogRef.current?.querySelector("input, button");
        target?.focus();
      }, 50);
    }
  }, [open, mode, step]);

  const update = (field, value) => setForm((f) => ({ ...f, [field]: value }));

  const validateStep = useCallback(() => {
    try {
      if (mode === "login")
        loginSchema.parse({ email: form.email, password: form.password });
      else if (step === 1)
        registerStep1Schema.parse({
          email: form.email,
          password: form.password,
          confirmPassword: form.confirmPassword,
        });
      else if (step === 2)
        registerStep2Schema.parse({
          fullName: form.fullName,
          phone: form.phone,
          dateOfBirth: form.dateOfBirth,
          gender: form.gender,
        });
      else if (step === 3)
        registerStep3Schema.parse({
          province: form.province,
          district: form.district,
          ward: form.ward,
        });
      else if (step === 4) registerStep4Schema.parse({ otp: form.otp });
      setErrors({});
      return true;
    } catch (err) {
      if (err.issues) {
        const map = {};
        err.issues.forEach((i) => {
          map[i.path[0]] = i.message;
        });
        setErrors(map);
      }
      return false;
    }
  }, [mode, step, form]);

  const submit = async () => {
    if (!validateStep()) return;
    setLoading(true);

    try {
      if (mode === "login") {
        // Đăng nhập với Cognito - đợi user state được update
        await login(form.email, form.password);
        toast.success("Đăng nhập thành công! ");
        onClose();
      } else if (step === 1) {
        // Step 1: Chỉ validate email + password, chuyển sang step 2
        toast.success("Email hợp lệ! Vui lòng điền thông tin cá nhân");
        setStep(2);
      } else if (step === 2) {
        // Step 2: Có thông tin cá nhân, chuyển sang step 3 để nhập địa chỉ (hoặc submit luôn)
        // Có thể thêm logic check email tồn tại ở đây nếu cần
        setStep(3);
      } else if (step === 3) {
        // Step 3: Submit đăng ký với đầy đủ thông tin
        
        // Nối địa chỉ thành string nếu có
        let addressString = '';
        if (form.province || form.district || form.ward) {
          const provinceName = addressData.provinces.find(p => p.code === form.province)?.name || '';
          const districtName = addressData.districts.find(d => d.code === form.district)?.name || '';
          const wardName = addressData.wards.find(w => w.code === form.ward)?.name || '';
          
          // Tạo chuỗi địa chỉ: "Phường, Quận, Tỉnh"
          const parts = [wardName, districtName, provinceName].filter(Boolean);
          addressString = parts.join(', ');
          
          console.log('📍 Địa chỉ đầy đủ:', addressString);
        }
        
        await register({
          email: form.email,
          password: form.password,
          fullName: form.fullName,
          phone: form.phone,
          dateOfBirth: form.dateOfBirth,
          gender: form.gender,
          address: addressString, // Thêm địa chỉ dạng string
        });
        
        console.log('✅ Đã đăng ký với địa chỉ:', addressString);
        
        toast.success("Đã gửi mã OTP đến email của bạn");
        setStep(4);
        setResendCountdown(60);
      } else if (step === 4) {
        // Step 4: Verify OTP
        await confirmSignUp(form.email, form.otp);
        toast.success("Xác thực thành công! Bạn có thể đăng nhập ngay");
        
        // Auto login sau khi verify - đợi user state được update
        await login(form.email, form.password);
        toast.success("Đăng nhập tự động thành công! 🎉");
        onClose();
      }
    } catch (error) {
      console.error("Auth error:", error);
      toast.error(error.message || "Đã xảy ra lỗi, vui lòng thử lại");
    } finally {
      setLoading(false);
    }
  };

  const resendOTP = async () => {
    if (resendCountdown > 0) return;
    
    try {
      setLoading(true);
      await resendCode(form.email);
      toast.success("Đã gửi lại mã OTP");
      setResendCountdown(60);
    } catch (error) {
      console.error("Resend OTP error:", error);
      toast.error(error.message || "Không thể gửi lại mã");
    } finally {
      setLoading(false);
    }
  };

  // Forgot password flow (send code to email)
  const handleForgotPassword = async () => {
    const targetEmail = form.email?.trim();
    setShowForgot(true);
    if (!targetEmail) {
      toast.error("Vui lòng nhập email trước");
      return;
    }
    try {
      setLoading(true);
      await authService.forgotPassword(targetEmail);
      toast.success("Đã gửi mã đặt lại mật khẩu tới email");
    } catch (error) {
      console.error("Forgot password error:", error);
      toast.error(error.message || "Không thể gửi mã đặt lại mật khẩu");
    } finally {
      setLoading(false);
    }
  };

  const handleConfirmNewPassword = async () => {
    const targetEmail = form.email?.trim();
    if (!targetEmail) {
      toast.error("Vui lòng nhập email trước");
      return;
    }
    if (!forgot.code || !forgot.newPassword) {
      toast.error("Nhập mã xác nhận và mật khẩu mới");
      return;
    }
    try {
      setLoading(true);
      await authService.confirmPassword(targetEmail, forgot.code.trim(), forgot.newPassword);
      toast.success("Đặt lại mật khẩu thành công. Vui lòng đăng nhập");
      // Xoá dữ liệu và trở về login
      setForgot({ code: "", newPassword: "" });
    } catch (error) {
      console.error("Confirm password error:", error);
      toast.error(error.message || "Không thể đặt lại mật khẩu");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (mode === "register" && step === 4 && resendCountdown > 0) {
      const t = setTimeout(() => setResendCountdown((c) => c - 1), 1000);
      return () => clearTimeout(t);
    }
  }, [resendCountdown, mode, step]);

  useEffect(() => {
    if (mode === "register" && announceRef.current) {
      announceRef.current.textContent = `Bước ${step} / 4`;
    }
  }, [step, mode]);

  const goBack = () => {
    if (mode === "register" && step > 1) setStep(step - 1);
  };

  // Switch between login/register with proper direction
  const switchMode = (newMode) => {
    setMode(newMode);
    setStep(1);
    setErrors({});
  };

  if (!open) return null;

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
            className="relative w-[95vw] sm:w-[85vw] md:w-[75vw] lg:w-[60vw] xl:w-[55vw] min-w-[380px] max-w-[1200px] bg-white rounded-3xl shadow-2xl overflow-hidden p-0 border-0 md:h-[80vh] max-h-[90vh]"
          >
            {/* Dual slider wrapper */}
            <div className="hidden md:block absolute inset-0">
              <motion.div
                className="flex w-[200%] h-full"
                animate={{ x: mode === 'login' ? '0%' : '-50%' }}
                transition={{ type: 'spring', stiffness: 300, damping: 35 }}
              >
                {/* LOGIN VIEW (form left, welcome right) */}
                <div className="w-1/2 h-full grid grid-cols-2">
                  {/* Form side */}
                  <div className="relative flex flex-col h-full min-h-0 p-8 bg-white">
                    <button onClick={onClose} aria-label="Đóng" className="absolute top-4 right-4 text-neutral-500 hover:text-neutral-700 p-1.5 rounded-full hover:bg-neutral-100">
                      <FiX className="w-5 h-5" />
                    </button>
                    <h1 id="auth-modal-title" className="text-2xl leading-snug font-bold text-forest-700 mb-6">Đăng Nhập</h1>
                    <div className="flex-1 overflow-y-auto pr-3 pt-2">
                      {/** Căn giữa dọc và hiển thị forgot theo trạng thái */}
                      <div className="flex flex-col justify-center">
                        <LoginStep form={form} errors={errors} update={update} showPw={showPw} setShowPw={setShowPw} />
                        {showForgot && (
                          <div className="mt-4 space-y-3">
                            <p className="text-xs text-neutral-500">Nhập mã đặt lại mật khẩu đã gửi tới email và tạo mật khẩu mới.</p>
                            <div className="grid sm:grid-cols-2 gap-3">
                              <TextField
                                fullWidth
                                size="small"
                                id="forgot-code"
                                label="Mã xác nhận"
                                value={forgot.code}
                                onChange={(e) => setForgot((f) => ({ ...f, code: e.target.value }))}
                                slotProps={{ inputLabel: { shrink: true } }}
                              />
                              <TextField
                                fullWidth
                                size="small"
                                id="forgot-new-password"
                                label="Mật khẩu mới"
                                type="password"
                                value={forgot.newPassword}
                                onChange={(e) => setForgot((f) => ({ ...f, newPassword: e.target.value }))}
                                slotProps={{ inputLabel: { shrink: true } }}
                              />
                            </div>
                            <div>
                              <button onClick={handleConfirmNewPassword} disabled={loading} className="inline-flex items-center gap-2 rounded-lg border border-neutral-300 px-4 py-2 text-sm text-neutral-700 hover:bg-neutral-50 transition">
                                Xác nhận mật khẩu mới
                              </button>
                            </div>
                          </div>
                        )}
                      </div>
                    </div>
                    <div className="mt-6 space-y-3">
                      <button onClick={submit} disabled={loading} className="relative w-full inline-flex justify-center items-center gap-2 rounded-xl bg-forest-600 disabled:opacity-60 text-white px-5 py-2.5 text-sm font-semibold shadow-sm hover:bg-forest-500 focus:outline-none focus-visible:ring-2 focus-visible:ring-forest-400 overflow-hidden group">
                        <span className="relative z-10 flex items-center gap-2">{loading ? 'Đang xử lý...' : 'Đăng Nhập'} {!loading && <FiArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />}</span>
                        <span className="absolute inset-0 -translate-x-full group-hover:translate-x-0 transition-transform duration-700 bg-gradient-to-r from-forest-400/0 via-forest-300/25 to-golden-300/10" />
                      </button>
                      <div className="text-xs text-neutral-500 text-center">
                        <button onClick={handleForgotPassword} className="text-forest-600 font-medium hover:underline">Quên mật khẩu?</button>
                      </div>
                      <div className="text-xs text-neutral-500 text-center">Chưa có tài khoản? <button onClick={()=>switchMode('register')} className="text-forest-600 font-medium hover:underline">Đăng ký</button></div>
                    </div>
                  </div>
                  {/* Welcome side */}
                  <div className="relative flex flex-col justify-center items-center text-center p-10 bg-gradient-to-br from-forest-600 via-forest-500 to-teal-500 text-white">
                    <div className="max-w-sm mx-auto space-y-5">
                      <h2 className="text-3xl font-bold">Hello, Friend!</h2>
                      <p className="text-white/85 text-sm leading-relaxed">Nhập thông tin cá nhân và bắt đầu hành trình chữa lành cùng chúng tôi.</p>
                      <button onClick={()=>switchMode('register')} className="inline-flex items-center justify-center px-6 py-3 rounded-full border border-white/40 hover:border-white font-semibold text-sm tracking-wide backdrop-blur-sm hover:bg-white/10 transition">SIGN UP</button>
                    </div>
                    <div className="absolute inset-0 opacity-20 pointer-events-none" style={{background:'radial-gradient(circle at 30% 20%, rgba(255,255,255,0.4), transparent 70%)'}} />
                  </div>
                </div>
                {/* REGISTER VIEW (welcome left, form right) */}
                <div className="w-1/2 h-full grid grid-cols-2">
                  {/* Welcome side */}
                  <div className="relative flex flex-col justify-center items-center text-center p-10 bg-gradient-to-br from-forest-600 via-forest-500 to-teal-500 text-white order-1">
                    <div className="max-w-sm mx-auto space-y-5">
                      <h2 className="text-3xl font-bold">Welcome Back!</h2>
                      <p className="text-white/85 text-sm leading-relaxed">Để tiếp tục kết nối & theo dõi tiến trình, hãy đăng nhập tài khoản của bạn.</p>
                      <button onClick={()=>switchMode('login')} className="inline-flex items-center justify-center px-6 py-3 rounded-full border border-white/40 hover:border-white font-semibold text-sm tracking-wide backdrop-blur-sm hover:bg-white/10 transition">SIGN IN</button>
                    </div>
                    <div className="absolute inset-0 opacity-20 pointer-events-none" style={{background:'radial-gradient(circle at 70% 30%, rgba(255,255,255,0.45), transparent 70%)'}} />
                  </div>
                  {/* Form side */}
                  <div className="relative flex flex-col h-full min-h-0 p-8 bg-white order-2">
                    <button onClick={onClose} aria-label="Đóng" className="absolute top-4 right-4 text-neutral-500 hover:text-neutral-700 p-1.5 rounded-full hover:bg-neutral-100">
                      <FiX className="w-5 h-5" />
                    </button>
                    <h1 className="text-2xl leading-snug font-bold text-forest-700 mb-2">Tạo Tài Khoản</h1>
                    <p className="text-xs leading-normal uppercase tracking-widest font-medium text-neutral-500 mb-5">Bước {step} / 4</p>
                    <div className="flex-1 overflow-y-auto pr-3 pt-2">
                      {step === 1 && <RegisterStep1 form={form} errors={errors} update={update} showPw={showPw} setShowPw={setShowPw} showPw2={showPw2} setShowPw2={setShowPw2} />}
                      {step === 2 && <RegisterStep2 form={form} errors={errors} update={update} />}
                      {step === 3 && <RegisterStep3 form={form} errors={errors} update={update} addressData={addressData} />}
                      {step === 4 && <RegisterStep4 form={form} errors={errors} update={update} resendCountdown={resendCountdown} resendOTP={resendOTP} />}
                    </div>
                    <div className="mt-6 space-y-3">
                      <button onClick={submit} disabled={loading} className="relative w-full inline-flex justify-center items-center gap-2 rounded-xl bg-forest-600 disabled:opacity-60 text-white px-5 py-2.5 text-sm font-semibold shadow-sm hover:bg-forest-500 focus:outline-none focus-visible:ring-2 focus-visible:ring-forest-400 overflow-hidden group">
                        <span className="relative z-10 flex items-center gap-2">{loading ? 'Đang xử lý...' : (step < 4 ? 'Tiếp Tục' : 'Hoàn Tất')} {!loading && <FiArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />}</span>
                        <span className="absolute inset-0 -translate-x-full group-hover:translate-x-0 transition-transform duration-700 bg-gradient-to-r from-forest-400/0 via-forest-300/25 to-golden-300/10" />
                      </button>
                      {step > 1 && step <= 4 && (
                        <button onClick={goBack} className="inline-flex justify-center items-center gap-2 rounded-xl border border-neutral-300 px-5 py-2 text-sm text-neutral-600 hover:bg-neutral-50 transition"><FiArrowLeft className="w-4 h-4" /> Quay Lại</button>
                      )}
                      <div className="text-xs text-neutral-500 text-center">Đã có tài khoản? <button onClick={()=>switchMode('login')} className="text-forest-600 font-medium hover:underline">Đăng nhập</button></div>
                    </div>
                  </div>
                </div>
              </motion.div>
            </div>
            {/* Mobile fallback (single column) */}
            <div className="md:hidden relative flex flex-col h-full p-7 bg-white">
              <button onClick={onClose} aria-label="Đóng" className="absolute top-4 right-4 text-neutral-500 hover:text-neutral-700 p-2 rounded-full hover:bg-neutral-100"><FiX className="w-5 h-5" /></button>
              <h1 className="text-2xl font-bold text-forest-700 mb-3">{mode === 'login' ? 'Đăng Nhập' : 'Tạo Tài Khoản'}</h1>
              {mode === 'register' && <p className="text-xs uppercase tracking-widest font-medium text-neutral-500 mb-5">Bước {step} / 4</p>}
              <div className="flex-1 overflow-y-auto space-y-6 pr-2 pt-2">
                {mode === 'login' && <LoginStep form={form} errors={errors} update={update} showPw={showPw} setShowPw={setShowPw} />}
                {mode === 'register' && step === 1 && <RegisterStep1 form={form} errors={errors} update={update} showPw={showPw} setShowPw={setShowPw} showPw2={showPw2} setShowPw2={setShowPw2} />}
                {mode === 'register' && step === 2 && <RegisterStep2 form={form} errors={errors} update={update} />}
                {mode === 'register' && step === 3 && <RegisterStep3 form={form} errors={errors} update={update} addressData={addressData} />}
                {mode === 'register' && step === 4 && <RegisterStep4 form={form} errors={errors} update={update} resendCountdown={resendCountdown} resendOTP={resendOTP} />}
              </div>
              <div className="mt-6 space-y-3">
                <button onClick={submit} disabled={loading} className="relative w-full inline-flex justify-center items-center gap-2 rounded-xl bg-forest-600 disabled:opacity-60 text-white px-5 py-3 font-semibold shadow-sm hover:bg-forest-500 focus:outline-none focus-visible:ring-2 focus-visible:ring-forest-400 overflow-hidden group">
                  <span className="relative z-10 flex items-center gap-2">{loading ? 'Đang xử lý...' : (mode === 'login' ? 'Đăng Nhập' : (step < 4 ? 'Tiếp Tục' : 'Hoàn Tất'))} {!loading && <FiArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />}</span>
                  <span className="absolute inset-0 -translate-x-full group-hover:translate-x-0 transition-transform duration-700 bg-gradient-to-r from-forest-400/0 via-forest-300/25 to-golden-300/10" />
                </button>
                {mode === 'login' && (
                  <div className="text-xs text-neutral-500 text-center">
                    <button onClick={handleForgotPassword} className="text-forest-600 font-medium hover:underline">Quên mật khẩu?</button>
                  </div>
                )}
                {mode === 'register' && step > 1 && step <= 4 && (
                  <button onClick={goBack} className="inline-flex justify-center items-center gap-2 rounded-xl border border-neutral-300 px-5 py-3 text-neutral-600 hover:bg-neutral-50 transition"><FiArrowLeft className="w-4 h-4" /> Quay Lại</button>
                )}
                <div className="text-xs text-neutral-500 text-center">{mode === 'login' ? (<button onClick={()=>switchMode('register')} className="text-forest-600 font-medium hover:underline">Chưa có tài khoản? Đăng ký</button>) : (<button onClick={()=>switchMode('login')} className="text-forest-600 font-medium hover:underline">Đã có tài khoản? Đăng nhập</button>)}</div>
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
  initialMode: PropTypes.oneOf(["login", "register"]),
};
