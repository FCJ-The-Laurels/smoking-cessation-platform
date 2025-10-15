import React, { useEffect, useRef, useState, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FiX, FiMail, FiLock, FiEye, FiEyeOff, FiArrowRight, FiArrowLeft, FiUser, FiCalendar, FiPhone } from 'react-icons/fi';
import { z } from 'zod';
import PropTypes from 'prop-types';

// ============================================================
// VALIDATION SCHEMAS
// ============================================================

const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const loginSchema = z.object({
  email: z.string().trim().regex(emailRegex, { message: 'Email không hợp lệ' }),
  password: z.string().min(6, 'Mật khẩu ≥ 6 ký tự')
});

const registerStep1Schema = z.object({
  email: z.string().trim().regex(emailRegex, { message: 'Email không hợp lệ' }),
  password: z.string().min(6, '≥ 6 ký tự'),
  confirmPassword: z.string().min(6, '≥ 6 ký tự')
}).refine(d => d.password === d.confirmPassword, { 
  message: 'Không khớp', 
  path: ['confirmPassword'] 
});

const registerStep2Schema = z.object({
  fullName: z.string().trim().min(2, 'Tên quá ngắn'),
  phone: z.string().optional(),
  dateOfBirth: z.string().optional(),
  gender: z.string().optional()
});

const registerStep3Schema = z.object({ 
  otp: z.string().length(6, 'OTP 6 số') 
});

// ============================================================
// STEP COMPONENTS
// ============================================================

const LoginStep = ({ form, errors, update, showPw, setShowPw }) => (
  <div className="space-y-5">
    <div>
      <label 
        htmlFor="login-email" 
        className="text-sm font-medium text-neutral-700 flex items-center gap-2 mb-1"
      >
        <FiMail /> Email
      </label>
      <div className="relative">
        <input 
          id="login-email" 
          value={form.email} 
          onChange={e => update('email', e.target.value)} 
          type="email" 
          className="w-full rounded-xl border border-neutral-300 px-4 py-3 focus:ring-2 focus:ring-forest-300 focus:border-forest-400 transition" 
          placeholder="ban@example.com" 
          autoComplete="email" 
        />
        {errors.email && (
          <p className="mt-1 text-xs text-rose-600">{errors.email}</p>
        )}
      </div>
    </div>
    
    <div>
      <label 
        htmlFor="login-password" 
        className="text-sm font-medium text-neutral-700 flex items-center gap-2 mb-1"
      >
        <FiLock /> Mật khẩu
      </label>
      <div className="relative">
        <input 
          id="login-password" 
          value={form.password} 
          onChange={e => update('password', e.target.value)} 
          type={showPw ? 'text' : 'password'} 
          className="w-full rounded-xl border border-neutral-300 px-4 py-3 focus:ring-2 focus:ring-forest-300 focus:border-forest-400 transition pr-11" 
          placeholder="••••••••" 
          autoComplete="current-password" 
        />
        <button 
          type="button" 
          onClick={() => setShowPw(s => !s)} 
          className="absolute top-1/2 -translate-y-1/2 right-3 text-neutral-500 hover:text-neutral-700 transition-colors"
          aria-label={showPw ? 'Ẩn mật khẩu' : 'Hiện mật khẩu'}
        >
          {showPw ? <FiEyeOff /> : <FiEye />}
        </button>
        {errors.password && (
          <p className="mt-1 text-xs text-rose-600">{errors.password}</p>
        )}
      </div>
    </div>
  </div>
);

