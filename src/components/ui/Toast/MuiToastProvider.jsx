import React, { createContext, useCallback, useContext, useState, useMemo } from 'react';
import PropTypes from 'prop-types';
import { Snackbar, Alert, Slide } from '@mui/material';

const ToastContext = createContext(null);

/**
 * MUI-based Toast Provider
 * API-compatible with previous custom implementation
 * Uses MUI Snackbar + Alert for better accessibility and less code
 */
export const MuiToastProvider = ({ children, maxSnack = 3, autoHideDuration = 4000 }) => {
  const [toasts, setToasts] = useState([]);

  const dismiss = useCallback((id) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  }, []);

  const show = useCallback(
    (toast) => {
      const id = Date.now() + Math.random();
      setToasts((prev) => {
        const newToasts = [...prev, { ...toast, id }];
        // Giữ tối đa maxSnack toasts
        return newToasts.slice(-maxSnack);
      });
      return id;
    },
    [maxSnack]
  );

  const showTyped = useCallback(
    (severity, message, options = {}) => {
      return show({
        severity,
        message,
        title: options.title,
        action: options.action,
        duration: options.duration ?? autoHideDuration,
      });
    },
    [show, autoHideDuration]
  );

  // API tương thích với custom toast provider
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
      
      {/* Stack toasts vertically */}
      <div className="fixed top-4 right-4 z-[9999] flex flex-col gap-2 pointer-events-none">
        {toasts.map((toast, index) => (
          <Snackbar
            key={toast.id}
            open={true}
            autoHideDuration={toast.duration}
            onClose={() => dismiss(toast.id)}
            anchorOrigin={{ vertical: 'top', horizontal: 'right' }}
            TransitionComponent={Slide}
            TransitionProps={{ direction: 'left' }}
            style={{
              position: 'relative',
              top: 0,
              right: 0,
              transform: 'none',
              marginBottom: index > 0 ? '8px' : 0,
              pointerEvents: 'auto',
            }}
          >
            <Alert
              onClose={() => dismiss(toast.id)}
              severity={toast.severity}
              variant="standard"
              sx={{
                width: '100%',
                minWidth: '300px',
                maxWidth: '400px',
                boxShadow: '0 10px 15px -3px rgb(0 0 0 / 0.1)',
              }}
            >
              {toast.title && (
                <strong style={{ display: 'block', marginBottom: '4px' }}>
                  {toast.title}
                </strong>
              )}
              {toast.message}
            </Alert>
          </Snackbar>
        ))}
      </div>
    </ToastContext.Provider>
  );
};

MuiToastProvider.propTypes = {
  children: PropTypes.node.isRequired,
  maxSnack: PropTypes.number,
  autoHideDuration: PropTypes.number,
};

/**
 * Hook to access toast API
 * Usage: const toast = useToast();
 *        toast.success('Success message');
 */
export const useToast = () => {
  const context = useContext(ToastContext);
  if (!context) {
    throw new Error('useToast must be used within MuiToastProvider');
  }
  return context;
};
