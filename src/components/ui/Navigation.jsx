import React, { useState } from 'react';
import PropTypes from 'prop-types';

export const Navigation = ({ links = [] }) => {
  const [open, setOpen] = useState(false);
  return (
    <nav className="relative">
      <button className="md:hidden px-3 py-2 rounded bg-forest-600 text-white" onClick={()=>setOpen(o=>!o)} aria-expanded={open}>Menu</button>
      <ul className={`md:flex gap-6 font-medium ${open ? 'block mt-3 space-y-2' : 'hidden md:flex'}`}>
        {links.map(l => (
          <li key={l.href}>
            <a href={l.href} className="text-neutral-700 hover:text-forest-600 transition">{l.label}</a>
          </li>
        ))}
      </ul>
    </nav>
  );
};

Navigation.propTypes = {
  links: PropTypes.arrayOf(PropTypes.shape({ href: PropTypes.string, label: PropTypes.string }))
};

export default Navigation;