const RegisterStep1 = ({ form, errors, update, showPw, setShowPw, showPw2, setShowPw2 }) => (
  <div className="space-y-5">
    <div>
      <label 
        htmlFor="reg-email" 
        className="text-sm font-medium text-neutral-700 flex items-center gap-2 mb-1"
      >
        <FiMail /> Email
      </label>
      <input 
        id="reg-email" 
        value={form.email} 
        onChange={e => update('email', e.target.value)} 
        type="email" 
        className="w-full rounded-xl border border-neutral-300 px-4 py-3 focus:ring-2 focus:ring-mint-300 focus:border-mint-400 transition" 
        placeholder="ban@example.com" 
      />
      {errors.email && (
        <p className="mt-1 text-xs text-rose-600">{errors.email}</p>
      )}
    </div>
    
    <div className="grid sm:grid-cols-2 gap-5">
      <div>
        <label 
          htmlFor="reg-password" 
          className="text-sm font-medium text-neutral-700 flex items-center gap-2 mb-1"
        >
          <FiLock /> Mật khẩu
        </label>
        <div className="relative">
          <input 
            id="reg-password" 
            value={form.password} 
            onChange={e => update('password', e.target.value)} 
            type={showPw ? 'text' : 'password'} 
            className="w-full rounded-xl border border-neutral-300 px-4 py-3 focus:ring-2 focus:ring-mint-300 focus:border-mint-400 transition pr-10" 
            placeholder="••••••" 
          />
          <button 
            type="button" 
            onClick={() => setShowPw(s => !s)} 
            className="absolute top-1/2 -translate-y-1/2 right-3 text-neutral-500 hover:text-neutral-700"
            aria-label={showPw ? 'Ẩn mật khẩu' : 'Hiện mật khẩu'}
          >
            {showPw ? <FiEyeOff /> : <FiEye />}
          </button>
        </div>
        {errors.password && (
          <p className="mt-1 text-xs text-rose-600">{errors.password}</p>
        )}
      </div>
      
      <div>
        <label 
          htmlFor="reg-confirm" 
          className="text-sm font-medium text-neutral-700 flex items-center gap-2 mb-1"
        >
          <FiLock /> Xác nhận
        </label>
        <div className="relative">
          <input 
            id="reg-confirm" 
            value={form.confirmPassword} 
            onChange={e => update('confirmPassword', e.target.value)} 
            type={showPw2 ? 'text' : 'password'} 
            className="w-full rounded-xl border border-neutral-300 px-4 py-3 focus:ring-2 focus:ring-mint-300 focus:border-mint-400 transition pr-10" 
            placeholder="••••••" 
          />
          <button 
            type="button" 
            onClick={() => setShowPw2(s => !s)} 
            className="absolute top-1/2 -translate-y-1/2 right-3 text-neutral-500 hover:text-neutral-700"
            aria-label={showPw2 ? 'Ẩn mật khẩu' : 'Hiện mật khẩu'}
          >
            {showPw2 ? <FiEyeOff /> : <FiEye />}
          </button>
        </div>
        {errors.confirmPassword && (
          <p className="mt-1 text-xs text-rose-600">{errors.confirmPassword}</p>
        )}
      </div>
    </div>
  </div>
);

