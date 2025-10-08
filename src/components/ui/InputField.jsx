import React from 'react';
import PropTypes from 'prop-types';

const baseInputClasses = 'w-full rounded-xl border px-4 py-3 focus:ring-2 transition disabled:opacity-60 disabled:cursor-not-allowed';

export const InputField = ({
  id,
  label,
  type = 'text',
  value,
  onChange,
  error,
  helper,
  className = '',
  inputClassName = '',
  required = false,
  variant = 'default',
  leftIcon: LeftIcon,
  rightIcon,
  ...props
}) => {
  const colorMap = {
    default: {
      border: 'border-neutral-300 focus:border-forest-400 focus:ring-forest-300',
      error: 'border-rose-400 focus:border-rose-500 focus:ring-rose-300'
    },
    mint: {
      border: 'border-neutral-300 focus:border-mint-400 focus:ring-mint-300',
      error: 'border-rose-400 focus:border-rose-500 focus:ring-rose-300'
    }
  };
  const scheme = colorMap[variant] || colorMap.default;
  const hasError = Boolean(error);

  return (
    <div className={className}>
      {label && (
        <label htmlFor={id} className="text-sm font-medium text-neutral-700 flex items-center gap-2 mb-1">
          {LeftIcon && <LeftIcon className="w-4 h-4" />}
          {label}{required && <span className="text-rose-500 ml-0.5">*</span>}
        </label>
      )}
      <div className="relative">
        <input
          id={id}
          type={type}
            className={`${baseInputClasses} ${hasError ? scheme.error : scheme.border} pr-${rightIcon ? '11' : '4'} ${inputClassName}`.trim()}
          value={value}
          aria-invalid={hasError || undefined}
          aria-describedby={helper ? `${id}-help` : hasError ? `${id}-error` : undefined}
          onChange={onChange}
          required={required}
          {...props}
        />
        {rightIcon && (
          <span className="absolute top-1/2 -translate-y-1/2 right-3 text-neutral-500">{rightIcon}</span>
        )}
      </div>
      {hasError ? (
        <p id={`${id}-error`} className="mt-1 text-xs text-rose-600">{error}</p>
      ) : helper ? (
        <p id={`${id}-help`} className="mt-1 text-xs text-neutral-500">{helper}</p>
      ) : null}
    </div>
  );
};

InputField.propTypes = {
  id: PropTypes.string.isRequired,
  label: PropTypes.node,
  type: PropTypes.string,
  value: PropTypes.oneOfType([PropTypes.string, PropTypes.number]).isRequired,
  onChange: PropTypes.func.isRequired,
  error: PropTypes.string,
  helper: PropTypes.node,
  className: PropTypes.string,
  inputClassName: PropTypes.string,
  required: PropTypes.bool,
  variant: PropTypes.string,
  leftIcon: PropTypes.elementType,
  rightIcon: PropTypes.node,
};

export default InputField;
