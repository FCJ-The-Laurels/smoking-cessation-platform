import React from 'react';
import PropTypes from 'prop-types';

// Simple skeleton loader with variants
export const Skeleton = ({ className = '', variant = 'base' }) => {
  const variants = {
    base: 'bg-neutral-200',
    dark: 'bg-neutral-300',
    pulse: 'animate-pulse bg-neutral-200',
    shimmer: 'relative overflow-hidden bg-neutral-200 after:content-[""] after:absolute after:inset-0 after:-translate-x-full after:animate-[shimmer_1.5s_infinite] after:bg-gradient-to-r after:from-transparent after:via-neutral-100/60 after:to-transparent'
  };
  return <div className={`rounded-md ${variants[variant] || variants.base} ${className}`} aria-busy="true" aria-label="Loading" />;
};

Skeleton.propTypes = {
  className: PropTypes.string,
  variant: PropTypes.string,
};

export default Skeleton;
