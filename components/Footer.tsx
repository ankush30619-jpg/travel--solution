
import React from 'react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-[#1a110a] text-white pt-24 pb-12 border-t border-white/5">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-16 mb-20">
          {/* Brand */}
          <div className="space-y-8">
            <div className="flex items-center gap-3">
              <div className="flex items-center justify-center w-10 h-10 rounded-xl bg-primary text-white">
                <span className="material-symbols-outlined text-2xl">travel_explore</span>
              </div>
              <span className="text-2xl font-black tracking-tight">Travel Solutions</span>
            </div>
            <p className="text-gray-400 text-lg leading-relaxed font-medium">
              Making your travel dreams a reality with premium packages and unmatched service. Discover the world with absolute confidence.
            </p>
            <div className="flex gap-4 pt-4">
              {['public', 'photo_camera', 'alternate_email'].map((icon, i) => (
                <a key={i} href="#" className="w-12 h-12 rounded-2xl bg-white/5 hover:bg-primary flex items-center justify-center transition-all hover:-translate-y-1">
                  <span className="material-symbols-outlined text-xl">{icon}</span>
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-xl font-black mb-10 tracking-tight">Quick Links</h4>
            <ul className="space-y-5">
              {['Home', 'About Us', 'Packages', 'Testimonials', 'Contact'].map((item) => (
                <li key={item}>
                  <a href={`#${item.toLowerCase().replace(' ', '')}`} className="text-gray-400 hover:text-primary font-bold transition-all flex items-center gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-primary/40 group-hover:bg-primary transition-colors"></span>
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Destinations */}
          <div>
            <h4 className="text-xl font-black mb-10 tracking-tight">Top Destinations</h4>
            <ul className="space-y-5">
              {['Maldives', 'Europe Tour', 'Dubai City', 'Thailand Beach', 'Bali Retreat'].map((item) => (
                <li key={item}>
                  <a href="#" className="text-gray-400 hover:text-primary font-bold transition-all flex items-center gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-primary/40"></span>
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Newsletter */}
          <div className="bg-white/5 p-8 rounded-[2rem] border border-white/10">
            <h4 className="text-xl font-black mb-6 tracking-tight">Newsletter</h4>
            <p className="text-gray-400 font-medium mb-8 leading-relaxed">Subscribe for latest updates and exclusive travel offers.</p>
            <div className="space-y-3">
              <input 
                className="w-full bg-white/5 border border-white/10 rounded-2xl px-6 py-4 text-white focus:outline-none focus:border-primary placeholder:text-gray-600 font-medium transition-all" 
                placeholder="Your Email Address" 
                type="email" 
              />
              <button className="w-full bg-primary hover:bg-primary-dark text-white font-black py-4 rounded-2xl transition-all shadow-lg flex items-center justify-center gap-2 group">
                Subscribe Now
                <span className="material-symbols-outlined text-xl group-hover:translate-x-1 transition-transform">send</span>
              </button>
            </div>
          </div>
        </div>

        <div className="pt-10 border-t border-white/10 flex flex-col md:flex-row justify-between items-center gap-8">
          <p className="text-gray-500 font-bold">© 2023 Travel Solutions. All rights reserved.</p>
          <div className="flex gap-10">
            <a href="#" className="text-gray-500 hover:text-white font-bold transition-colors">Privacy Policy</a>
            <a href="#" className="text-gray-500 hover:text-white font-bold transition-colors">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
