import React, { useEffect, useRef, useState, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useToast } from "../ui/index.jsx";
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
} from "react-icons/fi";
import { z } from "zod";
import PropTypes from "prop-types";

// Lightweight auth modal aligned with healing palette
// NOTE: This is a scaffold – integrate real auth logic later.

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
const registerStep3Schema = z.object({ otp: z.string().length(6, "OTP 6 số") });

// Step subcomponents (pure presentational)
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
          onChange={(e) => update("email", e.target.value)}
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
          onChange={(e) => update("password", e.target.value)}
          type={showPw ? "text" : "password"}
          className="w-full rounded-xl border border-neutral-300 px-4 py-3 focus:ring-2 focus:ring-forest-300 focus:border-forest-400 transition pr-11"
          placeholder="••••••••"
          autoComplete="current-password"
        />
        <button
          type="button"
          onClick={() => setShowPw((s) => !s)}
          className="absolute top-1/2 -translate-y-1/2 right-3 text-neutral-500 hover:text-neutral-700"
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
        onChange={(e) => update("email", e.target.value)}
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
            onChange={(e) => update("password", e.target.value)}
            type={showPw ? "text" : "password"}
            className="w-full rounded-xl border border-neutral-300 px-4 py-3 focus:ring-2 focus:ring-mint-300 focus:border-mint-400 transition pr-10"
            placeholder="••••••"
          />
          <button
            type="button"
            onClick={() => setShowPw((s) => !s)}
            className="absolute top-1/2 -translate-y-1/2 right-3 text-neutral-500 hover:text-neutral-700"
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
            onChange={(e) => update("confirmPassword", e.target.value)}
            type={showPw2 ? "text" : "password"}
            className="w-full rounded-xl border border-neutral-300 px-4 py-3 focus:ring-2 focus:ring-mint-300 focus:border-mint-400 transition pr-10"
            placeholder="••••••"
          />
          <button
            type="button"
            onClick={() => setShowPw2((s) => !s)}
            className="absolute top-1/2 -translate-y-1/2 right-3 text-neutral-500 hover:text-neutral-700"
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
        onChange={(e) => update("fullName", e.target.value)}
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
          onChange={(e) => update("phone", e.target.value)}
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
          onChange={(e) => update("dateOfBirth", e.target.value)}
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
        onChange={(e) => update("gender", e.target.value)}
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

const RegisterStep3 = ({
  form,
  errors,
  update,
  resendCountdown,
  resendOTP,
}) => (
  <div className="space-y-5">
    <p className="text-sm text-neutral-600">
      Nhập mã OTP 6 số đã gửi đến{" "}
      <span className="font-medium">{form.email}</span>.
    </p>
    <div>
      <label
        htmlFor="reg-otp"
        className="text-sm font-medium text-neutral-700 mb-1"
      >
        Mã OTP
      </label>
      <input
        id="reg-otp"
        value={form.otp}
        onChange={(e) => update("otp", e.target.value.replace(/\D/g, ""))}
        maxLength={6}
        className="tracking-widest text-center text-lg w-full rounded-xl border border-neutral-300 px-4 py-3 focus:ring-2 focus:ring-mint-300 focus:border-mint-400"
        placeholder="••••••"
      />
      {errors.otp && (
        <p className="mt-2 text-xs text-rose-600 text-center">{errors.otp}</p>
      )}
      <div className="mt-3 text-xs text-neutral-500 flex items-center gap-2">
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
  resendCountdown: PropTypes.number.isRequired,
  resendOTP: PropTypes.func.isRequired,
};

