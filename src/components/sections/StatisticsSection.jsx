/* eslint-disable no-unused-vars */
import React from 'react';
import { motion } from 'framer-motion';
import { 
  FiUsers, 
  FiTrendingUp, 
  FiDollarSign, 
  FiClock 
} from 'react-icons/fi';
import { Container, Card } from '../ui/index.jsx';
import { useInView, useCounter, useParallax } from '../../hooks/useParallax.jsx';

// Component riêng cho StatCard
const StatCard = ({ stat, index, isInView }) => {
  const counter = useCounter(stat.number, 2500, isInView);
  
  const itemVariants = {
    hidden: { 
      opacity: 0, 
      y: 50,
      scale: 0.9,
    },
    visible: {
      opacity: 1,
      y: 0,
      scale: 1,
      transition: {
        duration: 0.6,
        ease: "easeOut",
      },
    },
  };

  return (
    <motion.div variants={itemVariants}>
      <Card className="p-8 text-center group hover:scale-105 transition-all duration-300 bg-white/95 backdrop-blur-sm">
        {/* Icon */}
        <motion.div
          className={`w-16 h-16 ${stat.bgColor} ${stat.color} rounded-2xl flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform`}
          whileHover={{ rotate: 360 }}
          transition={{ duration: 0.6 }}
        >
          <stat.icon className="w-8 h-8" />
        </motion.div>

        {/* Number */}
        <motion.div className="mb-4">
          <span className={`text-4xl md:text-5xl font-black ${stat.color}`}>
            {counter.toLocaleString('vi-VN')}
          </span>
          <span className={`text-2xl md:text-3xl font-bold ${stat.color}`}>
            {stat.suffix}
          </span>
        </motion.div>

        {/* Label */}
        <h3 className="text-xl font-bold text-dark mb-3">
          {stat.label}
        </h3>

        {/* Description */}
        <p className="text-gray-600 text-sm leading-relaxed">
          {stat.description}
        </p>

        {/* Decorative Element */}
        <motion.div
          className={`w-12 h-1 ${stat.color.replace('text-', 'bg-')} rounded-full mx-auto mt-6`}
          initial={{ width: 0 }}
          whileInView={{ width: 48 }}
          transition={{ duration: 0.8, delay: index * 0.1 + 0.5 }}
        />
      </Card>
    </motion.div>
  );
};

const StatisticsSection = () => {
  const { isInView, ref } = useInView(0.3);
  const { offset } = useParallax(0.5);

  const statistics = [
    {
      id: 1,
      icon: FiUsers,
      number: 50000,
      suffix: '+',
      label: 'Người dùng tin tưởng',
      description: 'Cộng đồng lớn mạnh trên toàn quốc',
  color: 'text-primary-500',
  bgColor: 'bg-primary-50',
    },
    {
      id: 2,
      icon: FiTrendingUp,
      number: 78,
      suffix: '%',
      label: 'Tỷ lệ thành công sau 3 tháng',
      description: 'Hiệu quả được chứng minh khoa học',
  color: 'text-success',
  bgColor: 'bg-success/10',
    },
    {
      id: 3,
      icon: FiDollarSign,
      number: 15,
      suffix: ' triệu VNĐ',
      label: 'Tiết kiệm trung bình/năm',
      description: 'Chi phí thuốc lá và y tế giảm đáng kể',
  color: 'text-golden-500',
  bgColor: 'bg-golden-100',
    },
    {
      id: 4,
      icon: FiClock,
      number: 24,
      suffix: '/7',
      label: 'Hỗ trợ không ngừng nghỉ',
      description: 'AI Coach và chuyên gia luôn sẵn sàng',
  color: 'text-teal-500',
  bgColor: 'bg-teal-50',
    },
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
        delayChildren: 0.3,
      },
    },
  };

  return (
    <section id="statistics" className="relative py-20 overflow-hidden">
      {/* Animated Background */}
      <motion.div
  className="absolute inset-0"
        style={{
          background: `
            linear-gradient(135deg, rgba(47,82,51,0.85) 0%, rgba(118,147,130,0.75) 45%, rgba(230,190,138,0.65) 100%)
          `,
          transform: `translateY(${offset}px) scale(1.1)`,
        }}
      />

      {/* Background Mesh Pattern */}
      <div className="absolute inset-0 opacity-10">
        <motion.div
          className="w-full h-full"
          style={{
            backgroundImage: `
              radial-gradient(circle at 25% 25%, #ffffff 2px, transparent 2px),
              radial-gradient(circle at 75% 75%, #ffffff 2px, transparent 2px)
            `,
            backgroundSize: '60px 60px',
          }}
          animate={{
            backgroundPosition: ['0px 0px', '60px 60px'],
          }}
          transition={{
            duration: 20,
            ease: 'linear',
            repeat: Infinity,
          }}
        />
      </div>

      <Container className="relative z-10">
        {/* Section Header */}
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <motion.h2
            className="text-4xl md:text-5xl font-bold text-neutral-50 mb-6"
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            Con Số Nói Lên Tất Cả
          </motion.h2>
          <motion.p
            className="text-xl text-neutral-100/90 max-w-3xl mx-auto"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
          >
            Hàng nghìn người Việt Nam đã tin tưởng và thành công với SmokeFree. 
            Bạn cũng có thể làm được!
          </motion.p>
        </motion.div>

        {/* Statistics Cards */}
        <motion.div
          ref={ref}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
        >
          {statistics.map((stat, index) => (
            <StatCard key={stat.id} stat={stat} index={index} isInView={isInView} />
          ))}
        </motion.div>

        {/* Bottom CTA */}
        <motion.div
          className="text-center mt-16"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          viewport={{ once: true }}
        >
          <motion.p
            className="text-lg text-white/90 mb-6"
            whileInView={{ opacity: [0, 1] }}
            transition={{ duration: 1, delay: 0.8 }}
          >
            Gia nhập cộng đồng hàng chục nghìn người Việt đã thành công
          </motion.p>
          
          <motion.button
            className="bg-white text-primary font-bold py-4 px-8 rounded-xl hover:bg-white/90 transition-all duration-300 shadow-lg hover:shadow-xl transform hover:scale-105"
            whileHover={{ y: -2 }}
            whileTap={{ scale: 0.95 }}
          >
            Tham Gia Ngay - Miễn Phí
          </motion.button>
        </motion.div>
      </Container>

      {/* Floating Elements */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        {[...Array(6)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute w-4 h-4 bg-white/20 rounded-full"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
            }}
            animate={{
              y: [0, -30, 0],
              opacity: [0.2, 0.8, 0.2],
              scale: [1, 1.2, 1],
            }}
            transition={{
              duration: 4 + Math.random() * 4,
              repeat: Infinity,
              delay: Math.random() * 4,
              ease: "easeInOut",
            }}
          />
        ))}
      </div>
    </section>
  );
};

export default StatisticsSection;