import React from 'react';
import PropTypes from 'prop-types';
import { motion } from 'framer-motion';
export { VisuallyHidden } from './VisuallyHidden.jsx';
export { InputField } from './InputField.jsx';
export { PasswordField } from './PasswordField.jsx';
export { OTPInput } from './OTPInput.jsx';
export { Dialog } from './Dialog.jsx';
export { Stepper } from './Stepper.jsx';
export { default as ProgressCard } from './ProgressCard.jsx';
export { default as Skeleton } from './Skeleton.jsx';
// Export MUI-based Toast Provider (new)
export { MuiToastProvider as ToastProvider, useToast } from './Toast/MuiToastProvider.jsx';
// Legacy toast provider available if needed
export { ToastProvider as LegacyToastProvider } from './Toast/ToastProvider.jsx';
export { default as Navigation } from './Navigation.jsx';
// Cookie Consent Components
export { default as CookieConsent } from './CookieConsent.jsx';
export { default as CookieSettings } from './CookieSettings.jsx';

export const Button = ({ 
  children, 
  variant = 'primary', 
  size = 'md', 
  className = '', 
  disabled = false,
  onClick,
  ...props 
}) => {
  const baseClasses = 'inline-flex items-center justify-center font-semibold transition-all duration-300 transform focus:outline-none focus:ring-2 focus:ring-offset-2';
  
  const variants = {
    primary: 'bg-primary-500 hover:bg-primary-600 active:bg-primary-700 text-white shadow-lg hover:shadow-xl focus:ring-primary-300',
    secondary: 'bg-transparent border-2 border-forest-500 text-forest-500 hover:bg-forest-50 hover:text-forest-600 focus:ring-forest-300',
    ghost: 'bg-transparent text-forest-600 hover:bg-forest-50 focus:ring-forest-200',
    accent: 'bg-golden-400 hover:bg-golden-500 active:bg-golden-600 text-neutral-900 shadow-lg hover:shadow-xl focus:ring-golden-300',
    success: 'bg-success hover:bg-success/90 text-white shadow-lg hover:shadow-xl focus:ring-success/40',
    teal: 'bg-teal-500 hover:bg-teal-600 active:bg-teal-700 text-white shadow-lg hover:shadow-xl focus:ring-teal-300',
    rose: 'bg-rose-300 hover:bg-rose-400 active:bg-rose-500 text-rose-900 shadow-lg hover:shadow-xl focus:ring-rose-200'
  };

  const sizes = {
    sm: 'px-4 py-2 text-sm rounded-lg',
    md: 'px-6 py-3 text-base rounded-xl',
    lg: 'px-8 py-4 text-lg rounded-xl',
    xl: 'px-10 py-5 text-xl rounded-2xl'
  };

  const classes = `
    ${baseClasses}
    ${variants[variant]}
    ${sizes[size]}
    ${disabled ? 'opacity-50 cursor-not-allowed' : 'hover:scale-105 active:scale-95'}
    ${className}
  `.trim().replace(/\s+/g, ' ');

  return (
    <motion.button
      whileHover={disabled ? {} : { scale: 1.05 }}
      whileTap={disabled ? {} : { scale: 0.95 }}
      className={classes}
      disabled={disabled}
      onClick={onClick}
      {...props}
    >
      {children}
    </motion.button>
  );
};

export const Card = ({ children, className = '', hover = true, ...props }) => {
  const baseClasses = 'bg-white rounded-2xl shadow-lg border border-gray-100';
  const hoverClasses = hover ? 'hover:shadow-xl hover:-translate-y-1 transition-all duration-300' : '';
  
  return (
    <motion.div
      whileHover={hover ? { y: -5 } : {}}
      className={`${baseClasses} ${hoverClasses} ${className}`}
      {...props}
    >
      {children}
    </motion.div>
  );
};

export const Badge = ({ children, variant = 'primary', className = '' }) => {
  const variants = {
    primary: 'bg-primary-100 text-primary-700 border-primary-200',
    forest: 'bg-forest-100 text-forest-600 border-forest-200',
    golden: 'bg-golden-100 text-golden-700 border-golden-200',
    teal: 'bg-teal-100 text-teal-700 border-teal-200',
    rose: 'bg-rose-100 text-rose-700 border-rose-200',
    success: 'bg-success/10 text-success border-success/20',
    warning: 'bg-warning/10 text-warning border-warning/20',
    info: 'bg-info/10 text-info border-info/20'
  };

  return (
    <span className={`inline-flex items-center px-3 py-1 rounded-full text-sm font-medium border ${variants[variant] || variants.primary} ${className}`}>
      {children}
    </span>
  );
};

export const Container = ({ children, className = '', size = 'default' }) => {
  const sizes = {
    sm: 'max-w-4xl',
    default: 'max-w-6xl',
    lg: 'max-w-7xl',
    full: 'max-w-full'
  };

  return (
    <div className={`mx-auto px-4 sm:px-6 lg:px-8 ${sizes[size]} ${className}`}>
      {children}
    </div>
  );
};

// PropTypes
Button.propTypes = {
  children: PropTypes.node,
  variant: PropTypes.string,
  size: PropTypes.oneOf(['sm','md','lg','xl']),
  className: PropTypes.string,
  disabled: PropTypes.bool,
  onClick: PropTypes.func,
};

Card.propTypes = {
  children: PropTypes.node,
  className: PropTypes.string,
  hover: PropTypes.bool,
};

Badge.propTypes = {
  children: PropTypes.node,
  variant: PropTypes.string,
  className: PropTypes.string,
};

Container.propTypes = {
  children: PropTypes.node,
  className: PropTypes.string,
  size: PropTypes.oneOf(['sm','default','lg','full']),
};