import React, { useState, useEffect, useRef } from 'react';

import {  useReducedMotion, motion } from 'framer-motion';

import {
  FiCheck,
  FiArrowDown,
  FiPlay,
  FiUsers,
  FiShield,
  FiHeadphones
} from 'react-icons/fi';
import { Button, Container } from '../ui/index.jsx';
import { useParallax } from '../../hooks/useParallax.jsx';
import bgVideo from '../../video/background.mp4';

// Hero Section with bright healing ambient background
const HeroSection = () => {
  const { offset } = useParallax(0.25);
  const prefersReducedMotion = useReducedMotion();
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
  const [isVideoVisible, setIsVideoVisible] = useState(false);
  const sectionRef = useRef(null);

  useEffect(() => {
    if (prefersReducedMotion) return; // Skip interactive parallax
    const handleMouseMove = (e) => {
      setMousePos({
        x: (e.clientX / window.innerWidth - 0.5) * 30,
        y: (e.clientY / window.innerHeight - 0.5) * 30,
      });
    };
    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, [prefersReducedMotion]);

  // Lazy reveal video when hero enters viewport ~35%
  useEffect(() => {
    if (prefersReducedMotion) return; // do not bother when reduced motion
    const el = sectionRef.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setIsVideoVisible(true);
            obs.disconnect();
          }
        });
      },
      { threshold: 0.35 }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, [prefersReducedMotion]);

  const trustIndicators = [
    { icon: FiUsers, text: 'AI Coaching 24/7' },
    { icon: FiShield, text: 'Chuyên gia hỗ trợ' },
    { icon: FiHeadphones, text: 'Cộng đồng 10K+' },
  ];

  const backgroundVariants = prefersReducedMotion
    ? undefined
    : {
        animate: {
          backgroundPosition: ['0% 0%', '100% 100%'],
          transition: {
            duration: 22,
            ease: 'linear',
            repeat: Infinity,
            repeatType: 'reverse',
          },
        },
      };

  const floatingVariants = prefersReducedMotion
    ? undefined
    : {
        animate: {
          y: [0, -18, 0],
          transition: {
            duration: 7,
            ease: 'easeInOut',
            repeat: Infinity,
          },
        },
      };

  const TrustBadges = ({ trustIndicators, prefersReducedMotion, floatingVariants }) => (
    <motion.ul
      className="flex flex-wrap justify-center gap-5 md:gap-7"
      initial={{ opacity: 0, y: prefersReducedMotion ? 0 : 24 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8, delay: 0.95 }}
      aria-label="Điểm tin cậy"
    >
      {trustIndicators.map((indicator, index) => (
        <motion.li
          key={indicator.text}
          className="flex items-center gap-2 px-4 py-2 rounded-full backdrop-blur-md bg-white/70 border border-white/80 shadow-sm"
          whileHover={prefersReducedMotion ? undefined : { scale: 1.05, y: -2 }}
          variants={floatingVariants}
          animate="animate"
          transition={{ delay: index * 0.15 }}
          role="listitem"
        >
          <FiCheck className="w-5 h-5 md:w-6 md:h-6 text-forest-600" />
          <indicator.icon className="w-5 h-5 md:w-6 md:h-6 text-teal-600" />
          <span className="text-sm md:text-base font-medium text-forest-700 whitespace-nowrap">
            {indicator.text}
          </span>
          {!prefersReducedMotion && (
            <span className="w-2 h-2 rounded-full bg-golden-400 animate-pulse ml-0.5" aria-hidden="true" />
          )}
        </motion.li>
      ))}
    </motion.ul>
  );

  return (
    <section
      id="home"
      ref={sectionRef}
      className="relative min-h-screen flex items-center justify-center overflow-hidden bg-gradient-to-br from-forest-50 via-primary-50 to-mint-100 text-neutral-800"
    >
      {/* Background Video (disabled if prefers reduced motion) */}
      {!prefersReducedMotion && isVideoVisible && (
        <div className="absolute inset-0 pointer-events-none select-none" aria-hidden="true">
          <video
            className="absolute inset-0 w-full h-full object-cover"
            autoPlay
            playsInline
            muted
            loop
            preload="metadata"
            poster="/poster.jpg"
          >
            <source src={bgVideo} type="video/mp4" />
          </video>
          {/* Multi-layer readability system: gradient wash + radial vignette */}
          <div className="absolute inset-0 bg-gradient-to-b from-white/65 via-white/45 to-white/15" />
          <div
            className="absolute inset-0"
            style={{
              background:
                'radial-gradient(circle at 50% 42%, rgba(255,255,255,0) 0%, rgba(255,255,255,0.55) 68%, rgba(255,255,255,0.7) 100%)'
            }}
          />
        </div>
      )}
      {/* Radial Ambient Layers */}
      <motion.div
        className="absolute inset-0 opacity-70"
        style={{
          background: `
            radial-gradient(circle at 22% 35%, rgba(79,133,85,0.18), transparent 60%),
            radial-gradient(circle at 78% 55%, rgba(235,195,137,0.20), transparent 65%),
            radial-gradient(circle at 50% 85%, rgba(178,194,182,0.25), transparent 60%)
          `,
          transform: `translateY(${offset}px)`,
        }}
        variants={backgroundVariants}
        animate="animate"
        aria-hidden="true"
      />

      {/* Optional subtle texture placeholder (can swap to noise PNG later) */}
      <div
        className="absolute inset-0 pointer-events-none mix-blend-overlay"
        style={{
          background:
            'linear-gradient(to top, rgba(255,255,255,0.35), rgba(255,255,255,0))',
        }}
        aria-hidden="true"
      />

      {/* Floating Particles (skip if reduced motion) */}
      {!prefersReducedMotion && (
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          {[...Array(18)].map((_, i) => (
            <motion.div
              key={i}
              className="absolute w-2 h-2 rounded-full bg-forest-200/40"
              initial={{
                x: Math.random() * window.innerWidth,
                y: Math.random() * window.innerHeight,
                opacity: 0.3 + Math.random() * 0.4,
              }}
              animate={{
                y: -120,
                x: Math.random() * window.innerWidth,
                opacity: [0.2, 0.5, 0.2],
              }}
              transition={{
                duration: 14 + Math.random() * 8,
                repeat: Infinity,
                ease: 'linear',
                delay: Math.random() * 10,
              }}
              aria-hidden="true"
            />
          ))}
        </div>
      )}

      {/* Content */}
      <Container className="relative z-10 text-center">
        <motion.div
          initial={{ opacity: 0, y: prefersReducedMotion ? 0 : 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.15 }}
          style={
            prefersReducedMotion
              ? undefined
              : { transform: `translate(${mousePos.x * 0.35}px, ${mousePos.y * 0.35}px)` }
          }
        >
          {/* Main Heading */}
          <motion.h1
            className="font-black mb-6 tracking-tight text-[clamp(2.25rem,4.5vw,4.2rem)] text-balance heading-tight drop-shadow-[0_2px_3px_rgba(0,0,0,0.18)]"
            initial={{ opacity: 0, y: prefersReducedMotion ? 0 : 28 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.35 }}
          >
            Hành Trình Tự Do Từ Thuốc Lá{' '}
            <motion.span
              className="bg-gradient-to-r from-forest-600 via-forest-500 to-teal-600 bg-[length:220%_100%] bg-clip-text text-transparent [text-shadow:0_1px_0_rgba(255,255,255,0.3)]"
              animate={prefersReducedMotion ? undefined : { backgroundPosition: ['0% 50%', '100% 50%', '0% 50%'] }}
              transition={prefersReducedMotion ? undefined : { duration: 3, repeat: Infinity, ease: 'easeInOut' }}
            >
              Bắt Đầu Hôm Nay
            </motion.span>
          </motion.h1>

          {/* Subheading */}
          <motion.p
            className="max-w-3xl mx-auto leading-relaxed text-[clamp(1.1rem,1.6vw,1.5rem)] text-neutral-700 subheading-balance"
            initial={{ opacity: 0, y: prefersReducedMotion ? 0 : 26 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.55 }}
          >
            Cùng <span className="font-bold text-golden-600">50,000+</span> người Việt đã thành công thoát khỏi thuốc lá và tìm lại sức khỏe, tự tin và hạnh phúc
          </motion.p>

          {/* CTA Buttons */}
          <motion.div
            className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-10 mt-6"
            initial={{ opacity: 0, y: prefersReducedMotion ? 0 : 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.75 }}
          >
            <div className="flex flex-col items-center gap-2">
              <Button
                variant="forest"
                size="xl"
                className="group relative overflow-hidden font-semibold shadow-md hover:shadow-lg focus-visible:ring-2 focus-visible:ring-forest-400/50 before:absolute before:inset-0 before:rounded-xl before:ring-1 before:ring-forest-400/30"
                data-cta="hero-primary"
              >
                <span className="relative z-10 flex items-center">
                  Bắt Đầu Miễn Phí Ngay
                  <motion.div
                    className="ml-2"
                    animate={prefersReducedMotion ? undefined : { x: [0, 6, 0] }}
                    transition={prefersReducedMotion ? undefined : { duration: 2.2, repeat: Infinity }}
                  >
                    →
                  </motion.div>
                </span>
                {!prefersReducedMotion && (
                  <span className="absolute inset-0 -translate-x-full group-hover:translate-x-full transition-transform duration-[1100ms] ease-out bg-gradient-to-r from-transparent via-forest-200/25 to-transparent" />
                )}
              </Button>
              <p className="text-xs text-neutral-500">Miễn phí · Không cần thẻ</p>
            </div>

            <Button
              variant="ghost"
              size="xl"
              className="group border-forest-300 text-forest-700 hover:bg-forest-50 hover:text-forest-800 focus-visible:ring-2 focus-visible:ring-forest-400/40"
              data-cta="hero-secondary-video"
            >
              <FiPlay className="w-5 h-5 mr-2 group-hover:scale-110 transition-transform" />
              Xem Video Giới Thiệu
            </Button>
          </motion.div>

          {/* Trust Indicators */}
          <TrustBadges
            trustIndicators={trustIndicators}
            prefersReducedMotion={prefersReducedMotion}
            floatingVariants={floatingVariants}
          />
        </motion.div>
      </Container>

      {/* Scroll Indicator */}
      <motion.button
        type="button"
        aria-label="Cuộn xuống thống kê"
        className="group absolute bottom-6 md:bottom-8 left-1/2 -translate-x-1/2 z-20 flex flex-col items-center text-forest-600 hover:text-forest-800 focus:outline-none focus-visible:ring-2 focus-visible:ring-golden-500/60 rounded-full"
        initial={{ opacity: 0, y: prefersReducedMotion ? 0 : 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1.4, duration: 0.6 }}
        onClick={() => {
          document.getElementById('statistics')?.scrollIntoView({ behavior: 'smooth' });
        }}
      >
        <motion.span
          animate={prefersReducedMotion ? undefined : { y: [0, 8, 0] }}
          transition={prefersReducedMotion ? undefined : { duration: 2.2, repeat: Infinity }}
        >
          <FiArrowDown className="w-6 h-6 mx-auto" />
        </motion.span>
        <span className="text-xs mt-2 tracking-wide uppercase font-medium opacity-0 group-hover:opacity-100 transition-opacity duration-300">
          Scroll
        </span>
      </motion.button>

      {/* Bottom Wave (light subtle) */}
      <div className="absolute bottom-0 left-0 right-0">
        <svg
          viewBox="0 0 1440 120"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="w-full h-auto text-primary-100"
        >
          {prefersReducedMotion ? (
            // Static path khi user prefer reduced motion
            <path
              d="M0,64L48,69.3C96,75,192,85,288,80C384,75,480,53,576,48C672,43,768,53,864,69.3C960,85,1056,107,1152,112C1248,117,1344,107,1392,101.3L1440,96L1440,120L1392,120C1344,120,1248,120,1152,120C1056,120,960,120,864,120C768,120,672,120,576,120C480,120,384,120,288,120C192,120,96,120,48,120L0,120Z"
              fill="currentColor"
            />
          ) : (
            // Animated path
            <motion.path
              fill="currentColor"
              initial={{
                d: 'M0,64L48,69.3C96,75,192,85,288,80C384,75,480,53,576,48C672,43,768,53,864,69.3C960,85,1056,107,1152,112C1248,117,1344,107,1392,101.3L1440,96L1440,120L1392,120C1344,120,1248,120,1152,120C1056,120,960,120,864,120C768,120,672,120,576,120C480,120,384,120,288,120C192,120,96,120,48,120L0,120Z'
              }}
              animate={{
                d: [
                  'M0,64L48,69.3C96,75,192,85,288,80C384,75,480,53,576,48C672,43,768,53,864,69.3C960,85,1056,107,1152,112C1248,117,1344,107,1392,101.3L1440,96L1440,120L1392,120C1344,120,1248,120,1152,120C1056,120,960,120,864,120C768,120,672,120,576,120C480,120,384,120,288,120C192,120,96,120,48,120L0,120Z',
                  'M0,96L48,85.3C96,75,192,53,288,58.7C384,64,480,96,576,106.7C672,117,768,107,864,90.7C960,75,1056,53,1152,48C1248,43,1344,53,1392,58.7L1440,64L1440,120L1392,120C1344,120,1248,120,1152,120C1056,120,960,120,864,120C768,120,672,120,576,120C480,120,384,120,288,120C192,120,96,120,48,120L0,120Z',
                  'M0,64L48,69.3C96,75,192,85,288,80C384,75,480,53,576,48C672,43,768,53,864,69.3C960,85,1056,107,1152,112C1248,117,1344,107,1392,101.3L1440,96L1440,120L1392,120C1344,120,1248,120,1152,120C1056,120,960,120,864,120C768,120,672,120,576,120C480,120,384,120,288,120C192,120,96,120,48,120L0,120Z'
                ],
              }}
              transition={{ duration: 9, repeat: Infinity, ease: 'easeInOut' }}
            />
          )}
        </svg>
      </div>
    </section>
  );
};

export default HeroSection;