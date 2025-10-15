import { createTheme } from '@mui/material/styles';

/**
 * MUI Theme configuration matching Tailwind colors
 * Ensures consistency between MUI components and custom Tailwind UI
 */
export const theme = createTheme({
  palette: {
    primary: {
      main: '#10b981', // mint-500
      light: '#34d399', // mint-400
      dark: '#059669',  // mint-600
      contrastText: '#ffffff',
    },
    secondary: {
      main: '#f59e0b', // golden-400
      light: '#fbbf24', // golden-300
      dark: '#d97706',  // golden-500
      contrastText: '#000000',
    },
    success: {
      main: '#10b981', // mint-500
      light: '#34d399',
      dark: '#059669',
    },
    error: {
      main: '#ef4444', // rose-500
      light: '#f87171',
      dark: '#dc2626',
    },
    warning: {
      main: '#f59e0b', // golden-400
      light: '#fbbf24',
      dark: '#d97706',
    },
    info: {
      main: '#3b82f6', // blue-500
      light: '#60a5fa',
      dark: '#2563eb',
    },
    background: {
      default: '#f8f9fa',
      paper: '#ffffff',
    },
    text: {
      primary: '#1f2937', // neutral-800
      secondary: '#6b7280', // neutral-500
    },
  },
  typography: {
    fontFamily: '"Inter", "SF Pro Display", -apple-system, BlinkMacSystemFont, system-ui, sans-serif',
    fontSize: 14,
    h1: {
      fontWeight: 700,
      fontSize: '2.5rem',
      lineHeight: 1.2,
    },
    h2: {
      fontWeight: 700,
      fontSize: '2rem',
      lineHeight: 1.3,
    },
    h3: {
      fontWeight: 600,
      fontSize: '1.5rem',
      lineHeight: 1.4,
    },
    button: {
      textTransform: 'none', // Không uppercase buttons
      fontWeight: 600,
    },
  },
  shape: {
    borderRadius: 12, // Match Tailwind rounded-xl
  },
  components: {
    MuiButton: {
      styleOverrides: {
        root: {
          borderRadius: '12px',
          padding: '10px 24px',
          fontSize: '0.95rem',
          boxShadow: 'none',
          '&:hover': {
            boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)',
          },
        },
        contained: {
          '&:hover': {
            boxShadow: '0 10px 15px -3px rgb(0 0 0 / 0.1)',
          },
        },
      },
    },
    MuiTextField: {
      styleOverrides: {
        root: {
          '& .MuiOutlinedInput-root': {
            borderRadius: '12px',
            '&:hover fieldset': {
              borderColor: '#10b981',
            },
            '&.Mui-focused fieldset': {
              borderColor: '#10b981',
              borderWidth: '2px',
            },
          },
        },
      },
    },
    MuiSnackbar: {
      styleOverrides: {
        root: {
          '& .MuiAlert-root': {
            borderRadius: '12px',
            backdropFilter: 'blur(12px)',
          },
        },
      },
    },
    MuiAlert: {
      styleOverrides: {
        root: {
          borderRadius: '12px',
          fontWeight: 500,
        },
        standardSuccess: {
          backgroundColor: 'rgba(16, 185, 129, 0.1)',
          color: '#059669',
          border: '1px solid rgba(16, 185, 129, 0.3)',
        },
        standardError: {
          backgroundColor: 'rgba(239, 68, 68, 0.1)',
          color: '#dc2626',
          border: '1px solid rgba(239, 68, 68, 0.3)',
        },
        standardWarning: {
          backgroundColor: 'rgba(245, 158, 11, 0.1)',
          color: '#d97706',
          border: '1px solid rgba(245, 158, 11, 0.3)',
        },
        standardInfo: {
          backgroundColor: 'rgba(59, 130, 246, 0.1)',
          color: '#2563eb',
          border: '1px solid rgba(59, 130, 246, 0.3)',
        },
      },
    },
  },
});
