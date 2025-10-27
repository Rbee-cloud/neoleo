import React, { useState, useEffect, useRef } from 'react';
import { IMPACT_STATS } from '../constants';

const CountUp: React.FC<{ end: number; duration: number; isVisible: boolean }> = ({ end, duration, isVisible }) => {
  const [count, setCount] = useState(0);
  const ref = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    if (!isVisible) return;
    
    let start = 0;
    const finalEnd = parseInt(String(end).replace(/,/g, ''));
    if (start === finalEnd) return;

    const totalFrames = Math.round(duration / (1000 / 60));
    const increment = finalEnd / totalFrames;

    let currentFrame = 0;
    const counter = setInterval(() => {
      start += increment;
      currentFrame++;
      if (start >= finalEnd) {
        setCount(finalEnd);
        clearInterval(counter);
      } else {
        setCount(Math.ceil(start));
      }
    }, 1000 / 60);

    return () => clearInterval(counter);
  }, [end, duration, isVisible]);

  return <span ref={ref}>{count.toLocaleString()}</span>;
};


const ImpactSection: React.FC = () => {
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

  return (
    <section 
        className="py-24 lg:py-32 bg-gradient-to-br from-dark-navy to-brand-blue text-white relative"
        style={{backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%239C92AC' fill-opacity='0.05'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`}}>
      <div className="container mx-auto px-6" ref={domRef}>
        <div className="text-center mb-16">
          <h2 className="text-4xl lg:text-5xl font-extrabold">
            Our Global Impact in Numbers
          </h2>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-8 text-center">
          {IMPACT_STATS.map((stat, index) => (
            <div key={index} className="p-4">
              <span className="block text-6xl lg:text-7xl font-black text-brand-orange drop-shadow-lg">
                <CountUp end={parseInt(stat.value)} duration={2000} isVisible={isVisible} />
                {index === 0 ? '+' : (index === 3 ? 'B+' : '')}
              </span>
              <span className="block mt-2 text-lg font-semibold text-gray-300">{stat.label}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ImpactSection;