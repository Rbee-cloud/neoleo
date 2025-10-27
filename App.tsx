import React from 'react';
import Header from './components/Header';
import HeroSection from './components/HeroSection';
import AboutUsSection from './components/AboutUsSection';
import ServicesSection from './components/ServicesSection';
import MarketFocusSection from './components/MarketFocusSection';
import TalentSection from './components/TalentSection';
import ImpactSection from './components/ImpactSection';
import TestimonialsSection from './components/TestimonialsSection';
import ContactSection from './components/ContactSection';
import Footer from './components/Footer';

const App: React.FC = () => {
  return (
    <div className="bg-white text-gray-800 font-exo overflow-x-hidden">
      <Header />
      <main>
        <HeroSection />
        <AboutUsSection />
        <ServicesSection />
        <MarketFocusSection />
        <TalentSection />
        <ImpactSection />
        <TestimonialsSection />
        <ContactSection />
      </main>
      <Footer />
    </div>
  );
};

export default App;