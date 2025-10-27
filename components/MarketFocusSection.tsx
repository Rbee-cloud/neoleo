import React, { useState, useRef, useEffect } from 'react';
import { MARKETS } from '../constants';

const AnimatedSection: React.FC<{children: React.ReactNode}> = ({ children }) => {
  const [isVisible, setIsVisible] = useState(false);
  const domRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(entries => {
      if (entries[0].isIntersecting) {
        setIsVisible(true);
        observer.unobserve(domRef.current!);
      }
    });
    observer.observe(domRef.current!);
    return () => observer.disconnect();
  }, []);

  return <div ref={domRef} className={`animated-section ${isVisible ? 'is-visible' : ''}`}>{children}</div>;
}


const MarketFocusSection: React.FC = () => {
  const [activeMarket, setActiveMarket] = useState(MARKETS[0]);
  const [isTransitioning, setIsTransitioning] = useState(false);

  const handleMarketClick = (market: typeof MARKETS[0]) => {
    if (market.name === activeMarket.name) return;
    setIsTransitioning(true);
    setTimeout(() => {
        setActiveMarket(market);
        setIsTransitioning(false);
    }, 300);
  };

  return (
    <section id="markets" className="py-24 lg:py-40 bg-white">
      <div className="container mx-auto px-6">
        <AnimatedSection>
            <div className="text-center mb-20">
              <h2 className="text-4xl lg:text-5xl font-extrabold text-brand-blue mb-4">
                Global Reach, Local Expertise
              </h2>
              <p className="max-w-3xl mx-auto text-lg text-gray-600">
                Our strategic focus on these key growth markets allows us to provide unparalleled, on-the-ground intelligence and execution.
              </p>
            </div>
            <div className="flex flex-col lg:flex-row gap-8 lg:gap-0 bg-white rounded-2xl shadow-2xl overflow-hidden min-h-[500px]">
              <div className="flex lg:flex-col justify-start p-6 lg:p-8 border-b-2 lg:border-b-0 lg:border-r-2 border-gray-100 space-x-2 lg:space-x-0 lg:space-y-2 overflow-x-auto">
                {MARKETS.map((market) => (
                  <button
                    key={market.name}
                    onClick={() => handleMarketClick(market)}
                    className={`flex-shrink-0 w-full text-left font-bold text-xl p-5 rounded-lg transition-all duration-300 transform ${activeMarket.name === market.name ? 'bg-brand-orange text-white scale-105 shadow-lg' : 'text-gray-500 hover:bg-gray-100 hover:text-brand-blue'}`}
                  >
                    {market.name}
                  </button>
                ))}
              </div>
              <div className="flex-1 grid grid-cols-1 md:grid-cols-2 items-center">
                  <div className={`p-8 lg:p-12 transition-opacity duration-300 ${isTransitioning ? 'opacity-0' : 'opacity-100'}`}>
                    <h3 className="text-4xl font-bold text-brand-blue-dark mb-4">{activeMarket.name}</h3>
                    <p className="text-gray-600 text-lg leading-relaxed">{activeMarket.description}</p>
                  </div>
                  <div className="relative h-64 md:h-full w-full overflow-hidden">
                    {MARKETS.map(market => (
                        <img 
                            key={market.name} 
                            src={market.image} 
                            alt={`Market focus on ${market.name}`} 
                            className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-500 ease-in-out ${activeMarket.name === market.name ? 'opacity-100 scale-100' : 'opacity-0 scale-110'}`} />
                    ))}
                  </div>
              </div>
            </div>
        </AnimatedSection>
      </div>
    </section>
  );
};

export default MarketFocusSection;