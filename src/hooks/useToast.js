import { useToastContext } from '../components/ui/Toast/ToastProvider.jsx';

export const useToast = () => {
  const ctx = useToastContext();
  if(!ctx) throw new Error('useToast must be used within <ToastProvider>');
  return ctx;
};

export default useToast;
