import React from 'react';

const HeroSection: React.FC = () => {
  return (
    <section id="home" className="relative h-screen min-h-[700px] flex items-center justify-center text-white overflow-hidden">
      <div
        className="absolute inset-0 bg-cover bg-center animate-[scale_15s_ease-in-out_infinite_alternate]"
        style={{ backgroundImage: 'url(https://images.unsplash.com/photo-1581093450021-4a7360e9a118?q=80&w=1920&auto=format&fit=crop)' }}
      ></div>
      <div className="absolute inset-0 bg-gradient-to-br from-dark-navy/80 via-brand-blue/70 to-sky-600/60"></div>
      <div className="relative z-10 text-center px-6">
        <div className="animate-[fade-in-up_1s_ease-out_forwards]">
            <h1 className="text-5xl md:text-7xl lg:text-8xl font-extrabold tracking-tight mb-4 drop-shadow-2xl">
              Shaping Pharma Success,
            </h1>
            <h1 className="text-5xl md:text-7xl lg:text-8xl font-extrabold tracking-tight mb-6 text-brand-orange drop-shadow-2xl">
              Worldwide.
            </h1>
        </div>
        <div className="animate-[fade-in-up_1s_ease-out_1s_forwards] opacity-0">
            <p className="max-w-4xl mx-auto text-lg md:text-xl font-light mb-10 text-gray-200 drop-shadow-lg">
              LeoCytte is your strategic partner in navigating the complexities of the global pharmaceutical landscape. We specialize in launching injectable and critical care products into high-growth international markets.
            </p>
            <a
              href="#services"
              className="inline-block bg-brand-orange text-white font-bold text-lg py-4 px-12 rounded-full hover:bg-brand-orange-dark transition-all duration-300 transform hover:scale-110 shadow-xl"
            >
              Discover Our Expertise
            </a>
        </div>
      </div>
      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 animate-bounce">
        <svg className="w-8 h-8 text-white/50" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
        </svg>
      </div>
    </section>
  );
};

export default HeroSection;