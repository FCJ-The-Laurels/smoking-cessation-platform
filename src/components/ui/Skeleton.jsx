import React from 'react';
import PropTypes from 'prop-types';

const base = 'relative overflow-hidden rounded-md bg-neutral-200/70 dark:bg-neutral-700/40';
const shimmer = 'before:absolute before:inset-0 before:-translate-x-full before:animate-[shimmer_1.6s_infinite] before:bg-gradient-to-r before:from-transparent before:via-white/50 before:to-transparent';

export const Skeleton = ({ className='' }) => (
  <div className={`${base} ${shimmer} ${className}`} aria-hidden="true" />
);

export const SkeletonText = ({ lines = 3, className='' }) => (
  <div className={`space-y-2 ${className}`} aria-hidden="true">
    {Array.from({length: lines}).map((_,i)=>(
      <Skeleton key={i} className={`h-4 w-full ${i===lines-1?'w-5/6':''}`} />
    ))}
  </div>
);

export const SkeletonCircle = ({ size=48, className='' }) => (
  <Skeleton className={`rounded-full`} style={{width:size, height:size}} classNameExtra={className} />
);

Skeleton.propTypes = { className: PropTypes.string };
SkeletonText.propTypes = { lines: PropTypes.number, className: PropTypes.string };
SkeletonCircle.propTypes = { size: PropTypes.number, className: PropTypes.string };

export default Skeleton;

// Tailwind keyframes (add to config if not existing) suggestion:
// keyframes: { shimmer: { '100%': { transform: 'translateX(100%)' } } }
