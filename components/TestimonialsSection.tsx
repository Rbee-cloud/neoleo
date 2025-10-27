import React, { useState, useRef, useEffect } from 'react';
import { TESTIMONIALS } from '../constants';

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


const TestimonialsSection: React.FC = () => {
  const [currentIndex, setCurrentIndex] = useState(0);

  const nextTestimonial = () => {
    setCurrentIndex((prevIndex) => (prevIndex + 1) % TESTIMONIALS.length);
  };

  const prevTestimonial = () => {
    setCurrentIndex((prevIndex) => (prevIndex - 1 + TESTIMONIALS.length) % TESTIMONIALS.length);
  };

  return (
    <section className="py-24 lg:py-40 bg-light-gray">
      <div className="container mx-auto px-6">
        <AnimatedSection>
            <div className="text-center mb-16">
              <h2 className="text-4xl lg:text-5xl font-extrabold text-brand-blue mb-4">
                Success Stories from Our Partners
              </h2>
              <p className="max-w-3xl mx-auto text-lg text-gray-600">
                We measure our success by the success of our clients. Here's what they have to say about our partnership.
              </p>
            </div>
            <div className="relative max-w-4xl mx-auto">
              <div className="overflow-hidden relative h-80">
                {TESTIMONIALS.map((testimonial, index) => (
                    <div key={index} className="absolute inset-0 transition-opacity duration-500 ease-in-out" style={{ opacity: index === currentIndex ? 1 : 0 }}>
                        <div className="bg-white p-10 rounded-xl shadow-xl flex flex-col h-full text-center">
                            <svg className="w-12 h-12 text-brand-orange mb-4 mx-auto" fill="currentColor" viewBox="0 0 32 32" aria-hidden="true">
                                <path d="M9.352 4C4.456 4 1 7.456 1 12.352 1 17.248 4.456 21 9.352 21c1.6 0 2.4-1.2 2.4-2.4 0-1.2-1.2-2.4-2.4-2.4-1.2 0-1.2-1.2-1.2-2.4 0-2.048 2.048-4.448 4.448-4.448h2.4v-4.8c0-4.8-2.4-4.8-4.8-4.8zm14.4 0c-4.896 0-8.352 3.456-8.352 8.352 0 4.896 3.456 8.648 8.352 8.648 1.6 0 2.4-1.2 2.4-2.4 0-1.2-1.2-2.4-2.4-2.4-1.2 0-1.2-1.2-1.2-2.4 0-2.048 2.048-4.448 4.448-4.448h2.4v-4.8c0-4.8-2.4-4.8-4.8-4.8z"></path>
                            </svg>
                            <blockquote className="text-gray-700 italic text-xl flex-grow">"{testimonial.quote}"</blockquote>
                            <footer className="mt-6">
                                <p className="font-bold text-brand-blue-dark text-lg">{testimonial.author}</p>
                                <p className="text-gray-500">{testimonial.company}</p>
                            </footer>
                        </div>
                    </div>
                ))}
              </div>
              <button onClick={prevTestimonial} className="absolute top-1/2 -left-4 md:-left-16 transform -translate-y-1/2 bg-white rounded-full p-3 shadow-lg hover:bg-gray-100 transition-all">
                <svg className="w-6 h-6 text-brand-blue" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" /></svg>
              </button>
              <button onClick={nextTestimonial} className="absolute top-1/2 -right-4 md:-right-16 transform -translate-y-1/2 bg-white rounded-full p-3 shadow-lg hover:bg-gray-100 transition-all">
                <svg className="w-6 h-6 text-brand-blue" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" /></svg>
              </button>
            </div>
        </AnimatedSection>
      </div>
    </section>
  );
};

export default TestimonialsSection;