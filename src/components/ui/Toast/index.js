// Export new MUI-based Toast Provider
export { MuiToastProvider as ToastProvider, useToast } from './MuiToastProvider';

// Keep old provider for backward compatibility if needed
export { ToastProvider as LegacyToastProvider } from './ToastProvider';
