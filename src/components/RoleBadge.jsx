/**
 * RoleBadge Component
 *
 * Hiển thị badge cho role của user
 *
 * Usage:
 * <RoleBadge role="admin" />
 * <RoleBadge role={userRole} />
 */

import PropTypes from 'prop-types';
import { getRoleDisplayName, getRoleBadgeColor } from '../utils/permissions';

export const RoleBadge = ({ role, size = 'medium' }) => {
  const displayName = getRoleDisplayName(role);
  const color = getRoleBadgeColor(role);

  // Size classes
  const sizeClasses = {
    small: 'px-2 py-0.5 text-xs',
    medium: 'px-3 py-1 text-sm',
    large: 'px-4 py-1.5 text-base',
  };

  const sizeClass = sizeClasses[size] || sizeClasses.medium;

  return (
    <span
      className={`inline-flex items-center rounded-full font-medium ${sizeClass}`}
      style={{
        backgroundColor: `${color}20`, // 20% opacity for background
        color: color,
        border: `1px solid ${color}40`, // 40% opacity for border
      }}
    >
      {displayName}
    </span>
  );
};

RoleBadge.propTypes = {
  role: PropTypes.oneOf(['admin', 'coach', 'customer']).isRequired,
  size: PropTypes.oneOf(['small', 'medium', 'large']),
};

export default RoleBadge;
