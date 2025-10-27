import React, { useState, useEffect } from 'react';
import { NAV_LINKS } from '../constants';

const Header: React.FC = () => {
  const [isMobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${isScrolled ? 'bg-white/80 backdrop-blur-lg shadow-xl' : 'bg-transparent'}`}>
      <div className="container mx-auto px-6 py-4 flex justify-between items-center">
        <a href="#home" className={`text-3xl font-bold tracking-wider transition-colors ${isScrolled ? 'text-brand-blue' : 'text-white'}`}>
          LeoCytte
        </a>
        <nav className="hidden lg:flex items-center space-x-10">
          {NAV_LINKS.map((link) => (
            <a key={link.name} href={link.href} className={`relative font-medium group transition-colors ${isScrolled ? 'text-gray-600 hover:text-brand-orange' : 'text-white/80 hover:text-white'}`}>
              {link.name}
              <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-brand-orange group-hover:w-full transition-all duration-300"></span>
            </a>
          ))}
        </nav>
        <a href="#contact" className="hidden lg:block bg-brand-orange text-white font-bold py-2 px-6 rounded-full hover:bg-brand-orange-dark transition-all duration-300 transform hover:scale-105 shadow-lg">
          Get in Touch
        </a>
        <div className="lg:hidden">
          <button onClick={() => setMobileMenuOpen(!isMobileMenuOpen)} className={`${isScrolled ? 'text-brand-blue' : 'text-white'} focus:outline-none`}>
            <svg className="h-7 w-7" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              {isMobileMenuOpen ? (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              ) : (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16m-7 6h7" />
              )}
            </svg>
          </button>
        </div>
      </div>
      {isMobileMenuOpen && (
        <div className="lg:hidden bg-white/95 backdrop-blur-lg py-4 shadow-xl">
          <nav className="flex flex-col items-center space-y-6">
            {NAV_LINKS.map((link) => (
              <a key={link.name} href={link.href} onClick={() => setMobileMenuOpen(false)} className="text-gray-700 hover:text-brand-orange transition-colors duration-300 font-medium text-lg">
                {link.name}
              </a>
            ))}
            <a href="#contact" onClick={() => setMobileMenuOpen(false)} className="bg-brand-orange text-white font-bold py-3 px-8 rounded-full hover:bg-brand-orange-dark transition-all duration-300 transform hover:scale-105">
                Get in Touch
            </a>
          </nav>
        </div>
      )}
    </header>
  );
};

export default Header;