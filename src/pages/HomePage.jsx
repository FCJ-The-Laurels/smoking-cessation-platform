import React from 'react';
import Header from '../components/layout/Header';
import Footer from '../components/layout/Footer';
import HeroSection from '../components/sections/HeroSection';
import StatisticsSection from '../components/sections/StatisticsSection';

const HomePage = () => {
  return (
    <div className="min-h-screen">
      <Header />
      <main>
        <HeroSection />
        <StatisticsSection />
      </main>
      <Footer />
    </div>
  );
};

export default HomePage;