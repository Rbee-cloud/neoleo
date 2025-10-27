import React, { useRef, useEffect, useState } from 'react';
import { TEAM_MEMBERS } from '../constants';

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


const TalentSection: React.FC = () => {
  return (
    <section id="team" className="py-24 lg:py-40 bg-light-gray">
      <div className="container mx-auto px-6">
        <AnimatedSection>
            <div className="text-center mb-20">
              <h2 className="text-4xl lg:text-5xl font-extrabold text-brand-blue mb-4">
                The Minds Behind Your Mission
              </h2>
              <p className="max-w-3xl mx-auto text-lg text-gray-600">
                Our team is a curated blend of seasoned industry veterans and regional specialists, united by a passion for advancing global health.
              </p>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
              {TEAM_MEMBERS.map((member, index) => (
                <div key={index} className="group bg-white rounded-xl shadow-lg overflow-hidden text-center transition-all duration-300 hover:shadow-2xl hover:-translate-y-2 relative">
                  <div className="relative h-96">
                    <img src={member.image} alt={member.name} className="w-full h-full object-cover object-top transition-all duration-500 group-hover:scale-110" />
                    <div className="absolute inset-0 bg-gradient-to-t from-dark-navy/80 via-dark-navy/40 to-transparent"></div>
                  </div>
                  <div className="absolute bottom-0 left-0 right-0 p-6 text-white text-left transform translate-y-1/2 group-hover:translate-y-0 transition-all duration-500 ease-in-out">
                    <div className="transform translate-y-1/2 group-hover:translate-y-0 transition-all duration-500 ease-in-out">
                        <h3 className="text-2xl font-bold">{member.name}</h3>
                        <p className="text-brand-orange font-semibold mb-4">{member.title}</p>
                    </div>
                    <div className="opacity-0 group-hover:opacity-100 transition-opacity duration-300 delay-200">
                        <p className="text-gray-300 text-sm">{member.bio}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
        </AnimatedSection>
      </div>
    </section>
  );
};

export default TalentSection;