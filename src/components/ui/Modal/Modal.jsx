import React from 'react';
import PropTypes from 'prop-types';
import { Dialog } from '../Dialog.jsx';
import { FiX } from 'react-icons/fi';

const sizeMap = {
  sm: 'max-w-md',
  md: 'max-w-xl',
  lg: 'max-w-2xl',
  xl: 'max-w-4xl'
};

export const Modal = ({
  open,
  onClose,
  title,
  children,
  footer,
  size='md',
  hideClose=false,
  closeOnOverlay=true,
  labelledById='modal-title',
  className=''
}) => {
  return (
    <Dialog open={open} onClose={onClose} labelledBy={labelledById}>
      <div className={`grid md:grid-cols-1 ${sizeMap[size] || sizeMap.md} w-full ${className}`}>
        <div className="relative bg-white rounded-3xl p-6 md:p-8">
          {!hideClose && (
            <button onClick={onClose} aria-label="Đóng" className="absolute top-4 right-4 text-neutral-500 hover:text-neutral-700 p-2 rounded-full hover:bg-neutral-100">
              <FiX className="w-5 h-5" />
            </button>
          )}
          {title && (
            <h2 id={labelledById} className="text-xl font-semibold text-forest-700 mb-4">{title}</h2>
          )}
          <div className="max-h-[70vh] overflow-y-auto pr-1 custom-scrollbar">
            {children}
          </div>
          {footer && (
            <div className="mt-6 pt-4 border-t border-neutral-200 flex flex-col sm:flex-row-reverse gap-3">
              {footer}
            </div>
          )}
        </div>
      </div>
      {closeOnOverlay && (
        <button
          type="button"
          aria-hidden="true"
          tabIndex={-1}
          onClick={onClose}
          className="fixed inset-0 cursor-default bg-transparent"
        />
      )}
    </Dialog>
  );
};

Modal.propTypes = {
  open: PropTypes.bool.isRequired,
  onClose: PropTypes.func.isRequired,
  title: PropTypes.node,
  children: PropTypes.node,
  footer: PropTypes.node,
  size: PropTypes.oneOf(['sm','md','lg','xl']),
  hideClose: PropTypes.bool,
  closeOnOverlay: PropTypes.bool,
  labelledById: PropTypes.string,
  className: PropTypes.string,
};

export default Modal;
