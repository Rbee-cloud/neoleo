import React, { useRef, useEffect, useState } from 'react';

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


const AboutUsSection: React.FC = () => {
  return (
    <section id="about" className="py-24 lg:py-40 bg-white">
      <div className="container mx-auto px-6">
        <AnimatedSection>
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
            <div className="relative">
              <div className="relative h-[28rem] rounded-xl shadow-2xl overflow-hidden">
                <img src="https://images.unsplash.com/photo-1542744095-291d1f67b221?q=80&w=1920&auto=format&fit=crop" alt="Modern collaborative workspace" className="w-full h-full object-cover" />
                <div className="absolute inset-0 bg-gradient-to-t from-brand-blue/40 to-transparent"></div>
              </div>
              <div className="absolute -bottom-8 -right-8 w-48 h-48 bg-brand-orange/10 rounded-full hidden lg:block"></div>
            </div>
            <div>
              <h2 className="text-4xl lg:text-5xl font-extrabold text-brand-blue mb-6">
                Pioneering Global Access for Over 25 Years.
              </h2>
              <p className="text-lg text-gray-600 mb-4 leading-relaxed">
                At LeoCytte, we don't just consult; we build bridges. For more than two decades, we've been the driving force behind successful market entries for leading pharmaceutical innovators. Our foundation is built on deep-seated integrity, radical collaboration, and a relentless pursuit of tailored solutions.
              </p>
              <p className="text-lg text-gray-600 leading-relaxed">
                Inspired by the strength and vision of a lion, we command a unique global perspective, especially in the nuanced markets of India, Latin America, and Europe. We empower our partners to transcend borders and bring critical medicines to patients who need them most.
              </p>
            </div>
          </div>
        </AnimatedSection>
      </div>
    </section>
  );
};

export default AboutUsSection;