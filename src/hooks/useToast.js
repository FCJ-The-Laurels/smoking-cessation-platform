import { useCallback } from 'react';
import { useToastContext } from '../components/ui/Toast/useToastContext.js';

export function useToast() {
  const ctx = useToastContext();
  const show = useCallback((opts)=> ctx.show(opts), [ctx]);
  return {
    ...ctx,
    show,
  };
}

export default useToast;
