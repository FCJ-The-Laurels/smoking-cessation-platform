import React from 'react';
import PropTypes from 'prop-types';

// Visually hides content but keeps it accessible to screen readers
export const VisuallyHidden = ({ as: Component = 'span', children, className = '' }) => (
  <Component className={`sr-only ${className}`.trim()}>{children}</Component>
);

VisuallyHidden.propTypes = {
  as: PropTypes.elementType,
  children: PropTypes.node.isRequired,
  className: PropTypes.string,
};

export default VisuallyHidden;
