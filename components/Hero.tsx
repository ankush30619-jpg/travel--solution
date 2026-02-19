
import React from 'react';

const Hero: React.FC = () => {
  return (
    <section id="home" className="relative h-screen min-h-[600px] flex items-center justify-center overflow-hidden">
      {/* Background Image */}
      <div className="absolute inset-0 z-0">
        <img 
          alt="A breathtaking view of a serene lake in Switzerland" 
          className="w-full h-full object-cover scale-105 animate-[ken-burns_20s_infinite_alternate]" 
          src="https://lh3.googleusercontent.com/aida-public/AB6AXuAEM93RkiXRmqbki9QgbBRSOrkU4IYfvfACDgvEKdh82dAx-MzEHMQNgV6fTx6iuytU0qNhlpE7pFYZRj1cJGV6b1hisvscjJhA19l911zG-wWaiyX9psHsLBN00FxwcJWWAT_Ig2W2oRPLKMpzmafrNvPY7GXFcDa7Q4L7GKyN38sdknHwWnNmw3GTO8Alu17wh2voK2YOILyTZwFFviKUkQO-O47DuHOTx94Z3iVMg9bGgErC50aBgQLpWLDs5MfavHzQ_gDrsE0" 
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/70 via-black/40 to-black/70"></div>
      </div>

      <div className="relative z-10 container mx-auto px-4 text-center">
        <h1 className="text-4xl sm:text-5xl md:text-7xl lg:text-8xl font-black text-white leading-[1.1] mb-6 md:mb-8 tracking-tighter drop-shadow-2xl animate-[fade-in-up_0.8s_ease-out]">
          Explore The World <br className="hidden sm:block"/>With <span className="text-primary decoration-primary/30 underline-offset-8">Travel Solutions</span>
        </h1>
        <p className="text-base sm:text-lg md:text-2xl text-white/90 max-w-2xl mx-auto mb-10 md:mb-12 font-medium leading-relaxed drop-shadow-lg animate-[fade-in-up_1s_ease-out]">
          Experience luxury travel with our curated packages designed for your ultimate comfort. We handle the logistics; you enjoy the voyage.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 md:gap-6 justify-center items-center animate-[fade-in-up_1.2s_ease-out]">
          <a href="#packages" className="w-full sm:w-auto bg-primary hover:bg-primary-dark text-white text-base md:text-lg font-bold px-8 md:px-10 py-4 md:py-5 rounded-xl transition-all shadow-2xl shadow-primary/40 transform hover:-translate-y-1 hover:scale-105 active:scale-95">
            View Packages
          </a>
          <a href="#contact" className="w-full sm:w-auto bg-white/10 backdrop-blur-md hover:bg-primary text-white hover:text-white border border-white/30 text-base md:text-lg font-bold px-8 md:px-10 py-4 md:py-5 rounded-xl transition-all transform hover:-translate-y-1 hover:border-primary active:scale-95">
            Book a Call
          </a>
        </div>
      </div>

      <div className="absolute bottom-12 left-1/2 -translate-x-1/2 animate-bounce hidden md:block text-white/70">
        <a href="#about" className="hover:text-primary transition-colors flex flex-col items-center gap-1 group">
          <span className="text-xs font-bold uppercase tracking-widest opacity-0 group-hover:opacity-100 transition-opacity">Scroll</span>
          <span className="material-symbols-outlined text-4xl font-light">keyboard_arrow_down</span>
        </a>
      </div>

      <style>{`
        @keyframes ken-burns {
          from { transform: scale(1.05); }
          to { transform: scale(1.15); }
        }
        @keyframes fade-in-up {
          from { opacity: 0; transform: translateY(30px); }
          to { opacity: 1; transform: translateY(0); }
        }
      `}</style>
    </section>
  );
};

export default Hero;
