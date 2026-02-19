
import React from 'react';
import { PACKAGES } from '../constants';

const Packages: React.FC = () => {
  // Format currency in Indian Style (e.g., ₹1,00,000)
  const formatINR = (amount: number) => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      maximumFractionDigits: 0,
    }).format(amount);
  };

  return (
    <section id="packages" className="py-24 bg-white">
      <div className="container mx-auto px-4">
        <div className="text-center max-w-3xl mx-auto mb-16 md:mb-20">
          <span className="text-primary font-black uppercase tracking-widest text-sm mb-4 block animate-bounce">Top Destinations</span>
          <h2 className="text-3xl md:text-5xl font-black text-text-main mb-6 tracking-tight leading-tight">Our Popular Travel Packages</h2>
          <p className="text-text-muted text-lg md:text-xl leading-relaxed">Choose from our most requested destinations, hand-picked for the best luxury experiences and budget-friendly trips.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 md:gap-10">
          {PACKAGES.map((pkg) => (
            <div key={pkg.id} className="group bg-background-light rounded-[2rem] md:rounded-[2.5rem] overflow-hidden shadow-sm hover:shadow-2xl transition-all duration-500 hover:-translate-y-2 border border-gray-100/50 flex flex-col">
              <div className="relative h-64 md:h-72 overflow-hidden">
                <img 
                  alt={pkg.title} 
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" 
                  src={pkg.image} 
                />
                <div className="absolute top-4 md:top-6 right-4 md:right-6 bg-white/95 backdrop-blur px-4 py-1.5 rounded-full text-xs font-black text-text-main flex items-center gap-2 shadow-xl">
                  <span className="material-symbols-outlined text-sm text-primary fill-current">schedule</span> {pkg.duration}
                </div>
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex items-end p-8">
                  <span className="text-white font-bold text-sm flex items-center gap-2">
                    Explore Destination <span className="material-symbols-outlined">arrow_forward</span>
                  </span>
                </div>
              </div>
              <div className="p-6 md:p-8 flex flex-col flex-1">
                <div className="flex justify-between items-start mb-4">
                  <h3 className="text-xl md:text-2xl font-black text-text-main group-hover:text-primary transition-colors">{pkg.title}</h3>
                  <div className="flex items-center text-primary text-sm font-black bg-primary/10 px-3 py-1 rounded-lg">
                    <span className="material-symbols-outlined text-base fill-current mr-1">star</span> {pkg.rating}
                  </div>
                </div>
                <p className="text-text-muted font-medium mb-6 md:mb-8 line-clamp-2 leading-relaxed flex-1">{pkg.description}</p>
                <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-6 border-t border-gray-200/50">
                  <div className="w-full sm:w-auto text-center sm:text-left">
                    <span className="text-xs text-text-muted font-black uppercase tracking-widest block mb-1">Starting from</span>
                    <span className="text-xl md:text-2xl font-black text-primary">{formatINR(pkg.price)}</span>
                  </div>
                  <button className="w-full sm:w-auto text-sm font-black text-text-main bg-white hover:bg-primary hover:text-white px-6 md:px-8 py-3 rounded-xl md:rounded-2xl transition-all shadow-lg border border-gray-100 hover:border-primary active:scale-95 transform hover:-translate-y-1">
                    Book Now
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Packages;
