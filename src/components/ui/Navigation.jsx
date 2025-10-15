import React, { useState, useEffect, useRef } from 'react';
import PropTypes from 'prop-types';

// Accessible responsive navigation with animated underline, scroll shadow, and focus trapping for mobile menu
export const Navigation = ({
  links = [],
  cta,
  logo,
  onLinkClick,
  className = ''
}) => {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState(null);
  const [scrolled, setScrolled] = useState(false);
  const firstFocusable = useRef(null);
  const menuRef = useRef(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (open) {
      const prev = document.activeElement;
      setTimeout(() => firstFocusable.current?.focus(), 0);
      const onKey = (e) => {
        if (e.key === 'Escape') {
          setOpen(false);
          prev?.focus();
        }
        if (e.key === 'Tab') {
          const focusables = menuRef.current?.querySelectorAll('a,button');
          if (!focusables || focusables.length === 0) return;
          const first = focusables[0];
            const last = focusables[focusables.length -1];
            if (e.shiftKey && document.activeElement === first) {
              e.preventDefault();
              last.focus();
            } else if (!e.shiftKey && document.activeElement === last) {
              e.preventDefault();
              first.focus();
            }
        }
      };
      document.addEventListener('keydown', onKey);
      document.body.style.overflow = 'hidden';
      return () => {
        document.removeEventListener('keydown', onKey);
        document.body.style.overflow = '';
      };
    }
  }, [open]);

  const handleLink = (l) => {
    setActive(l.href);
    setOpen(false);
    onLinkClick?.(l);
  };

  return (
    <header className={`fixed top-0 left-0 right-0 z-40 transition-shadow bg-white/80 backdrop-blur-md ${scrolled ? 'shadow-md border-b border-neutral-200' : ''} ${className}`}> 
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
        <div className="flex items-center gap-6">
          <div className="flex items-center gap-2 font-semibold text-forest-700 text-lg">
            {logo || <span>Brand</span>}
          </div>
          <nav className="hidden md:flex items-center gap-2 relative">
            {links.map(l => (
              <button
                key={l.href}
                onClick={() => handleLink(l)}
                className={`relative px-3 py-2 rounded-lg text-sm font-medium transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-primary-300 ${active === l.href ? 'text-forest-700' : 'text-neutral-600 hover:text-forest-700'}`}
              >
                {l.label}
                {active === l.href && (
                  <span className="absolute left-2 right-2 -bottom-0.5 h-0.5 bg-gradient-to-r from-forest-400 via-teal-400 to-golden-400 rounded-full" />
                )}
              </button>
            ))}
          </nav>
        </div>
        <div className="flex items-center gap-3">
          {cta}
          <button
            aria-label="Toggle menu"
            className="md:hidden w-10 h-10 inline-flex items-center justify-center rounded-xl border border-neutral-300 text-neutral-600 hover:text-forest-700 hover:border-forest-300 focus:outline-none focus:ring-2 focus:ring-primary-300"
            onClick={() => setOpen(o=>!o)}
          >
            <svg width="22" height="22" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              {open ? <path d="M4 4L18 18M18 4L4 18" /> : <path d="M3 6H19M3 11H19M3 16H19" />}
            </svg>
          </button>
        </div>
      </div>
      {/* Mobile overlay */}
      <div
        className={`md:hidden fixed inset-0 z-50 transition-opacity duration-300 ${open ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'}`}
        aria-hidden={!open}
      >
        <div className="absolute inset-0 bg-neutral-950/40 backdrop-blur-sm" onClick={() => setOpen(false)} />
        <div
          ref={menuRef}
          className={`absolute top-0 right-0 h-full w-80 max-w-[80%] bg-white shadow-xl p-6 flex flex-col gap-6 transform transition-transform duration-300 ${open ? 'translate-x-0' : 'translate-x-full'}`}
          role="dialog" aria-modal="true" aria-label="Mobile navigation menu"
        >
          <div className="flex items-center justify-between">
            <div className="font-semibold text-forest-700 text-lg">Menu</div>
            <button
              ref={firstFocusable}
              onClick={() => setOpen(false)}
              className="w-10 h-10 inline-flex items-center justify-center rounded-xl border border-neutral-300 text-neutral-600 hover:text-forest-700 hover:border-forest-300 focus:outline-none focus:ring-2 focus:ring-primary-300"
              aria-label="Close menu"
            >
              <svg width="22" height="22" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M4 4L18 18M18 4L4 18" />
              </svg>
            </button>
          </div>
          <nav className="flex flex-col gap-1">
            {links.map(l => (
              <button
                key={l.href}
                onClick={() => handleLink(l)}
                className={`text-left px-4 py-3 rounded-lg text-base font-medium transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-primary-300 ${active === l.href ? 'bg-forest-50 text-forest-700' : 'text-neutral-600 hover:bg-neutral-100 hover:text-forest-700'}`}
              >
                {l.label}
              </button>
            ))}
          </nav>
          <div className="mt-auto pt-4 border-t border-neutral-200">
            {cta && <div className="flex flex-col gap-3">{cta}</div>}
            <p className="text-[11px] text-neutral-500 leading-snug mt-6">© {new Date().getFullYear()} All rights reserved.</p>
          </div>
        </div>
      </div>
    </header>
  );
};

Navigation.propTypes = {
  links: PropTypes.arrayOf(PropTypes.shape({ href: PropTypes.string, label: PropTypes.node })).isRequired,
  cta: PropTypes.node,
  logo: PropTypes.node,
  onLinkClick: PropTypes.func,
  className: PropTypes.string,
};

export default Navigation;
