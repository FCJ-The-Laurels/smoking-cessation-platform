import { useContext } from 'react';
import { ToastContext } from './ToastContext.js';

export const useToastContext = () => {
  const ctx = useContext(ToastContext);
  if (!ctx) throw new Error('useToastContext must be used inside <ToastProvider>');
  return ctx;
};