const RegisterStep2 = ({ form, errors, update }) => (
  <div className="space-y-5">
    <div>
      <label 
        htmlFor="reg-fullname" 
        className="text-sm font-medium text-neutral-700 flex items-center gap-2 mb-1"
      >
        <FiUser /> Họ tên
      </label>
      <input 
        id="reg-fullname" 
        value={form.fullName} 
        onChange={e => update('fullName', e.target.value)} 
        type="text" 
        className="w-full rounded-xl border border-neutral-300 px-4 py-3 focus:ring-2 focus:ring-mint-300 focus:border-mint-400 transition" 
        placeholder="Nguyễn Văn A" 
      />
      {errors.fullName && (
        <p className="mt-1 text-xs text-rose-600">{errors.fullName}</p>
      )}
    </div>
    
    <div className="grid sm:grid-cols-2 gap-5">
      <div>
        <label 
          htmlFor="reg-phone" 
          className="text-sm font-medium text-neutral-700 flex items-center gap-2 mb-1"
        >
          <FiPhone /> SĐT (tuỳ chọn)
        </label>
        <input 
          id="reg-phone" 
          value={form.phone} 
          onChange={e => update('phone', e.target.value)} 
          type="tel" 
          className="w-full rounded-xl border border-neutral-300 px-4 py-3 focus:ring-2 focus:ring-mint-300 focus:border-mint-400 transition" 
          placeholder="090..." 
        />
      </div>
      
      <div>
        <label 
          htmlFor="reg-dob" 
          className="text-sm font-medium text-neutral-700 flex items-center gap-2 mb-1"
        >
          <FiCalendar /> Ngày sinh
        </label>
        <input 
          id="reg-dob" 
          value={form.dateOfBirth} 
          onChange={e => update('dateOfBirth', e.target.value)} 
          type="date" 
          className="w-full rounded-xl border border-neutral-300 px-4 py-3 focus:ring-2 focus:ring-mint-300 focus:border-mint-400 transition" 
        />
      </div>
    </div>
    
    <div>
      <label 
        htmlFor="reg-gender" 
        className="text-sm font-medium text-neutral-700 mb-2 block"
      >
        Giới tính (tuỳ chọn)
      </label>
      <select 
        id="reg-gender" 
        value={form.gender} 
        onChange={e => update('gender', e.target.value)} 
        className="w-full rounded-xl border border-neutral-300 px-4 py-3 focus:ring-2 focus:ring-mint-300 focus:border-mint-400 transition bg-white"
      >
        <option value="">-- Chọn --</option>
        <option value="male">Nam</option>
        <option value="female">Nữ</option>
        <option value="other">Khác</option>
      </select>
    </div>
  </div>
);

const RegisterStep3 = ({ form, errors, update, resendCountdown, resendOTP }) => (
  <div className="space-y-5">
    <p className="text-sm text-neutral-600">
      Nhập mã OTP 6 số đã gửi đến <span className="font-medium">{form.email}</span>.
    </p>
    
    <div>
      <label 
        htmlFor="reg-otp" 
        className="text-sm font-medium text-neutral-700 mb-1 block"
      >
        Mã OTP
      </label>
      <input 
        id="reg-otp" 
        value={form.otp} 
        onChange={e => update('otp', e.target.value.replace(/\D/g, ''))} 
        maxLength={6} 
        className="tracking-widest text-center text-lg w-full rounded-xl border border-neutral-300 px-4 py-3 focus:ring-2 focus:ring-mint-300 focus:border-mint-400 transition" 
        placeholder="••••••" 
        autoComplete="one-time-code"
      />
      {errors.otp && (
        <p className="mt-2 text-xs text-rose-600 text-center">{errors.otp}</p>
      )}
      
      <div className="mt-3 text-xs text-neutral-500 flex items-center justify-center gap-2">
        {resendCountdown > 0 ? (
          <span>Gửi lại OTP sau {resendCountdown}s</span>
        ) : (
          <button 
            type="button" 
            onClick={resendOTP} 
            className="text-forest-600 hover:underline font-medium transition-all"
          >
            Gửi lại mã
          </button>
        )}
      </div>
    </div>
  </div>
);

// PropTypes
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
  resendCountdown: PropTypes.number.isRequired,
  resendOTP: PropTypes.func.isRequired,
};

// ============================================================
// MAIN COMPONENT
// ============================================================

