import React, { useRef, useEffect, useState } from 'react';
import { SERVICES } from '../constants';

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

const ServicesSection: React.FC = () => {
  return (
    <section id="services" className="py-24 lg:py-40 bg-light-gray">
      <div className="container mx-auto px-6 text-center">
        <AnimatedSection>
            <h2 className="text-4xl lg:text-5xl font-extrabold text-brand-blue mb-4">
              Our Core Disciplines
            </h2>
            <p className="max-w-3xl mx-auto text-lg text-gray-600 mb-20">
              We provide an integrated suite of services designed to navigate every stage of the pharmaceutical commercialization journey, with a sharp focus on injectable critical care medicines.
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
              {SERVICES.map((service, index) => (
                <div key={index} 
                    className="group bg-white p-8 rounded-xl shadow-lg hover:shadow-2xl hover:-translate-y-3 transition-all duration-400 cursor-pointer"
                    style={{ animationDelay: `${index * 150}ms` }}>
                  <div className="flex justify-center mb-6 transform group-hover:scale-110 transition-transform duration-400">
                    {service.icon}
                  </div>
                  <h3 className="text-2xl font-bold text-brand-blue-dark mb-4">{service.title}</h3>
                  <p className="text-gray-600">{service.description}</p>
                </div>
              ))}
            </div>
        </AnimatedSection>
      </div>
    </section>
  );
};

export default ServicesSection;