const AuthModal = ({ open, onClose, initialMode = "login" }) => {
  const [mode, setMode] = useState(initialMode); // 'login' | 'register'
  const [step, setStep] = useState(1); // register steps 1..3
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
    otp: "",
  });
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);
  const [resendCountdown, setResendCountdown] = useState(0);
  const dialogRef = useRef(null);
  const announceRef = useRef(null);
  const firstTrapRef = useRef(null);
  const lastTrapRef = useRef(null);
  const { push: pushToast } = useToast?.() || { push: () => {} };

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
        otp: "",
      });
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
    };
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [open, onClose]);

  // Manual focus trap using sentinel elements
  const onFirstTrapFocus = () => {
    const focusable = dialogRef.current?.querySelectorAll(
      'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])'
    );
    focusable?.[focusable.length - 1]?.focus();
  };
  const onLastTrapFocus = () => {
    const focusable = dialogRef.current?.querySelectorAll(
      'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])'
    );
    focusable?.[0]?.focus();
  };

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
      else if (step === 3) registerStep3Schema.parse({ otp: form.otp });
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
    await new Promise((r) => setTimeout(r, 600)); // simulate async
    if (mode === "login") {
      console.log("Login", form);
      pushToast?.("Đăng nhập thành công", "success");
      onClose();
    } else if (step < 3) {
      const next = step + 1;
      setStep(next);
      if (next === 3) setResendCountdown(60);
      pushToast?.("Tiếp tục bước " + next, "info");
    } else {
      console.log("Register finish", form);
      pushToast?.("Tạo tài khoản thành công", "success");
      onClose();
    }
    setLoading(false);
  };

  const resendOTP = () => {
    if (resendCountdown > 0) return;
    setResendCountdown(60);
  };

  useEffect(() => {
    if (mode === "register" && step === 3 && resendCountdown > 0) {
      const t = setTimeout(() => setResendCountdown((c) => c - 1), 1000);
      return () => clearTimeout(t);
    }
  }, [resendCountdown, mode, step]);

  useEffect(() => {
    if (mode === "register" && announceRef.current) {
      announceRef.current.textContent = `Bước ${step} / 3`;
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

  const heading = mode === "login" ? "Đăng Nhập" : "Tạo Tài Khoản";

  // IMPROVED: Horizontal slide animation for login ↔ register
  const modeSlideVariants = {
    // Login enters from left, register from right
    enter: (currentMode) => ({
      x: currentMode === "login" ? -100 : 100,
      opacity: 0,
      scale: 0.95,
    }),
    center: {
      x: 0,
      opacity: 1,
      scale: 1,
    },
    exit: (currentMode) => ({
      x: currentMode === "login" ? 100 : -100,
      opacity: 0,
      scale: 0.95,
    }),
  };

  // Vertical slide for register steps (keep existing behavior)
  const stepSlideVariants = {
    enter: {
      y: 20,
      opacity: 0,
    },
    center: {
      y: 0,
      opacity: 1,
    },
    exit: {
      y: -20,
      opacity: 0,
    },
  };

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
            className="relative w-[94vw] sm:w-[85vw] md:w-[70vw] lg:w-[860px] max-w-none min-w-[320px] bg-white rounded-3xl shadow-2xl overflow-hidden flex flex-col md:grid md:grid-cols-[46%_54%] p-0 border-0 md:aspect-[4/3]"
          >
            {/* Focus trap sentinels */}
            <button className="sr-only" ref={firstTrapRef} onFocus={onFirstTrapFocus} />
            {/* Visual Panel */}
            <div className="relative hidden md:flex flex-col justify-between p-10 bg-gradient-to-br from-forest-600 via-forest-500 to-teal-500 text-white overflow-hidden">
              <div>
                <h2 className="text-3xl font-bold mb-4">Chữa Lành & Tự Do</h2>
                <p className="text-white/85 leading-relaxed text-sm"><span>Cộng đồng hỗ trợ, lộ trình khoa học và AI coach đồng hành cùng bạn trong hành trình bỏ thuốc.</span></p>
              </div>
              <div className="space-y-3 text-sm mt-8">
                <div className="flex items-center gap-2"><span className="w-2 h-2 bg-golden-300 rounded-full" /><span>Hỗ trợ 24/7</span></div>
                <div className="flex items-center gap-2"><span className="w-2 h-2 bg-mint-300 rounded-full" /><span>Bảo mật & riêng tư</span></div>
                <div className="flex items-center gap-2"><span className="w-2 h-2 bg-rose-300 rounded-full" /><span>Tiến trình rõ ràng</span></div>
              </div>
              <div
                className="absolute inset-0 opacity-20 pointer-events-none"
                style={{
                  background:
                    "radial-gradient(circle at 30% 20%, rgba(255,255,255,0.4), transparent 70%)",
                }}
              />
            </div>

            {/* Form Panel */}
            <div className="relative p-6 sm:p-8 md:p-10 bg-white flex flex-col overflow-hidden flex-1">
              <button
                onClick={onClose}
                className="absolute top-4 right-4 text-neutral-500 hover:text-neutral-700 p-2 rounded-full hover:bg-neutral-100 transition-colors z-10"
                aria-label="Đóng modal"
              >
                <FiX className="w-5 h-5" />
              </button>

              {/* Title section with mode-based animation */}
              <div
                className="mb-6 relative mx-auto w-full max-w-sm overflow-hidden"
                style={{ height: "60px" }}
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
                      type: "spring",
                      stiffness: 300,
                      damping: 30,
                      mass: 0.8,
                    }}
                    className="absolute inset-0 space-y-1"
                  >
                    <h1
                      id="auth-modal-title"
                      className="text-2xl font-bold text-forest-700 tracking-tight"
                    >
                      {heading}
                    </h1>
                    {mode === "register" && (
                      <p className="text-xs uppercase tracking-widest font-medium text-neutral-500 mt-1">
                        Bước {step} / 3
                      </p>
                    )}
                  </motion.div>
                </AnimatePresence>
              </div>

              {/* Content section with step-based animation */}
              <div className="flex-1 relative mx-auto w-full max-w-sm">
                <AnimatePresence mode="wait" custom={mode}>
                  <motion.div
                    key={mode + "_content_" + step}
                    custom={mode}
                    variants={
                      mode === "login" || step === 1
                        ? modeSlideVariants
                        : stepSlideVariants
                    }
                    initial="enter"
                    animate="center"
                    exit="exit"
                    transition={{
                      type: "spring",
                      stiffness: 300,
                      damping: 30,
                      mass: 0.8,
                    }}
                    className="absolute inset-0 overflow-y-auto pr-2"
                  >
                    <div className="space-y-5 pb-4">
                      {mode === "login" && (
                        <LoginStep
                          form={form}
                          errors={errors}
                          update={update}
                          showPw={showPw}
                          setShowPw={setShowPw}
                        />
                      )}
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
                        <RegisterStep2
                          form={form}
                          errors={errors}
                          update={update}
                        />
                      )}
                      {mode === "register" && step === 3 && (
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
                  className="relative inline-flex justify-center items-center gap-2 rounded-xl bg-forest-600 disabled:opacity-60 text-white px-5 py-3 font-semibold shadow-sm hover:bg-forest-500 focus:outline-none focus-visible:ring-2 focus-visible:ring-forest-400 overflow-hidden group transition-all"
                >
                  <span className="relative z-10 flex items-center gap-2">
                    {loading
                      ? "Đang xử lý..."
                      : mode === "login"
                      ? "Đăng Nhập"
                      : step < 3
                      ? "Tiếp Tục"
                      : "Hoàn Tất"}
                    {!loading && (
                      <FiArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                    )}
                  </span>
                  <span className="absolute inset-0 -translate-x-full group-hover:translate-x-0 transition-transform duration-700 bg-gradient-to-r from-forest-400/0 via-forest-300/25 to-golden-300/10" />
                </button>

                {mode === "register" && step > 1 && step <= 3 && (
                  <motion.button
                    initial={{ opacity: 0, y: -10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    onClick={goBack}
                    className="inline-flex justify-center items-center gap-2 rounded-xl border border-neutral-300 px-5 py-3 text-neutral-600 hover:bg-neutral-50 transition-all"
                  >
                    <FiArrowLeft className="w-4 h-4" /> Quay Lại
                  </motion.button>
                )}

                <div className="text-xs text-neutral-500 text-center mt-1">
                  {mode === "login" ? (
                    <button
                      onClick={() => switchMode("register")}
                      className="text-forest-600 font-medium hover:underline transition-all"
                    >
                      Chưa có tài khoản? Đăng ký
                    </button>
                  ) : (
                    <button
                      onClick={() => switchMode("login")}
                      className="text-forest-600 font-medium hover:underline transition-all"
                    >
                      Đã có tài khoản? Đăng nhập
                    </button>
                  )}
                </div>
              </div>
              <button className="sr-only" ref={lastTrapRef} onFocus={onLastTrapFocus} />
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
