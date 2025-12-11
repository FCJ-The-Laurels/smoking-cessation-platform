/* eslint-disable no-unused-vars */
import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  FiMenu,
  FiX,
  FiHome,
  FiTrendingUp,
  FiUsers,
  FiMessageCircle,
  FiUser,
  FiLogOut,
  FiSettings,
  FiHeart,
  FiShield,
  FiAward,
} from "react-icons/fi";
import { Button, Container } from "../ui/index.jsx";
import { Link } from "react-router-dom";
import AuthModal from "./AuthModal.jsx";
import { useAuth } from "../../contexts/AuthContext";
import logger from "../../utils/logger.js";
import logoImg from "../../assets/logo.png";
import RoleBadge from "../RoleBadge";

const Header = ({ solidOnLoad = false }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [authOpen, setAuthOpen] = useState(false);
  const [showUserMenu, setShowUserMenu] = useState(false);
  const { user, isAuthenticated, logout } = useAuth();

  // Debug: log khi user hoặc isAuthenticated thay đổi
  useEffect(() => {
    logger.debug('Header', 'Auth state changed:', {
      isAuthenticated,
      user: user?.name || user?.email || 'null'
    });
  }, [isAuthenticated, user]);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Navigation items - different for authenticated vs guest users
  const getNavItems = () => {
    const baseItems = [
      { name: "Trang Chủ", href: "/", icon: FiHome, type: 'route' },
    ];

    if (isAuthenticated && user?.role === 'customer') {
      // Customer navigation - Program features
      return [
        ...baseItems,
        { name: "Dashboard", href: "/dashboard", icon: FiTrendingUp, type: 'route' },
        { name: "Nhiệm Vụ", href: "/tasks", icon: FiMessageCircle, type: 'route' },
        { name: "Theo Dõi", href: "/tracking", icon: FiHeart, type: 'route' },
        { name: "Huy Hiệu", href: "/badges", icon: FiAward, type: 'route' },
        { name: "Cộng Đồng", href: "/community", icon: FiUsers, type: 'route' },
      ];
    }

    if (isAuthenticated && user?.role === 'coach') {
      // Coach navigation - only Dashboard (Chat & Blog inside Dashboard)
      return [
        { name: "Dashboard", href: "/coach", icon: FiTrendingUp, type: 'route' },
      ];
    }

    if (isAuthenticated && user?.role === 'admin') {
      // Admin navigation - only Dashboard
      return [
        { name: "Dashboard", href: "/admin", icon: FiShield, type: 'route' },
      ];
    }

    // Guest navigation
    return [
      ...baseItems,
      { name: "Lo Trinh", href: "#how-it-works", icon: FiTrendingUp, type: 'anchor' },
      { name: "Cong Dong", href: "/community", icon: FiUsers, type: 'route' },
      { name: "Ho Tro", href: "#support", icon: FiMessageCircle, type: 'anchor' },
    ];
  };

  const navItems = getNavItems();

  // Get user initials for avatar
  const getUserInitials = () => {
    if (!user) return "U";
    const name = user.name || user.email || "User";
    const parts = name.split(" ");
    if (parts.length >= 2) {
      return (parts[0][0] + parts[parts.length - 1][0]).toUpperCase();
    }
    return name.substring(0, 2).toUpperCase();
  };

  // Handle logout
  const handleLogout = () => {
    logout();
    setShowUserMenu(false);
    setIsOpen(false);
  };

  return (
    <motion.header
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        (scrolled || solidOnLoad)
          ? "bg-white/95 backdrop-blur-md shadow-lg border-b border-neutral-200/60"
          : "bg-transparent"
      }`}
    >
      <Container>
        <div className="flex items-center justify-between py-2">
          {/* Logo Only (no frame) */}
          <Link to="/">
            <motion.div
              whileHover={{ scale: 1.08 }}
              className="flex items-center group"
              aria-label="Trang chủ"
            >
              <img
                src={logoImg}
                alt="SmokeFree"
                className="h-10 md:h-12 w-auto object-contain drop-shadow-[0_3px_8px_rgba(0,0,0,0.18)] select-none pointer-events-none transition-all"
                draggable="false"
                loading="lazy"
              />
              <span className="sr-only">SmokeFree - Ứng dụng hỗ trợ cai thuốc lá</span>
            </motion.div>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center space-x-6">
            {navItems.map((item) => (
              item.type === 'route' ? (
                <Link key={item.name} to={item.href} className="flex items-center">
                  <motion.div
                    whileHover={{ y: -2 }}
                    className={`relative flex items-center space-x-1 font-semibold text-sm transition-colors after:absolute after:left-1/2 after:-bottom-1 after:h-[2px] after:w-0 after:-translate-x-1/2 after:rounded-full after:bg-forest-600 after:transition-all after:duration-300 hover:after:w-7 focus-visible:after:w-7 focus:outline-none ${
                      (scrolled || solidOnLoad)
                        ? "text-neutral-800 hover:text-forest-700"
                        : "text-white hover:text-forest-200 drop-shadow-[0_2px_4px_rgba(0,0,0,0.5)]"
                    }`}
                  >
                    <item.icon className="w-4 h-4" />
                    <span>{item.name}</span>
                  </motion.div>
                </Link>
              ) : (
                <motion.a
                  key={item.name}
                  href={item.href}
                  whileHover={{ y: -2 }}
                  className={`relative flex items-center space-x-1 font-semibold text-sm transition-colors after:absolute after:left-1/2 after:-bottom-1 after:h-[2px] after:w-0 after:-translate-x-1/2 after:rounded-full after:bg-forest-600 after:transition-all after:duration-300 hover:after:w-7 focus-visible:after:w-7 focus:outline-none ${
                    (scrolled || solidOnLoad)
                      ? "text-neutral-800 hover:text-forest-700"
                      : "text-white hover:text-forest-200 drop-shadow-[0_2px_4px_rgba(0,0,0,0.5)]"
                  }`}
                >
                  <item.icon className="w-4 h-4" />
                  <span>{item.name}</span>
                </motion.a>
              )
            ))}
          </nav>

          {/* CTA Buttons / User Menu */}
          <div className="hidden md:flex items-center space-x-3">
            {isAuthenticated ? (
              <div className="relative">
                {/* User Avatar Button */}
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => setShowUserMenu(!showUserMenu)}
                  className={`flex items-center space-x-3 p-2 rounded-full transition-all ${
                    (scrolled || solidOnLoad)
                      ? "hover:bg-neutral-100"
                      : "hover:bg-white/20"
                  }`}
                >
                  {/* Avatar Circle */}
                  <div className="relative">
                    <div className="w-8 h-8 rounded-full bg-gradient-to-br from-forest-500 to-forest-700 flex items-center justify-center text-white font-semibold text-xs shadow-lg ring-2 ring-white">
                      {getUserInitials()}
                    </div>
                    {/* Online Status */}
                    <div className="absolute bottom-0 right-0 w-2.5 h-2.5 bg-green-500 rounded-full border-2 border-white"></div>
                  </div>
                  
                  {/* User Name (optional) */}
                  <span className={`font-semibold text-sm hidden lg:block ${
                    (scrolled || solidOnLoad) ? "text-neutral-800" : "text-white drop-shadow-[0_2px_4px_rgba(0,0,0,0.5)]"
                  }`}>
                    {user?.name?.split(" ")[0] || "User"}
                  </span>
                </motion.button>

                {/* Dropdown Menu */}
                <AnimatePresence>
                  {showUserMenu && (
                    <>
                      {/* Backdrop */}
                      <button
                        className="fixed inset-0 z-40 bg-transparent cursor-default"
                        onClick={() => setShowUserMenu(false)}
                        aria-label="Close menu"
                        tabIndex={-1}
                      />
                      
                      {/* Menu */}
                      <motion.div
                        initial={{ opacity: 0, y: -10, scale: 0.95 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        exit={{ opacity: 0, y: -10, scale: 0.95 }}
                        transition={{ duration: 0.2 }}
                        className="absolute right-0 mt-2 w-64 bg-white rounded-2xl shadow-2xl border border-neutral-200 overflow-hidden z-50"
                      >
                        {/* User Info */}
                        <div className="p-4 bg-gradient-to-br from-forest-50 to-forest-100 border-b border-neutral-200">
                          <div className="flex items-center space-x-3">
                            <div className="w-12 h-12 rounded-full bg-gradient-to-br from-forest-500 to-forest-700 flex items-center justify-center text-white font-bold text-lg shadow-md">
                              {getUserInitials()}
                            </div>
                            <div className="flex-1 min-w-0">
                              <p className="font-semibold text-neutral-900 truncate">
                                {user?.name || "User"}
                              </p>
                              <p className="text-sm text-neutral-600 truncate">
                                {user?.email}
                              </p>
                              {user?.role && (
                                <div className="mt-1">
                                  <RoleBadge role={user.role} size="small" />
                                </div>
                              )}
                            </div>
                          </div>
                        </div>

                        {/* Menu Items */}
                        <div className="py-2">
                          <Link
                            to="/profile"
                            className="flex items-center space-x-3 px-4 py-3 hover:bg-neutral-50 transition-colors"
                            onClick={() => setShowUserMenu(false)}
                          >
                            <FiUser className="w-5 h-5 text-neutral-600" />
                            <span className="font-medium text-neutral-700">Hồ sơ của tôi</span>
                          </Link>

                          {/* Admin Dashboard Link */}
                          {user?.role === 'admin' && (
                            <Link
                              to="/admin"
                              className="flex items-center space-x-3 px-4 py-3 hover:bg-red-50 transition-colors"
                              onClick={() => setShowUserMenu(false)}
                            >
                              <FiShield className="w-5 h-5 text-red-600" />
                              <span className="font-medium text-red-700">Admin Dashboard</span>
                            </Link>
                          )}

                          {/* Coach Dashboard Link */}
                          {(user?.role === 'coach' || user?.role === 'admin') && (
                            <Link
                              to="/coach"
                              className="flex items-center space-x-3 px-4 py-3 hover:bg-blue-50 transition-colors"
                              onClick={() => setShowUserMenu(false)}
                            >
                              <FiAward className="w-5 h-5 text-blue-600" />
                              <span className="font-medium text-blue-700">Coach Dashboard</span>
                            </Link>
                          )}

                          {/* Chat link for customer only */}
                          {user?.role === 'customer' && (
                            <Link
                              to="/chat"
                              className="flex items-center space-x-3 px-4 py-3 hover:bg-green-50 transition-colors"
                              onClick={() => setShowUserMenu(false)}
                            >
                              <FiMessageCircle className="w-5 h-5 text-green-600" />
                              <span className="font-medium text-green-700">Chat với Coach</span>
                            </Link>
                          )}

                          {/* Customer-specific menu items */}
                          {user?.role === 'customer' && (
                            <>
                              <Link
                                to="/tracking"
                                className="flex items-center space-x-3 px-4 py-3 hover:bg-neutral-50 transition-colors"
                                onClick={() => setShowUserMenu(false)}
                              >
                                <FiHeart className="w-5 h-5 text-neutral-600" />
                                <span className="font-medium text-neutral-700">Tiến độ cai thuốc</span>
                              </Link>

                              <Link
                                to="/program/settings"
                                className="flex items-center space-x-3 px-4 py-3 hover:bg-neutral-50 transition-colors"
                                onClick={() => setShowUserMenu(false)}
                              >
                                <FiSettings className="w-5 h-5 text-neutral-600" />
                                <span className="font-medium text-neutral-700">Cài đặt chương trình</span>
                              </Link>
                            </>
                          )}
                        </div>

                        {/* Logout */}
                        <div className="border-t border-neutral-200">
                          <button
                            onClick={handleLogout}
                            className="w-full flex items-center space-x-3 px-4 py-3 hover:bg-red-50 transition-colors text-red-600"
                          >
                            <FiLogOut className="w-5 h-5" />
                            <span className="font-medium">Đăng xuất</span>
                          </button>
                        </div>
                      </motion.div>
                    </>
                  )}
                </AnimatePresence>
              </div>
            ) : (
              <>
                <Button variant="ghost" size="sm" onClick={() => setAuthOpen(true)}>
                  <FiUser className="w-4 h-4 mr-2" />
                  Đăng Nhập
                </Button>
                <Button variant="primary" size="sm" onClick={() => setAuthOpen(true)}>
                  Bắt Đầu Ngay
                </Button>
              </>
            )}
          </div>

          {/* Mobile Menu Button */}
          <motion.button
            whileTap={{ scale: 0.95 }}
            onClick={() => setIsOpen(!isOpen)}
            className={`md:hidden p-2 rounded-lg ${
              (scrolled || solidOnLoad) ? "text-dark" : "text-white"
            }`}
          >
            {isOpen ? (
              <FiX className="w-6 h-6" />
            ) : (
              <FiMenu className="w-6 h-6" />
            )}
          </motion.button>
        </div>

        {/* Mobile Navigation */}
        <motion.div
          initial={false}
          animate={{ height: isOpen ? "auto" : 0, opacity: isOpen ? 1 : 0 }}
          className="md:hidden overflow-hidden bg-white rounded-2xl shadow-xl mt-4"
        >
          <div className="p-6 space-y-4">
            {navItems.map((item) => (
              item.type === 'route' ? (
                <Link key={item.name} to={item.href} onClick={() => setIsOpen(false)} className="block">
                  <motion.div
                    whileHover={{ x: 10 }}
                    className="flex items-center space-x-3 text-dark hover:text-primary transition-colors p-3 rounded-xl hover:bg-light"
                  >
                    <item.icon className="w-5 h-5" />
                    <span className="font-medium">{item.name}</span>
                  </motion.div>
                </Link>
              ) : (
                <motion.a
                  key={item.name}
                  href={item.href}
                  whileHover={{ x: 10 }}
                  onClick={() => setIsOpen(false)}
                  className="flex items-center space-x-3 text-dark hover:text-primary transition-colors p-3 rounded-xl hover:bg-light"
                >
                  <item.icon className="w-5 h-5" />
                  <span className="font-medium">{item.name}</span>
                </motion.a>
              )
            ))}

            <div className="border-t border-gray-200 pt-4 space-y-3">
              {isAuthenticated ? (
                <>
                  {/* User Info in Mobile */}
                  <div className="flex items-center space-x-3 p-3 bg-forest-50 rounded-xl">
                    <div className="w-12 h-12 rounded-full bg-gradient-to-br from-forest-500 to-forest-700 flex items-center justify-center text-white font-bold text-lg shadow-md">
                      {getUserInitials()}
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="font-semibold text-neutral-900 truncate">
                        {user?.name || "User"}
                      </p>
                      <p className="text-sm text-neutral-600 truncate">
                        {user?.email}
                      </p>
                    </div>
                  </div>

                  {/* Mobile Menu Items */}
                  <Link
                    to="/profile"
                    className="flex items-center space-x-3 p-3 rounded-xl hover:bg-neutral-50 transition-colors"
                    onClick={() => setIsOpen(false)}
                  >
                    <FiUser className="w-5 h-5 text-neutral-600" />
                    <span className="font-medium text-neutral-700">Hồ sơ của tôi</span>
                  </Link>

                  {/* Chat link for customer only */}
                  {user?.role === 'customer' && (
                    <Link
                      to="/chat"
                      className="flex items-center space-x-3 p-3 rounded-xl hover:bg-green-50 transition-colors"
                      onClick={() => setIsOpen(false)}
                    >
                      <FiMessageCircle className="w-5 h-5 text-green-600" />
                      <span className="font-medium text-green-700">Chat với Coach</span>
                    </Link>
                  )}

                  {/* Customer-specific mobile menu items */}
                  {user?.role === 'customer' && (
                    <>
                      <Link
                        to="/tracking"
                        className="flex items-center space-x-3 p-3 rounded-xl hover:bg-neutral-50 transition-colors"
                        onClick={() => setIsOpen(false)}
                      >
                        <FiHeart className="w-5 h-5 text-neutral-600" />
                        <span className="font-medium text-neutral-700">Tiến độ cai thuốc</span>
                      </Link>

                      <Link
                        to="/program/settings"
                        className="flex items-center space-x-3 p-3 rounded-xl hover:bg-neutral-50 transition-colors"
                        onClick={() => setIsOpen(false)}
                      >
                        <FiSettings className="w-5 h-5 text-neutral-600" />
                        <span className="font-medium text-neutral-700">Cài đặt chương trình</span>
                      </Link>
                    </>
                  )}

                  {/* Logout Button */}
                  <Button
                    variant="secondary"
                    size="sm"
                    className="w-full text-red-600 hover:bg-red-50 border-red-200"
                    onClick={handleLogout}
                  >
                    <FiLogOut className="w-4 h-4 mr-2" />
                    Đăng xuất
                  </Button>
                </>
              ) : (
                <>
                  <Button variant="secondary" size="sm" className="w-full" onClick={() => setAuthOpen(true)}>
                    <FiUser className="w-4 h-4 mr-2" />
                    Đăng Nhập
                  </Button>
                  <Button variant="primary" size="sm" className="w-full" onClick={() => setAuthOpen(true)}>
                    Bắt Đầu Ngay
                  </Button>
                </>
              )}
            </div>
          </div>
        </motion.div>
      </Container>
      <AuthModal open={authOpen} onClose={() => setAuthOpen(false)} />
    </motion.header>
  );
};

export default Header;
