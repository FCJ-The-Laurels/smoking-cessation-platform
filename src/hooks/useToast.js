import { useCallback } from 'react';
import { useToastContext } from '../components/ui/Toast/ToastProvider.jsx';

export function useToast() {
  const ctx = useToastContext();
  const show = useCallback((opts)=> ctx.show(opts), [ctx]);
  return {
    ...ctx,
    show,
  };
}

export default useToast;