const AuthModal = ({ open, onClose, initialMode = 'login' }) => {
  // State
  const [mode, setMode] = useState(initialMode);
  const [step, setStep] = useState(1);
  const [showPw, setShowPw] = useState(false);
  const [showPw2, setShowPw2] = useState(false);
  const [form, setForm] = useState({
    email: '',
    password: '',
    confirmPassword: '',
    fullName: '',
    phone: '',
    dateOfBirth: '',
    gender: '',
    otp: ''
  });
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);
  const [resendCountdown, setResendCountdown] = useState(0);
  
  // Refs
  const dialogRef = useRef(null);
  const announceRef = useRef(null);

  // Reset form when modal opens
  useEffect(() => {
    if (open) {
      setMode(initialMode);
      setStep(1);
      setForm({
        email: '',
        password: '',
        confirmPassword: '',
        fullName: '',
        phone: '',
        dateOfBirth: '',
        gender: '',
        otp: ''
      });
      setErrors({});
      setShowPw(false);
      setShowPw2(false);
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [open, initialMode]);

  // Keyboard navigation
  useEffect(() => {
    const handleKey = (e) => {
      if (!open) return;
      
      if (e.key === 'Escape') {
        onClose();
      }
      
      if (e.key === 'Tab') {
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
    
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [open, onClose]);

  // Auto-focus first input
  useEffect(() => {
    if (open) {
      setTimeout(() => {
        const target = dialogRef.current?.querySelector('input');
        target?.focus();
      }, 100);
    }
  }, [open, mode, step]);

  // OTP countdown
  useEffect(() => {
    if (mode === 'register' && step === 3 && resendCountdown > 0) {
      const timer = setTimeout(() => setResendCountdown(c => c - 1), 1000);
      return () => clearTimeout(timer);
    }
  }, [resendCountdown, mode, step]);

  // Screen reader announcement
  useEffect(() => {
    if (mode === 'register' && announceRef.current) {
      announceRef.current.textContent = `Bước ${step} / 3`;
    }
  }, [step, mode]);

  // Form update
  const update = (field, value) => {
    setForm(f => ({ ...f, [field]: value }));
  };

  // Validation
  const validateStep = useCallback(() => {
    try {
      if (mode === 'login') {
        loginSchema.parse({ 
          email: form.email, 
          password: form.password 
        });
      } else if (step === 1) {
        registerStep1Schema.parse({ 
          email: form.email, 
          password: form.password, 
          confirmPassword: form.confirmPassword 
        });
      } else if (step === 2) {
        registerStep2Schema.parse({ 
          fullName: form.fullName, 
          phone: form.phone, 
          dateOfBirth: form.dateOfBirth, 
          gender: form.gender 
        });
      } else if (step === 3) {
        registerStep3Schema.parse({ otp: form.otp });
      }
      
      setErrors({});
      return true;
    } catch (err) {
      if (err.issues) {
        const errorMap = {};
        err.issues.forEach(issue => {
          errorMap[issue.path[0]] = issue.message;
        });
        setErrors(errorMap);
      }
      return false;
    }
  }, [mode, step, form]);

  // Submit handler
  const submit = async () => {
    if (!validateStep()) return;
    
    setLoading(true);
    
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 800));
    
    if (mode === 'login') {
      console.log('Login:', { email: form.email, password: form.password });
      // TODO: Call login API
      onClose();
    } else if (step < 3) {
      const nextStep = step + 1;
      setStep(nextStep);
      if (nextStep === 3) {
        setResendCountdown(60);
        // TODO: Send OTP to email
      }
    } else {
      console.log('Register complete:', form);
      // TODO: Verify OTP and create account
      onClose();
    }
    
    setLoading(false);
  };

  // Resend OTP
  const resendOTP = () => {
    if (resendCountdown > 0) return;
    setResendCountdown(60);
    // TODO: Call resend OTP API
    console.log('Resend OTP to:', form.email);
  };

  // Go back in register flow
  const goBack = () => {
    if (mode === 'register' && step > 1) {
      setStep(step - 1);
      setErrors({});
    }
  };

  // Switch between login/register
  const switchMode = (newMode) => {
    setMode(newMode);
    setStep(1);
    setErrors({});
  };

  if (!open) return null;

  const heading = mode === 'login' ? 'Đăng Nhập' : 'Tạo Tài Khoản';

  // Animation variants
  const modeSlideVariants = {
    enter: (currentMode) => ({
      x: currentMode === 'login' ? -100 : 100,
      opacity: 0,
      scale: 0.95
    }),
    center: {
      x: 0,
      opacity: 1,
      scale: 1
    },
    exit: (currentMode) => ({
      x: currentMode === 'login' ? 100 : -100,
      opacity: 0,
      scale: 0.95
    })
  };

  const stepSlideVariants = {
    enter: { y: 20, opacity: 0 },
    center: { y: 0, opacity: 1 },
    exit: { y: -20, opacity: 0 }
  };

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          className="fixed inset-0 z-[100] flex items-center justify-center bg-neutral-900/55 backdrop-blur-sm p-4"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
        >
          <span ref={announceRef} className="sr-only" aria-live="polite" />
          
          <motion.dialog
            open
            ref={dialogRef}
            aria-labelledby="auth-modal-title"
            className="relative w-[90vw] sm:w-[70vw] md:w-[55vw] lg:w-[40vw] max-w-none min-w-[340px] bg-white rounded-3xl shadow-2xl overflow-hidden grid md:grid-cols-[46%_54%] p-0 border-0 aspect-[4/3]"
            onClick={e => e.stopPropagation()}
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.9, opacity: 0 }}
            transition={{ type: 'spring', stiffness: 300, damping: 25 }}
          >
            {/* Visual Panel */}
            <div className="relative hidden md:flex flex-col justify-between p-10 bg-gradient-to-br from-forest-600 via-forest-500 to-teal-500 text-white overflow-hidden">
              <div>
                <h2 className="text-3xl font-bold mb-4">Chữa Lành & Tự Do</h2>
                <p className="text-white/85 leading-relaxed text-sm">
                  Cộng đồng hỗ trợ, lộ trình khoa học và AI coach đồng hành cùng bạn trong hành trình bỏ thuốc.
                </p>
              </div>
              
              <div className="space-y-3 text-sm mt-8">
                <div className="flex items-center gap-2">
                  <span className="w-2 h-2 bg-golden-300 rounded-full" />{' '}
                  Hỗ trợ 24/7
                </div>
                <div className="flex items-center gap-2">
                  <span className="w-2 h-2 bg-mint-300 rounded-full" />
                  Bảo mật & riêng tư
                </div>
                <div className="flex items-center gap-2">
                  <span className="w-2 h-2 bg-rose-300 rounded-full" />{' '}
                  Tiến trình rõ ràng
                </div>
              </div>
              
              <div
                className="absolute inset-0 opacity-20 pointer-events-none"
                style={{
                  background: 'radial-gradient(circle at 30% 20%, rgba(255,255,255,0.4), transparent 70%)'
                }}
              />
            </div>

            {/* Form Panel */}
            <div className="relative p-8 md:p-10 bg-white flex flex-col overflow-hidden">
              <button
                onClick={onClose}
                className="absolute top-4 right-4 text-neutral-500 hover:text-neutral-700 p-2 rounded-full hover:bg-neutral-100 transition-colors z-10"
                aria-label="Đóng modal"
              >
                <FiX className="w-5 h-5" />
              </button>

              {/* Title */}
              <div
                className="mb-6 relative mx-auto w-full max-w-sm overflow-hidden"
                style={{ height: '60px' }}
              >
                <AnimatePresence mode="wait" custom={mode}>
                  <motion.div
                    key={mode}
                    custom={mode}
                    variants={modeSlideVariants}
                    initial="enter"
                    animate="center"
                    exit="exit"
                    transition={{
                      type: 'spring',
                      stiffness: 300,
                      damping: 30,
                      mass: 0.8
                    }}
                    className="absolute inset-0 space-y-1"
                  >
                    <h1
                      id="auth-modal-title"
                      className="text-2xl font-bold text-forest-700 tracking-tight"
                    >
                      {heading}
                    </h1>
                    {mode === 'register' && (
                      <p className="text-xs uppercase tracking-widest font-medium text-neutral-500 mt-1">
                        Bước {step} / 3
                      </p>
                    )}
                  </motion.div>
                </AnimatePresence>
              </div>

              {/* Content */}
              <div className="flex-1 relative mx-auto w-full max-w-sm">
                <AnimatePresence mode="wait" custom={mode}>
                  <motion.div
                    key={mode + '_content_' + step}
                    custom={mode}
                    variants={
                      mode === 'login' || step === 1
                        ? modeSlideVariants
                        : stepSlideVariants
                    }
                    initial="enter"
                    animate="center"
                    exit="exit"
                    transition={{
                      type: 'spring',
                      stiffness: 300,
                      damping: 30,
                      mass: 0.8
                    }}
                    className="absolute inset-0 overflow-y-auto pr-2"
                    style={{ 
                      scrollbarWidth: 'thin',
                      scrollbarColor: '#cbd5e0 transparent'
                    }}
                  >
                    <div className="space-y-5 pb-4">
                      {mode === 'login' && (
                        <LoginStep
                          form={form}
                          errors={errors}
                          update={update}
                          showPw={showPw}
                          setShowPw={setShowPw}
                        />
                      )}
                      {mode === 'register' && step === 1 && (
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
                      {mode === 'register' && step === 2 && (
                        <RegisterStep2
                          form={form}
                          errors={errors}
                          update={update}
                        />
                      )}
                      {mode === 'register' && step === 3 && (
                        <RegisterStep3
                          form={form}
                          errors={errors}
                          update={update}
                          resendCountdown={resendCountdown}
                          resendOTP={resendOTP}
                        />
                      )}
                    </div>
                  </motion.div>
                </AnimatePresence>
              </div>

              {/* Actions */}
              <div className="mt-6 flex flex-col gap-3">
                <button
                  onClick={submit}
                  disabled={loading}
                  className="relative inline-flex justify-center items-center gap-2 rounded-xl bg-forest-600 disabled:opacity-60 disabled:cursor-not-allowed text-white px-5 py-3 font-semibold shadow-sm hover:bg-forest-500 focus:outline-none focus-visible:ring-2 focus-visible:ring-forest-400 focus-visible:ring-offset-2 overflow-hidden group transition-all"
                >
                  <span className="relative z-10 flex items-center gap-2">
                    {loading ? (
                      <>
                        <svg className="animate-spin h-4 w-4" viewBox="0 0 24 24">
                          <circle
                            className="opacity-25"
                            cx="12"
                            cy="12"
                            r="10"
                            stroke="currentColor"
                            strokeWidth="4"
                            fill="none"
                          />
                          <path
                            className="opacity-75"
                            fill="currentColor"
                            d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                          />
                        </svg>
                        Đang xử lý...
                      </>
                    ) : (
                      <>
                        {mode === 'login' 
                          ? 'Đăng Nhập' 
                          : step < 3 
                            ? 'Tiếp Tục' 
                            : 'Hoàn Tất'
                        }
                        <FiArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                      </>
                    )}
                  </span>
                  <span className="absolute inset-0 -translate-x-full group-hover:translate-x-0 transition-transform duration-700 bg-gradient-to-r from-forest-400/0 via-forest-300/25 to-golden-300/10" />
                </button>

                {mode === 'register' && step > 1 && step <= 3 && (
                  <motion.button
                    initial={{ opacity: 0, y: -10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    onClick={goBack}
                    className="inline-flex justify-center items-center gap-2 rounded-xl border border-neutral-300 px-5 py-3 text-neutral-600 hover:bg-neutral-50 focus:outline-none focus-visible:ring-2 focus-visible:ring-neutral-400 transition-all"
                  >
                    <FiArrowLeft className="w-4 h-4" /> Quay Lại
                  </motion.button>
                )}

                <div className="text-xs text-neutral-500 text-center mt-1">
                  {mode === 'login' ? (
                    <button
                      onClick={() => switchMode('register')}
                      className="text-forest-600 font-medium hover:underline transition-all"
                    >
                      Chưa có tài khoản? Đăng ký
                    </button>
                  ) : (
                    <button
                      onClick={() => switchMode('login')}
                      className="text-forest-600 font-medium hover:underline transition-all"
                    >
                      Đã có tài khoản? Đăng nhập
                    </button>
                  )}
                </div>
              </div>
            </div>
          </motion.dialog>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

AuthModal.propTypes = {
  open: PropTypes.bool.isRequired,
  onClose: PropTypes.func.isRequired,
  initialMode: PropTypes.oneOf(['login', 'register'])
};

export default AuthModal;