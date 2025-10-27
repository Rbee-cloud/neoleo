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


const ContactSection: React.FC = () => {
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    alert('Thank you for your message! This is a demo form.');
  };

  return (
    <section id="contact" className="py-24 lg:py-40 bg-white">
      <div className="container mx-auto px-6">
        <AnimatedSection>
            <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center bg-light-gray p-8 lg:p-16 rounded-2xl shadow-xl">
              <div>
                <h2 className="text-4xl lg:text-5xl font-extrabold text-brand-blue mb-6">
                  Let's Shape the Future of Pharma, Together.
                </h2>
                <p className="text-lg text-gray-600 mb-8">
                  Ready to expand your global footprint? Have a question about a specific market? Reach out to our team of experts to start the conversation.
                </p>
                <div className="space-y-6">
                  <div className="flex items-center">
                    <svg className="w-7 h-7 text-brand-orange mr-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" /></svg>
                    <a href="mailto:contact@leocytte.com" className="text-gray-700 text-lg hover:text-brand-orange transition">contact@leocytte.com</a>
                  </div>
                   <div className="flex items-center">
                    <svg className="w-7 h-7 text-brand-orange mr-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" /></svg>
                    <a href="tel:+15551234567" className="text-gray-700 text-lg hover:text-brand-orange transition">+1 (555) 123-4567</a>
                  </div>
                </div>
              </div>
              <form onSubmit={handleSubmit} className="space-y-8">
                <div>
                  <label htmlFor="name" className="block text-sm font-medium text-gray-700">Full Name</label>
                  <input type="text" name="name" id="name" required className="mt-1 block w-full px-4 py-3 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-brand-orange focus:border-brand-orange" />
                </div>
                <div>
                  <label htmlFor="email" className="block text-sm font-medium text-gray-700">Email Address</label>
                  <input type="email" name="email" id="email" required className="mt-1 block w-full px-4 py-3 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-brand-orange focus:border-brand-orange" />
                </div>
                <div>
                  <label htmlFor="message" className="block text-sm font-medium text-gray-700">Message</label>
                  <textarea name="message" id="message" rows={4} required className="mt-1 block w-full px-4 py-3 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-brand-orange focus:border-brand-orange"></textarea>
                </div>
                <div>
                  <button type="submit" className="w-full bg-brand-orange text-white font-bold py-4 px-6 rounded-md hover:bg-brand-orange-dark transition-all duration-300 transform hover:scale-105 text-lg shadow-lg">
                    Send Inquiry
                  </button>
                </div>
              </form>
            </div>
        </AnimatedSection>
      </div>
    </section>
  );
};

export default ContactSection;