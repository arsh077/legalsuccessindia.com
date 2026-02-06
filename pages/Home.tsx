
import React from 'react';
import { Lead } from '../types.ts';
import Testimonials from '../components/Testimonials.tsx';
import { ExperienceHero } from '../components/ui/experience-hero.tsx';
import ServicesSection from '../components/ServicesSection.tsx';

interface HomeProps {
  onFormSubmit: (lead: Omit<Lead, 'id' | 'status' | 'createdAt' | 'updatedAt' | 'trackingId'>) => void;
}

const Home: React.FC<HomeProps> = ({ onFormSubmit }) => {

  return (
    <div className="animate-in fade-in duration-1000 bg-white dark:bg-[#020202] min-h-screen">
      
      {/* 3D Immersive Hero */}
      <ExperienceHero />

      {/* Main Content */}
      <div className="relative z-10 bg-white dark:bg-[#020202] transition-colors duration-500">
          
          {/* Services Grid (Bento Style) */}
          <ServicesSection />

          {/* Trust Metrics */}
          <section className="py-20 border-y border-zinc-100 dark:border-white/10 bg-zinc-50 dark:bg-[#050505]">
            <div className="max-w-7xl mx-auto px-6 grid grid-cols-2 md:grid-cols-4 gap-12">
              {[
                { label: 'Happy Clients', val: '5,000+' },
                { label: 'States Served', val: '28' },
                { label: 'Legal Experts', val: '25+' },
                { label: 'Success Rate', val: '99%' },
              ].map((stat, i) => (
                <div key={i} className="text-center md:text-left">
                  <div className="text-3xl sm:text-4xl font-black mb-2 tracking-tighter text-zinc-900 dark:text-white">{stat.val}</div>
                  <div className="text-[10px] text-zinc-400 dark:text-zinc-500 uppercase tracking-[0.2em] font-bold font-mono">{stat.label}</div>
                </div>
              ))}
            </div>
          </section>

          {/* Testimonials */}
          <section className="py-24 border-t border-zinc-100 dark:border-white/10">
              <div className="text-center mb-16">
                <h2 className="text-3xl sm:text-4xl font-black tracking-tighter text-zinc-900 dark:text-white uppercase mb-2">Trusted by Leaders</h2>
                <p className="text-zinc-500 font-mono text-xs uppercase tracking-widest">Real stories from real entrepreneurs</p>
              </div>
              <div className="flex justify-center overflow-hidden">
                <div className="scale-90 origin-top w-full">
                    <Testimonials />
                </div>
              </div>
          </section>
      </div>
    </div>
  );
};

export default Home;
