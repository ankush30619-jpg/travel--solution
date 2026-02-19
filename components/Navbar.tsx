
import React, { useState } from 'react';

interface NavbarProps {
  isScrolled: boolean;
}

const Navbar: React.FC<NavbarProps> = ({ isScrolled }) => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const navItems = [
    { name: 'Home', href: '#home' },
    { name: 'Packages', href: '#packages' },
    { name: 'About', href: '#about' },
    { name: 'Testimonials', href: '#testimonials' },
    { name: 'Contact', href: '#contact' },
  ];

  return (
    <nav className={`fixed top-0 w-full z-50 transition-all duration-300 ${isScrolled || isMobileMenuOpen ? 'bg-white shadow-md py-3' : 'bg-transparent py-5'}`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <a href="#home" className="flex items-center gap-2 group">
            <div className={`flex items-center justify-center w-10 h-10 rounded-lg transition-colors ${isScrolled || isMobileMenuOpen ? 'bg-primary/10 text-primary group-hover:bg-primary group-hover:text-white' : 'bg-white/20 text-white group-hover:bg-primary group-hover:text-white'}`}>
              <span className="material-symbols-outlined text-2xl">travel_explore</span>
            </div>
            <span className={`text-xl font-black tracking-tight transition-colors ${isScrolled || isMobileMenuOpen ? 'text-text-main group-hover:text-primary' : 'text-white group-hover:text-primary'}`}>Travel Solutions</span>
          </a>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center gap-8">
            {navItems.map((item) => (
              <a 
                key={item.name} 
                href={item.href}
                className={`text-sm font-bold transition-all hover:scale-105 ${isScrolled ? 'text-text-main hover:text-primary' : 'text-white hover:text-primary'}`}
              >
                {item.name}
              </a>
            ))}
          </div>

          <div className="flex items-center gap-4">
            <a href="#packages" className="hidden md:block bg-primary hover:bg-primary-dark text-white text-sm font-bold px-6 py-2.5 rounded-lg transition-all shadow-lg shadow-primary/25 hover:scale-105 active:scale-95">
              View Packages
            </a>
            
            {/* Mobile Menu Toggle */}
            <button 
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className={`md:hidden p-2 rounded-lg transition-colors hover:bg-primary/10 ${isScrolled || isMobileMenuOpen ? 'text-text-main hover:text-primary' : 'text-white hover:text-primary'}`}
            >
              <span className="material-symbols-outlined text-3xl">
                {isMobileMenuOpen ? 'close' : 'menu'}
              </span>
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu Overlay */}
      {isMobileMenuOpen && (
        <div className="md:hidden bg-white border-t border-gray-100 absolute top-full left-0 w-full shadow-xl animate-[fade-in_0.2s_ease-out]">
          <div className="flex flex-col p-6 space-y-4">
            {navItems.map((item) => (
              <a 
                key={item.name} 
                href={item.href}
                onClick={() => setIsMobileMenuOpen(false)}
                className="text-lg font-black text-text-main hover:text-primary transition-colors flex items-center justify-between group"
              >
                {item.name}
                <span className="material-symbols-outlined opacity-0 group-hover:opacity-100 transition-opacity">chevron_right</span>
              </a>
            ))}
            <a 
              href="#packages"
              onClick={() => setIsMobileMenuOpen(false)}
              className="w-full bg-primary text-white text-center font-black py-4 rounded-xl shadow-lg shadow-primary/20 active:scale-95 transition-all"
            >
              Explore Packages
            </a>
          </div>
        </div>
      )}
      
      <style>{`
        @keyframes fade-in {
          from { opacity: 0; transform: translateY(-10px); }
          to { opacity: 1; transform: translateY(0); }
        }
      `}</style>
    </nav>
  );
};

export default Navbar;
