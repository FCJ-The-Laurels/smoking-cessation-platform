import React from 'react';
import { motion } from 'framer-motion';
import { 
  FiFacebook, 
  FiYoutube, 
  FiMail, 
  FiPhone, 
  FiMapPin,
  FiHeart
} from 'react-icons/fi';
import { Container } from '../ui';

const Footer = () => {
  const productLinks = [
    { name: 'Gói Basic', href: '#basic' },
    { name: 'Gói Premium', href: '#premium' },
    { name: 'Gói VIP', href: '#vip' },
    { name: 'Thiết Bị IoT', href: '#iot' },
  ];

  const resourceLinks = [
    { name: 'Blog', href: '#blog' },
    { name: 'Hướng Dẫn Cai Nghiện', href: '#guide' },
    { name: 'FAQs', href: '#faq' },
    { name: 'Nghiên Cứu Khoa Học', href: '#research' },
  ];

  const legalLinks = [
    { name: 'Điều Khoản Sử Dụng', href: '#terms' },
    { name: 'Chính Sách Bảo Mật', href: '#privacy' },
    { name: 'Chính Sách Hoàn Tiền', href: '#refund' },
    { name: 'Sitemap', href: '#sitemap' },
  ];

  const socialLinks = [
    { name: 'Facebook', icon: FiFacebook, href: '#facebook', color: 'hover:text-blue-600' },
    { name: 'YouTube', icon: FiYoutube, href: '#youtube', color: 'hover:text-red-600' },
    { name: 'Zalo', icon: FiMail, href: '#zalo', color: 'hover:text-blue-500' },
  ];

  return (
    <footer className="bg-dark text-white relative overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute top-10 left-10 w-20 h-20 border-2 border-white rounded-full"></div>
        <div className="absolute top-32 right-20 w-16 h-16 border-2 border-white rounded-full"></div>
        <div className="absolute bottom-20 left-1/4 w-12 h-12 border-2 border-white rounded-full"></div>
        <div className="absolute bottom-40 right-1/3 w-24 h-24 border-2 border-white rounded-full"></div>
      </div>

      <Container className="relative">
        {/* Main Footer Content */}
        <div className="py-16 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Company Info */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="space-y-6"
          >
            <div className="flex items-center space-x-3">
              <div className="w-12 h-12 bg-gradient-to-br from-primary to-secondary rounded-xl flex items-center justify-center">
                <span className="text-white font-bold text-2xl">🚭</span>
              </div>
              <div>
                <h3 className="text-2xl font-bold">SmokeFree</h3>
                <p className="text-gray-400 text-sm">Hành trình tự do từ thuốc lá</p>
              </div>
            </div>
            
            <p className="text-gray-300 leading-relaxed">
              Nền tảng hỗ trợ cai nghiện thuốc lá với công nghệ AI và cộng đồng hỗ trợ 24/7. 
              Cùng hàng nghìn người Việt Nam đã thành công tìm lại sức khỏe và tự do.
            </p>

            <div className="flex space-x-4">
              {socialLinks.map((social) => (
                <motion.a
                  key={social.name}
                  href={social.href}
                  whileHover={{ scale: 1.2, y: -2 }}
                  whileTap={{ scale: 0.95 }}
                  className={`w-10 h-10 bg-white/10 rounded-lg flex items-center justify-center transition-colors ${social.color}`}
                >
                  <social.icon className="w-5 h-5" />
                </motion.a>
              ))}
            </div>
          </motion.div>

          {/* Products */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="space-y-6"
          >
            <h4 className="text-lg font-semibold">Sản Phẩm</h4>
            <ul className="space-y-3">
              {productLinks.map((link) => (
                <li key={link.name}>
                  <motion.a
                    href={link.href}
                    whileHover={{ x: 5 }}
                    className="text-gray-300 hover:text-primary transition-colors"
                  >
                    {link.name}
                  </motion.a>
                </li>
              ))}
            </ul>
          </motion.div>

          {/* Resources */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="space-y-6"
          >
            <h4 className="text-lg font-semibold">Tài Nguyên</h4>
            <ul className="space-y-3">
              {resourceLinks.map((link) => (
                <li key={link.name}>
                  <motion.a
                    href={link.href}
                    whileHover={{ x: 5 }}
                    className="text-gray-300 hover:text-primary transition-colors"
                  >
                    {link.name}
                  </motion.a>
                </li>
              ))}
            </ul>
          </motion.div>

          {/* Contact */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="space-y-6"
          >
            <h4 className="text-lg font-semibold">Liên Hệ</h4>
            <div className="space-y-4">
              <div className="flex items-center space-x-3">
                <FiMail className="w-5 h-5 text-primary" />
                <a 
                  href="mailto:support@smokefree.vn" 
                  className="text-gray-300 hover:text-primary transition-colors"
                >
                  support@smokefree.vn
                </a>
              </div>
              
              <div className="flex items-center space-x-3">
                <FiPhone className="w-5 h-5 text-primary" />
                <a 
                  href="tel:1800-5588" 
                  className="text-gray-300 hover:text-primary transition-colors"
                >
                  1800-5588 (Miễn phí)
                </a>
              </div>
              
              <div className="flex items-start space-x-3">
                <FiMapPin className="w-5 h-5 text-primary mt-0.5" />
                <p className="text-gray-300">
                  Tầng 12, Tòa nhà FPT<br />
                  17 Duy Tân, Cầu Giấy, Hà Nội
                </p>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Bottom Bar */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="border-t border-gray-700 py-8"
        >
          <div className="flex flex-col md:flex-row items-center justify-between space-y-4 md:space-y-0">
            <div className="flex items-center space-x-2 text-gray-400">
              <span>© 2025 SmokeFree Vietnam.</span>
              <span>Được phát triển với</span>
              <FiHeart className="w-4 h-4 text-red-500" />
              <span>tại Việt Nam</span>
            </div>
            
            <div className="flex flex-wrap items-center space-x-6 text-sm">
              {legalLinks.map((link) => (
                <motion.a
                  key={link.name}
                  href={link.href}
                  whileHover={{ y: -2 }}
                  className="text-gray-400 hover:text-primary transition-colors"
                >
                  {link.name}
                </motion.a>
              ))}
            </div>
          </div>
        </motion.div>
      </Container>
    </footer>
  );
};

export default Footer;