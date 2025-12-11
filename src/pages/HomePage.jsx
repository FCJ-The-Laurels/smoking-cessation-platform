import React from 'react';
import Header from '../components/layout/Header';
import Footer from '../components/layout/Footer';
import HeroSection from '../components/sections/HeroSection';
import FeatureHighlightsSection from '../components/sections/FeatureHighlightsSection';
import CoachCtaSection from '../components/sections/CoachCtaSection';
import BlogPreviewSection from '../components/sections/BlogPreviewSection';

const HomePage = () => {
  return (
    <div className="min-h-screen">
      <Header />
      <main>
        <HeroSection />
        <FeatureHighlightsSection />
        <CoachCtaSection />
        <BlogPreviewSection />
      </main>
      <Footer />
    </div>
  );
};

export default HomePage;