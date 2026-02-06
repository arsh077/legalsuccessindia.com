
import React from 'react';
import { useNavigate } from 'react-router-dom';

const ServicesSection = () => {
  const navigate = useNavigate();

  // Data for the service cards with existing assets or placeholders
  const services = [
    {
      id: "fssai-license",
      title: "FSSAI Registration",
      image: "https://images.unsplash.com/photo-1556910103-1c02745a30bf?q=80&w=600&auto=format&fit=crop", 
      overlayImage: "https://images.unsplash.com/photo-1607619056574-7b8d3ee536b2?q=80&w=400&auto=format&fit=crop"
    },
    {
      id: "fssai-renewal",
      title: "License Renewal",
      image: "https://images.unsplash.com/photo-1450101499163-c8848c66ca85?q=80&w=600&auto=format&fit=crop",
      overlayImage: "https://images.unsplash.com/photo-1554224155-8d04cb21cd6c?q=80&w=400&auto=format&fit=crop"
    },
    {
      id: "copywriting",
      title: "Legal Drafting",
      image: "https://images.unsplash.com/photo-1589829085413-56de8ae18c73?q=80&w=600&auto=format&fit=crop",
      overlayImage: "https://images.unsplash.com/photo-1453928582365-b6ad33cbcf64?q=80&w=400&auto=format&fit=crop"
    },
    {
      id: "compliance",
      title: "Compliance Audit",
      image: "https://images.unsplash.com/photo-1554224155-6726b3ff858f?q=80&w=600&auto=format&fit=crop",
      overlayImage: "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?q=80&w=400&auto=format&fit=crop"
    }
  ];

  return (
    <section className="py-24 px-4 sm:px-6 w-full bg-white dark:bg-[#050505] transition-colors duration-500">
      <div className="max-w-6xl mx-auto">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl sm:text-5xl lg:text-6xl font-black text-zinc-900 dark:text-white mb-4 tracking-tighter uppercase">
            How Can We Help?
          </h2>
          <p className="text-lg text-zinc-500 dark:text-zinc-400 font-mono tracking-tight">
            Let's turn your compliance burden into a competitive advantage.
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
          {services.map((service, index) => (
            <div
              key={index}
              onClick={() => navigate(`/services/${service.id}`)}
              className="group bg-zinc-50 dark:bg-zinc-900/50 rounded-[2rem] p-8 flex flex-col h-[380px] transition-all duration-500 hover:bg-zinc-100 dark:hover:bg-zinc-800 border border-zinc-100 dark:border-zinc-800 cursor-pointer overflow-hidden relative"
            >
              {/* Image Container */}
              <div className="relative flex-grow flex items-center justify-center mb-6 z-10">
                {/* Back Image */}
                <img
                  src={service.image}
                  alt={`${service.title} showcase`}
                  className="absolute w-56 h-40 object-cover rounded-xl shadow-lg transform -rotate-6 transition-all duration-500 ease-out group-hover:rotate-[-12deg] group-hover:scale-105 group-hover:-translate-x-4 brightness-90 group-hover:brightness-100"
                />
                {/* Front Image */}
                <img
                  src={service.overlayImage}
                  alt={`${service.title} example`}
                  className="absolute w-56 h-40 object-cover rounded-xl shadow-2xl transform rotate-3 transition-all duration-500 ease-out group-hover:rotate-[8deg] group-hover:scale-110 group-hover:translate-x-4 border-2 border-white dark:border-zinc-700"
                />
              </div>

              {/* Service Title */}
              <div className="mt-auto relative z-20">
                 <h3 className="text-2xl font-bold text-zinc-900 dark:text-white mb-2 tracking-tight">
                    {service.title}
                 </h3>
                 <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-widest text-zinc-400 group-hover:text-black dark:group-hover:text-white transition-colors">
                    Explore Service <span className="text-lg">→</span>
                 </div>
              </div>
              
              {/* Hover Glow */}
              <div className="absolute inset-0 bg-gradient-to-t from-white/10 to-transparent dark:from-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"></div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ServicesSection;
