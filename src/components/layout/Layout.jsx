import React from 'react';
import PropTypes from 'prop-types';
import Header from './Header';
import Footer from './Footer';

// Layout: Provides page chrome (header/footer) and ensures footer sticks to bottom.
// Adds an accessible skip link for keyboard users.
const Layout = ({ children }) => (
  <div className="flex min-h-dvh flex-col bg-light text-dark">
    {/* Skip to main content (visible when focused) */}
    <a
      href="#main-content"
      className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-50 focus:rounded-md focus:bg-dark focus:px-4 focus:py-2 focus:text-white focus:shadow-lg"
    >
      Skip to main content
    </a>
    <Header />
    <main
      id="main-content"
      role="main"
      className="flex-1 w-full pt-16 md:pt-20"
    >
      {children}
    </main>
    <Footer />
  </div>
);

Layout.propTypes = {
  children: PropTypes.node,
};

export default Layout;