import React, { createContext, useCallback, useContext, useRef, useState, useMemo } from 'react';
import PropTypes from 'prop-types';
import { AnimatePresence, motion } from 'framer-motion';
import { FiCheckCircle, FiAlertTriangle, FiInfo, FiX, FiXCircle } from 'react-icons/fi';

const ToastContext = createContext(null);

const ICONS = {
  success: <FiCheckCircle className="text-success" />,
  error: <FiXCircle className="text-rose-500" />,
  warning: <FiAlertTriangle className="text-warning" />,
  info: <FiInfo className="text-info" />
};

const typeStyles = {
  success: 'border-success/30 bg-success/10',
  error: 'border-rose-400/40 bg-rose-300/15',
  warning: 'border-warning/40 bg-warning/10',
  info: 'border-info/40 bg-info/10'
};

let idCounter = 0;

export const ToastProvider = ({ children, max = 5, duration = 4000 }) => {
  const [toasts, setToasts] = useState([]);
  const timers = useRef({});

  const dismiss = useCallback((id) => {
    setToasts(ts => ts.filter(t => t.id !== id));
    if (timers.current[id]) {
      clearTimeout(timers.current[id]);
      delete timers.current[id];
    }
  }, []);

  const show = useCallback((toast) => {
    setToasts(ts => {
      const next = [...ts, { ...toast, id: ++idCounter }];
      if (next.length > max) next.shift();
      return next;
    });
  }, [max]);

  const showTyped = useCallback((type, message, opts={}) => {
    const t = { type, message, title: opts.title, action: opts.action, duration: opts.duration ?? duration };
    const id = ++idCounter;
    setToasts(ts => {
      const next = [...ts, { ...t, id }];
      if (next.length > max) next.shift();
      return next;
    });
    timers.current[id] = setTimeout(()=> dismiss(id), t.duration);
  }, [dismiss, duration, max]);

  const api = useMemo(
    () => ({
      show,
      dismiss,
      clear: () => setToasts([]),
      success: (msg, opts) => showTyped('success', msg, opts),
      error: (msg, opts) => showTyped('error', msg, opts),
      warning: (msg, opts) => showTyped('warning', msg, opts),
      info: (msg, opts) => showTyped('info', msg, opts),
    }),
    [show, dismiss, showTyped]
  );

  return (
    <ToastContext.Provider value={api}>
      {children}
      <div className="fixed z-[110] top-4 right-4 w-full max-w-sm flex flex-col gap-3 pointer-events-none">
        <AnimatePresence initial={false}>
          {toasts.map(t => (
            <motion.div
              key={t.id}
              layout
              initial={{ opacity: 0, x: 60, scale: 0.95 }}
              animate={{ opacity: 1, x: 0, scale: 1 }}
              exit={{ opacity: 0, x: 60, scale: 0.95 }}
              transition={{ type: 'spring', stiffness: 220, damping: 22 }}
              className={`pointer-events-auto rounded-xl border px-4 py-3 shadow-lg backdrop-blur-sm flex items-start gap-3 ${typeStyles[t.type] || typeStyles.info}`}
              role="status"
              aria-live={t.type === 'error' ? 'assertive' : 'polite'}
            >
              <div className="pt-0.5">{ICONS[t.type] || ICONS.info}</div>
              <div className="flex-1 min-w-0">
                {t.title && <p className="font-semibold text-sm text-neutral-800 mb-0.5">{t.title}</p>}
                <p className="text-sm text-neutral-700 break-words">{t.message}</p>
                {t.action && (
                  <div className="mt-2">
                    <button onClick={()=>{ t.action.onClick?.(); dismiss(t.id); }} className="text-sm font-medium text-forest-700 hover:underline">
                      {t.action.label}
                    </button>
                  </div>
                )}
              </div>
              <button
                onClick={()=>dismiss(t.id)}
                className="text-neutral-500 hover:text-neutral-700 p-1 rounded-md hover:bg-neutral-200/50"
                aria-label="Đóng thông báo"
              >
                <FiX className="w-4 h-4" />
              </button>
            </motion.div>
          ))}
        </AnimatePresence>
      </div>
    </ToastContext.Provider>
  );
};

ToastProvider.propTypes = {
  children: PropTypes.node,
  max: PropTypes.number,
  duration: PropTypes.number,
};

export const useToastContext = () => {
  const ctx = useContext(ToastContext);
  if (!ctx) throw new Error('useToastContext must be used inside <ToastProvider>');
  return ctx;
};

export default ToastProvider;
