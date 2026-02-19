
import React from 'react';
import { FEATURES } from '../constants';

const Features: React.FC = () => {
  return (
    <section className="py-24 bg-background-light">
      <div className="container mx-auto px-4">
        <div className="text-center mb-20">
          <h2 className="text-4xl md:text-5xl font-black text-text-main tracking-tight">Why Choose Travel Solutions?</h2>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          {FEATURES.map((feature, i) => (
            <div key={i} className="flex flex-col items-center text-center p-10 bg-white rounded-[2rem] hover:shadow-2xl transition-all duration-300 border border-transparent hover:border-primary/20 group">
              <div className="w-20 h-20 rounded-3xl bg-primary/5 flex items-center justify-center text-primary mb-8 transition-all group-hover:scale-110 group-hover:rotate-6 group-hover:bg-primary group-hover:text-white">
                <span className="material-symbols-outlined text-4xl">{feature.icon}</span>
              </div>
              <h3 className="text-xl font-black text-text-main mb-4">{feature.title}</h3>
              <p className="text-text-muted font-medium leading-relaxed">{feature.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Features;
