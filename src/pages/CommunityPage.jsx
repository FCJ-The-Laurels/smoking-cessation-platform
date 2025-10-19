import React from 'react';
import Header from '../components/layout/Header';
import Footer from '../components/layout/Footer';
import CommunitySection from '../components/sections/CommunitySection';

const CommunityPage = () => {
  return (
    <div className="min-h-screen bg-dark text-neutral-50">
      <Header solidOnLoad={true} />
      <main>
        <CommunitySection />
      </main>
      <Footer />
    </div>
  );
};

export default CommunityPage;


