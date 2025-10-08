import React from 'react';
import PropTypes from 'prop-types';

export const ProgressCard = ({ title, value = 0, goal = 100, variant = 'forest', className = '' }) => {
  const pct = Math.min(100, Math.max(0, (value / goal) * 100));
  const gradients = {
    forest: 'from-forest-400 via-forest-500 to-forest-600',
    teal: 'from-teal-400 via-teal-500 to-teal-600',
    golden: 'from-golden-300 via-golden-400 to-golden-500'
  };
  return (
    <div className={`p-5 rounded-2xl bg-white shadow-md border border-neutral-200/60 ${className}`}>
      <div className="flex items-center justify-between mb-3">
        <h3 className="text-sm font-semibold text-neutral-700">{title}</h3>
        <span className="text-xs font-medium text-neutral-500">{Math.round(pct)}%</span>
      </div>
      <div className="h-2 w-full rounded-full bg-neutral-200 overflow-hidden">
        <div className={`h-full bg-gradient-to-r ${gradients[variant] || gradients.forest} transition-all duration-500`} style={{ width: pct + '%' }} />
      </div>
      <div className="mt-3 text-[11px] text-neutral-500">{value} / {goal}</div>
    </div>
  );
};

ProgressCard.propTypes = {
  title: PropTypes.string.isRequired,
  value: PropTypes.number,
  goal: PropTypes.number,
  variant: PropTypes.oneOf(['forest','teal','golden']),
  className: PropTypes.string,
};

export default ProgressCard;
