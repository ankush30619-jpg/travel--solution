
import React from 'react';
import { TESTIMONIALS } from '../constants';

const Testimonials: React.FC = () => {
  return (
    <section id="testimonials" className="py-24 bg-white">
      <div className="container mx-auto px-4">
        <div className="text-center mb-20">
          <span className="text-primary font-black uppercase tracking-widest text-sm mb-4 block">Testimonials</span>
          <h2 className="text-4xl md:text-5xl font-black text-text-main tracking-tight">What Our Travelers Say</h2>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
          {TESTIMONIALS.map((review) => (
            <div key={review.id} className="bg-background-light p-10 rounded-[2.5rem] shadow-sm relative overflow-hidden group border border-gray-100">
              <span className="absolute -top-4 -right-2 text-[10rem] text-primary/5 font-serif leading-none select-none">"</span>
              <div className="flex items-center gap-1 text-primary mb-8">
                {[...Array(5)].map((_, i) => (
                  <span key={i} className="material-symbols-outlined text-xl fill-current">star</span>
                ))}
              </div>
              <p className="text-text-main font-medium italic mb-10 leading-relaxed text-lg relative z-10">
                "{review.text}"
              </p>
              <div className="flex items-center gap-5 pt-8 border-t border-gray-200/50">
                <div className="w-16 h-16 rounded-2xl overflow-hidden shadow-lg">
                  <img alt={review.name} className="w-full h-full object-cover" src={review.image} />
                </div>
                <div>
                  <h4 className="font-black text-text-main text-lg">{review.name}</h4>
                  <span className="text-sm font-bold text-text-muted tracking-wide">{review.location}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
