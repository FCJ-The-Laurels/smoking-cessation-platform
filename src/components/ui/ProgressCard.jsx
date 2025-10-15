import React from 'react';
import PropTypes from 'prop-types';
import { Card } from './index.jsx';

const variantStyles = {
  forest: 'from-forest-500 to-forest-600',
  teal: 'from-teal-500 to-teal-600',
  golden: 'from-golden-400 to-golden-500'
};

export const ProgressCard = ({
  title,
  subtitle,
  value=0,
  variant='forest',
  stats=[],
  footer,
  className=''
}) => {
  const pct = Math.min(100, Math.max(0, value));
  const gradient = variantStyles[variant] || variantStyles.forest;
  return (
    <Card className={`p-6 ${className}`}> 
      <div className="flex items-start justify-between gap-4 mb-4">
        <div>
          <h3 className="text-lg font-semibold text-forest-700 tracking-tight">{title}</h3>
          {subtitle && <p className="text-sm text-neutral-600 mt-0.5">{subtitle}</p>}
        </div>
        <div className="text-right">
          <span className="text-2xl font-bold text-forest-700">{pct}%</span>
        </div>
      </div>
      <div className="h-3 w-full rounded-full bg-neutral-200 overflow-hidden mb-4">
        <div className={`h-full bg-gradient-to-r ${gradient} transition-all`} style={{width:`${pct}%`}} />
      </div>
      {stats.length>0 && (
        <dl className="grid grid-cols-2 sm:grid-cols-3 gap-4 mb-4">
          {stats.map(s => (
            <div key={s.label} className="space-y-0.5">
              <dt className="text-xs uppercase tracking-wide text-neutral-500 font-medium">{s.label}</dt>
              <dd className="text-sm font-semibold text-neutral-700">{s.value}</dd>
            </div>
          ))}
        </dl>
      )}
      {footer && <div className="pt-4 border-t border-neutral-200">{footer}</div>}
    </Card>
  );
};

ProgressCard.propTypes = {
  title: PropTypes.node.isRequired,
  subtitle: PropTypes.node,
  value: PropTypes.number,
  variant: PropTypes.oneOf(['forest','teal','golden']),
  stats: PropTypes.arrayOf(PropTypes.shape({ label: PropTypes.node, value: PropTypes.node })),
  footer: PropTypes.node,
  className: PropTypes.string,
};

export default ProgressCard;
