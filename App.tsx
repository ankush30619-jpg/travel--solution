
import React, { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Packages from './components/Packages';
import Features from './components/Features';
import Testimonials from './components/Testimonials';
import Contact from './components/Contact';
import Footer from './components/Footer';
import TravelAssistant from './components/TravelAssistant';

const App: React.FC = () => {
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className="min-h-screen">
      <Navbar isScrolled={isScrolled} />
      
      <main>
        <Hero />
        <About />
        <Packages />
        <Features />
        <Testimonials />
        
        {/* Secondary CTA Strip */}
        <section className="py-16 bg-gradient-to-r from-primary to-[#ff8c38]">
          <div className="container mx-auto px-4 flex flex-col md:flex-row items-center justify-between gap-8">
            <div className="text-center md:text-left">
              <h2 className="text-3xl md:text-4xl font-black text-white mb-2 tracking-tight">
                Ready To Plan Your Dream Vacation?
              </h2>
              <p className="text-white/90 text-lg font-medium">
                Let our experts craft the perfect itinerary for you today.
              </p>
            </div>
            <button className="shrink-0 bg-white text-primary font-bold px-8 py-4 rounded-lg shadow-lg hover:bg-gray-50 transition-all hover:scale-105 active:scale-95 text-base md:text-lg">
              Get Free Consultation
            </button>
          </div>
        </section>

        <Contact />
      </main>

      <Footer />
      
      {/* Floating Travel Assistant Button / Widget */}
      <TravelAssistant />
    </div>
  );
};

export default App;
