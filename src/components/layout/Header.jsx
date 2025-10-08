import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";
import {
  FiMenu,
  FiX,
  FiHome,
  FiTrendingUp,
  FiUsers,
  FiMessageCircle,
  FiUser,
} from "react-icons/fi";
import { Button, Container } from "../ui/index.jsx";
import AuthModal from "./AuthModal.jsx";

const Header = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [authOpen, setAuthOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navItems = [
    { name: "Trang Chủ", href: "#home", icon: FiHome },
    { name: "Lộ Trình", href: "#how-it-works", icon: FiTrendingUp },
    { name: "Cộng Đồng", href: "#testimonials", icon: FiUsers },
    { name: "Hỗ Trợ", href: "#support", icon: FiMessageCircle },
  ];

  return (
    <motion.header
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? "bg-white/95 backdrop-blur-md shadow-lg border-b border-neutral-200/60"
          : "bg-transparent"
      }`}
    >
      <Container>
        <div className="flex items-center justify-between py-4">
          {/* Logo Only (no frame) */}
          <motion.a
            href="#home"
            whileHover={{ scale: 1.08 }}
            className="flex items-center group"
            aria-label="Trang chủ"
          >
            <img
              src="/src/assets/logo.png"
              alt="SmokeFree"
              className="h-14 md:h-16 w-auto object-contain drop-shadow-[0_3px_8px_rgba(0,0,0,0.18)] select-none pointer-events-none transition-all"
              draggable="false"
              loading="lazy"
            />
            <span className="sr-only">SmokeFree - Ứng dụng hỗ trợ cai thuốc lá</span>
          </motion.a>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center space-x-8">
            {navItems.map((item) => (
              <motion.a
                key={item.name}
                href={item.href}
                whileHover={{ y: -2 }}
                className={`relative flex items-center space-x-1 font-medium transition-colors after:absolute after:left-1/2 after:-bottom-1 after:h-[2px] after:w-0 after:-translate-x-1/2 after:rounded-full after:bg-forest-600 after:transition-all after:duration-300 hover:after:w-7 focus-visible:after:w-7 focus:outline-none ${
                  scrolled
                    ? "text-neutral-800 hover:text-forest-700"
                    : "text-white hover:text-forest-200"
                }`}
              >
                <item.icon className="w-4 h-4" />
                <span>{item.name}</span>
              </motion.a>
            ))}
          </nav>

          {/* CTA Buttons */}
          <div className="hidden md:flex items-center space-x-4">
            <Button variant="ghost" size="sm" onClick={() => setAuthOpen(true)}>
              <FiUser className="w-4 h-4 mr-2" />
              Đăng Nhập
            </Button>
            <Button variant="primary" size="sm">
              Bắt Đầu Ngay
            </Button>
          </div>

          {/* Mobile Menu Button */}
          <motion.button
            whileTap={{ scale: 0.95 }}
            onClick={() => setIsOpen(!isOpen)}
            className={`md:hidden p-2 rounded-lg ${
              scrolled ? "text-dark" : "text-white"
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
            ))}

            <div className="border-t border-gray-200 pt-4 space-y-3">
              <Button variant="secondary" size="sm" className="w-full" onClick={() => setAuthOpen(true)}>
                <FiUser className="w-4 h-4 mr-2" />
                Đăng Nhập
              </Button>
              <Button variant="primary" size="sm" className="w-full">
                Bắt Đầu Ngay
              </Button>
            </div>
          </div>
        </motion.div>
      </Container>
      <AuthModal open={authOpen} onClose={() => setAuthOpen(false)} />
    </motion.header>
  );
};

export default Header;
