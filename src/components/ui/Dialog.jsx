import React, { useEffect, useRef } from 'react';
import PropTypes from 'prop-types';
import { AnimatePresence, motion } from 'framer-motion';
import { VisuallyHidden } from './VisuallyHidden.jsx';

export const Dialog = ({ open, onClose, labelledBy, children, initialFocusSelector='input,button', className='' }) => {
  const ref = useRef(null);

  useEffect(()=>{
    if (!open) return;
    const bodyOverflow = document.body.style.overflow;
    document.body.style.overflow='hidden';
    setTimeout(()=>{
      const el = ref.current?.querySelector(initialFocusSelector);
      el?.focus();
    },40);
    return ()=>{ document.body.style.overflow = bodyOverflow; };
  },[open, initialFocusSelector]);

  useEffect(()=>{
    if(!open) return;
    const handler = (e)=>{
      if(e.key==='Escape') onClose?.();
      if(e.key==='Tab'){
        const focusable = ref.current?.querySelectorAll('button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])');
        if(!focusable||focusable.length===0) return;
        const first = focusable[0];
        const last = focusable[focusable.length-1];
        if(e.shiftKey && document.activeElement===first){ e.preventDefault(); last.focus(); }
        else if(!e.shiftKey && document.activeElement===last){ e.preventDefault(); first.focus(); }
      }
    };
    window.addEventListener('keydown', handler);
    return ()=>window.removeEventListener('keydown', handler);
  },[open,onClose]);

  if(!open) return null;

  return (
    <AnimatePresence>
      {open && (
        <motion.div className="fixed inset-0 z-[100] flex items-center justify-center bg-neutral-900/55 backdrop-blur-sm p-4" initial={{opacity:0}} animate={{opacity:1}} exit={{opacity:0}}>
          <dialog open ref={ref} aria-labelledby={labelledBy} className={`relative bg-white rounded-3xl shadow-2xl overflow-hidden border-0 ${className}`}>
            {children}
          </dialog>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

Dialog.propTypes = {
  open: PropTypes.bool.isRequired,
  onClose: PropTypes.func.isRequired,
  labelledBy: PropTypes.string,
  children: PropTypes.node,
  initialFocusSelector: PropTypes.string,
  className: PropTypes.string,
};

export default Dialog;
