
import React from 'react';

const Contact: React.FC = () => {
  return (
    <section id="contact" className="py-20 md:py-24 bg-background-light">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20">
          {/* Contact Info */}
          <div className="flex flex-col justify-center">
            <span className="text-primary font-black uppercase tracking-widest text-sm mb-4 block">Get in Touch</span>
            <h2 className="text-3xl md:text-5xl lg:text-6xl font-black text-text-main mb-6 md:mb-8 leading-tight tracking-tight">
              Let's Plan Your <br className="hidden md:block"/>Next Journey
            </h2>
            <p className="text-lg md:text-xl text-text-muted mb-10 md:mb-12 leading-relaxed">
              Have questions about visa processes, custom itineraries, or budget planning? Our Indian travel experts are here to help you 24/7.
            </p>
            <div className="space-y-8 md:space-y-10">
              {[
                { icon: 'location_on', title: 'Office Location', text: '45, Prestige Plaza, MG Road\nBengaluru, KA 560001' },
                { icon: 'call', title: 'Call Center', text: '+91 80 5550 1234' },
                { icon: 'mail', title: 'Support Email', text: 'bookings@travelsolutions.in' }
              ].map((item, i) => (
                <div key={i} className="flex items-start gap-5 md:gap-6 group">
                  <div className="w-12 h-12 md:w-14 md:h-14 rounded-xl md:rounded-2xl bg-primary/10 flex items-center justify-center text-primary shrink-0 transition-all group-hover:scale-110 group-hover:bg-primary group-hover:text-white">
                    <span className="material-symbols-outlined text-2xl md:text-3xl">{item.icon}</span>
                  </div>
                  <div>
                    <h4 className="font-black text-text-main text-lg md:text-xl mb-1">{item.title}</h4>
                    <p className="text-text-muted font-medium whitespace-pre-line leading-relaxed text-sm md:text-base">{item.text}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Contact Form */}
          <div className="bg-white p-6 md:p-14 rounded-[2rem] md:rounded-[3rem] shadow-2xl border border-gray-100/50 hover:shadow-primary/5 transition-shadow">
            <form onSubmit={(e) => e.preventDefault()} className="space-y-6 md:space-y-8">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8">
                <div className="space-y-2 md:space-y-3">
                  <label className="text-xs md:text-sm font-black text-text-main uppercase tracking-widest" htmlFor="name">Full Name</label>
                  <input className="w-full rounded-xl md:rounded-2xl border-gray-200 bg-background-light text-text-main focus:ring-primary focus:border-primary px-5 md:px-6 py-3 md:py-4 transition-all" id="name" placeholder="Rahul Sharma" type="text" />
                </div>
                <div className="space-y-2 md:space-y-3">
                  <label className="text-xs md:text-sm font-black text-text-main uppercase tracking-widest" htmlFor="email">Email Address</label>
                  <input className="w-full rounded-xl md:rounded-2xl border-gray-200 bg-background-light text-text-main focus:ring-primary focus:border-primary px-5 md:px-6 py-3 md:py-4 transition-all" id="email" placeholder="rahul@example.com" type="email" />
                </div>
              </div>
              <div className="space-y-2 md:space-y-3">
                <label className="text-xs md:text-sm font-black text-text-main uppercase tracking-widest" htmlFor="destination">Preferred Destination</label>
                <div className="relative">
                  <select className="w-full rounded-xl md:rounded-2xl border-gray-200 bg-background-light text-text-main focus:ring-primary focus:border-primary px-5 md:px-6 py-3 md:py-4 transition-all appearance-none" id="destination">
                    <option disabled selected value="">Pick a spot</option>
                    <option value="maldives">Maldives</option>
                    <option value="europe">Europe</option>
                    <option value="dubai">Dubai</option>
                    <option value="bali">Bali</option>
                    <option value="kashmir">Kashmir</option>
                    <option value="thailand">Thailand</option>
                  </select>
                  <span className="material-symbols-outlined absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none">expand_more</span>
                </div>
              </div>
              <div className="space-y-2 md:space-y-3">
                <label className="text-xs md:text-sm font-black text-text-main uppercase tracking-widest" htmlFor="message">Your Message</label>
                <textarea className="w-full rounded-xl md:rounded-2xl border-gray-200 bg-background-light text-text-main focus:ring-primary focus:border-primary px-5 md:px-6 py-3 md:py-4 transition-all" id="message" placeholder="What's your dream vacation like?" rows={4}></textarea>
              </div>
              <button className="w-full bg-primary hover:bg-primary-dark text-white font-black py-4 md:py-5 rounded-xl md:rounded-2xl transition-all shadow-xl shadow-primary/25 text-lg active:scale-95 transform hover:-translate-y-1 flex items-center justify-center gap-3">
                Send Message
                <span className="material-symbols-outlined">send</span>
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
