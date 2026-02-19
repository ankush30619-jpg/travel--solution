
import React from 'react';

const About: React.FC = () => {
  return (
    <section id="about" className="py-20 md:py-36 bg-background-light overflow-hidden">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          {/* Image Collage */}
          <div className="relative order-2 lg:order-1">
            <div className="grid grid-cols-2 gap-3 md:gap-4">
              <div className="space-y-3 md:space-y-4 pt-8 md:pt-12">
                <img 
                  alt="Mountain View" 
                  className="rounded-2xl md:rounded-3xl shadow-2xl w-full h-48 md:h-72 object-cover transform hover:scale-105 transition-transform duration-500 hover:shadow-primary/20" 
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuDQVMQWPp0dCtXyCVNO96SH1Fep6bjmkb4qMmYmevMhvlpcy225Lu7hi2Zjw5fkJzcSq6C2zd3oS7-XD2h_odzUJeTafxoSQxe4ynZ9KNOFoZnccuKTMsfhZBhn6HTxNnVAOjBR2nPhk7Q0C3hna_75eUp3Cl87_akGMcDHw1_FaSsN56s7sY7SkgGv9JeQ2SwBoT_xukIN1SRnjAMWczEWH7kqqRGxmOG2ZnpKAO9KUX9XEfr2OczcUtxdcNqm2Zgk84W3Sk92BsI" 
                />
                <img 
                  alt="Tropical Palm" 
                  className="rounded-2xl md:rounded-3xl shadow-xl w-full h-32 md:h-48 object-cover transform hover:scale-105 transition-transform duration-500 hover:shadow-primary/20" 
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuBYskxeffV8ykPOIAR5_YsCK4AG5kKPRnKAbQuNwlxyG8r67tWY0a_gCOpQH1LmPotZfC4X4gVu082BJNa0Geq1o3s44UthwEK594mirRvXO1XPG7z_zXI2Zfngs1NyKjtpz-VFWnnzRzFFf-VnQJO5Z0BufOenmMxBF7W9uMxDWviGtJdCZNZTtBaYjs_5_FbK98bNUh2zpIeS-vliTw4IlPdNvv2C7w7EDlZq9ry47x7MbISR4C7v8A2AXYe-6GoTp0BioQiuqd0" 
                />
              </div>
              <div className="space-y-3 md:space-y-4">
                <img 
                  alt="Woman in Jungle" 
                  className="rounded-2xl md:rounded-3xl shadow-xl w-full h-32 md:h-48 object-cover transform hover:scale-105 transition-transform duration-500 hover:shadow-primary/20" 
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuDruKiy-63RkaNDg_spwd3zIjt5Sd3oFYfk3_d9Upqdal_uZnCDb9zzmOW-pdqrMTB51haej3fyR8LJvH3MPcjHNedFVMOPhHqJF6tKFbcQEZMa-b4yNBXSeS5TVCPlsWtLCd_aJjZRHFz_eQEg5Jhc9Bpb-P30cHXXAGhtujBV_ADcJ3bJ8ardXYZZSCT2_ZEL0ipbrmXg6NVq58p-6JKGj5C85AYD6xGMNqJs2mIBoEmyQoMXu19GB_0Z0BIUf_klNMlLRsDKMHw" 
                />
                <img 
                  alt="Beach Sunset" 
                  className="rounded-2xl md:rounded-3xl shadow-2xl w-full h-48 md:h-72 object-cover transform hover:scale-105 transition-transform duration-500 hover:shadow-primary/20" 
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuCxS3QNsHwNn6btZqlDZ9KOvHblAF4wXebdS8AqkbAM34n08DaU7nKiTjE-TBm6Y8ID6Rh7R3wemjdQalHPZj1LFfD1Fli9smfF1bTwXNvnUZ3WnVyUaf3rOMSToAb8EyGfQHMpQYNLTUUsvSN0JxXFYfH27t_IPYFB66PXahiFngFcDEpxuW_VHNNUxf2nemgOhnmEbzMJ2PUEetBeMvGwBl7kI3GczHZKwFx-Oez9skbBSv5CRUQ4WLHOw4G19HUAEIJMDfFD2pU" 
                />
              </div>
            </div>
            {/* Decorative elements */}
            <div className="absolute -z-10 -bottom-10 -left-10 w-32 md:w-48 h-32 md:h-48 bg-primary/10 rounded-full blur-3xl"></div>
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-20 md:w-32 h-20 md:w-32 bg-white/40 backdrop-blur-xl rounded-2xl md:rounded-[2rem] flex items-center justify-center shadow-2xl">
              <span className="material-symbols-outlined text-4xl md:text-6xl text-primary animate-pulse">explore</span>
            </div>
          </div>

          {/* Content */}
          <div className="flex flex-col gap-6 md:gap-8 order-1 lg:order-2">
            <div className="inline-flex items-center gap-3 text-primary font-black uppercase tracking-widest text-sm">
              <span className="w-8 md:w-12 h-1 bg-primary rounded-full"></span> About Us
            </div>
            <h2 className="text-3xl md:text-5xl lg:text-6xl font-black text-text-main leading-tight tracking-tight">
              Indian Travel Experts <br className="hidden md:block"/>for a Global Experience
            </h2>
            <p className="text-lg md:text-xl text-text-muted leading-relaxed">
              With over 10 years of experience in crafting perfect getaways, we don't just sell packages; we create unforgettable narratives for your life's journey. We understand the nuances of travel better than anyone else.
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 md:gap-8 pt-6">
              {[
                { icon: 'calendar_month', value: '10+ Years', label: 'In Business' },
                { icon: 'groups', value: '10k+', label: 'Indian Travelers' },
                { icon: 'thumb_up', value: '98%', label: 'Satisfaction' }
              ].map((stat, i) => (
                <div key={i} className="flex flex-col gap-2 md:gap-3 group">
                  <div className="w-12 h-12 md:w-14 md:h-14 rounded-xl md:rounded-2xl bg-primary/10 flex items-center justify-center text-primary mb-1 md:mb-2 transition-all group-hover:bg-primary group-hover:text-white group-hover:scale-110">
                    <span className="material-symbols-outlined text-2xl md:text-3xl">{stat.icon}</span>
                  </div>
                  <div>
                    <h3 className="text-xl md:text-2xl font-black text-text-main">{stat.value}</h3>
                    <p className="text-xs font-bold text-text-muted uppercase tracking-wider">{stat.label}</p>
                  </div>
                </div>
              ))}
            </div>
            <div className="pt-4">
              <a href="#contact" className="inline-flex items-center gap-2 text-primary font-bold hover:gap-4 transition-all">
                Learn More About Our Story
                <span className="material-symbols-outlined">arrow_right_alt</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
