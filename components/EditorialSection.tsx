import React, { useEffect, useRef, useState } from 'react';

export const EditorialSection: React.FC = () => {
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.15 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  return (
    <section 
      ref={sectionRef} 
      className="w-full bg-[#050505] text-[#F5F0E6] py-16 md:py-32 overflow-hidden"
    >
      <div className="w-full px-4 md:px-10 mb-12 md:mb-24 flex flex-col items-end">
        <h2 className="text-[12vw] leading-[0.85] font-sans font-medium tracking-tighter text-right uppercase opacity-95 flex flex-col items-end">
          <div className="overflow-hidden pb-[1vw] -mb-[1vw]">
            <div 
              className={`transform transition-all duration-[2200ms] cubic-bezier(0.16, 1, 0.3, 1) ${isVisible ? 'translate-y-0 opacity-100' : 'translate-y-full opacity-0'}`}
              style={{ transitionDelay: '0ms' }}
            >
              O Futuro
            </div>
          </div>
          <div className="overflow-hidden pb-[1vw] -mb-[1vw]">
            <div 
              className={`font-serif italic font-normal text-terracotta transform transition-all duration-[2200ms] cubic-bezier(0.16, 1, 0.3, 1) ${isVisible ? 'translate-y-0 opacity-100' : 'translate-y-full opacity-0'}`}
              style={{ transitionDelay: '200ms' }}
            >
              da sua pele
            </div>
          </div>
          <div className="overflow-hidden pb-[3vw]">
            <div 
              className={`transform transition-all duration-[2200ms] cubic-bezier(0.16, 1, 0.3, 1) ${isVisible ? 'translate-y-0 opacity-100' : 'translate-y-full opacity-0'}`}
              style={{ transitionDelay: '400ms' }}
            >
              começa aqui
            </div>
          </div>
        </h2>
      </div>

      <div className="w-full grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 min-h-[80vh] border-t border-white/10">
        <div 
          className={`relative group h-[50vh] md:h-auto border-r border-white/10 overflow-hidden transform transition-all duration-[2200ms] cubic-bezier(0.16, 1, 0.3, 1) ${isVisible ? 'translate-x-0 opacity-100' : '-translate-x-16 opacity-0'}`}
          style={{ transitionDelay: '200ms' }}
        >
          <img 
            src="https://i.ibb.co/WW37Bswj/5.webp" 
            alt="Woman Portrait" 
            loading="lazy"
            className="absolute inset-0 w-full h-full object-cover transition-transform duration-[3000ms] group-hover:scale-105"
          />
          <div className="absolute inset-0 bg-black/20" />
          <div className="absolute bottom-6 left-6 z-10">
            <p className="text-xs font-bold tracking-[0.3em] uppercase mb-2 text-terracotta">Conceito</p>
            <h3 className="text-4xl md:text-6xl font-sans font-bold leading-none text-white mix-blend-overlay">
              ÚNICA
              <span className="block text-lg md:text-2xl font-serif italic font-normal mt-2 tracking-normal text-white/90">
                & Natural
              </span>
            </h3>
          </div>
        </div>

        <div 
          className={`relative group h-[50vh] md:h-auto bg-[#F2F2F2] text-charcoal border-r border-white/10 flex flex-col justify-between p-6 md:p-8 transform transition-all duration-[2200ms] cubic-bezier(0.16, 1, 0.3, 1) ${isVisible ? 'translate-x-0 opacity-100' : '-translate-x-16 opacity-0'}`}
          style={{ transitionDelay: '500ms' }}
        >
          <div className="flex justify-between items-start w-full border-b border-charcoal/20 pb-4">
            <span className="text-[10px] md:text-xs font-bold tracking-widest uppercase">Edição 2025</span>
            <span className="text-[10px] md:text-xs font-bold tracking-widest uppercase">Protocolos</span>
          </div>
          <div className="relative z-10 mt-4 md:mt-0">
            <h3 className="font-serif text-5xl md:text-7xl leading-[0.9] mb-4">
              HAR
              <span className="italic text-terracotta">MO</span>
              NIA
            </h3>
            <p className="font-sans text-xs md:text-base leading-relaxed max-w-[200px] text-gray-600">
              A ciência por trás dos traços perfeitos. Uma abordagem médica que respeita sua anatomia.
            </p>
          </div>
          <div className="w-full h-[150px] md:h-[200px] mt-4 md:mt-8 overflow-hidden relative">
             <img 
              src="https://i.ibb.co/YB8j0V2B/AQMsupr-T-PK-a-Sc6b-S7pa-GMl-BYkf9w4-T.webp" 
              alt="Detail" 
              loading="lazy"
              className="absolute inset-0 w-full h-full object-cover grayscale opacity-90 transition-transform duration-[3000ms] group-hover:scale-110"
            />
          </div>
        </div>

        <div 
          className={`relative group h-[50vh] md:h-auto border-r border-white/10 overflow-hidden transform transition-all duration-[2200ms] cubic-bezier(0.16, 1, 0.3, 1) ${isVisible ? 'translate-x-0 opacity-100' : '-translate-x-16 opacity-0'}`}
          style={{ transitionDelay: '800ms' }}
        >
          <img 
            src="https://i.ibb.co/HDH01kPd/6.webp" 
            alt="Fashion Portrait" 
            loading="lazy"
            className="absolute inset-0 w-full h-full object-cover transition-transform duration-[3000ms] group-hover:scale-105"
          />
          <div className="absolute inset-0 flex flex-col justify-center items-center z-10 bg-black/30">
             <h3 className="text-[15vw] md:text-[15vh] leading-[0.8] font-sans font-bold text-center text-[#E85D4E] mix-blend-screen">
               POWER
             </h3>
             <h3 className="text-[15vw] md:text-[15vh] leading-[0.8] font-sans font-bold text-center text-white mix-blend-overlay translate-y-[-2vh] md:translate-y-[-4vh]">
               OF YOU
             </h3>
          </div>
        </div>

        <div 
          className={`relative group h-[50vh] md:h-auto bg-terracotta text-white flex flex-col justify-center items-center text-center p-6 overflow-hidden transform transition-all duration-[2200ms] cubic-bezier(0.16, 1, 0.3, 1) ${isVisible ? 'translate-x-0 opacity-100' : '-translate-x-16 opacity-0'}`}
          style={{ transitionDelay: '1100ms' }}
        >
           <div className="absolute inset-0 opacity-20 pointer-events-none" style={{ backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.65' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)'/%3E%3C/svg%3E")` }}></div>
           <div className="relative z-10">
             <p className="font-serif italic text-xl md:text-2xl mb-2 opacity-80">Seja</p>
             <h3 className="text-6xl md:text-8xl font-sans font-black uppercase tracking-tighter leading-none">
               INTEN
               <br/>
               SA*
             </h3>
             <div className="mt-8">
                <button className="px-8 py-3 bg-white text-terracotta rounded-full text-xs uppercase tracking-widest hover:bg-transparent hover:text-white border border-white transition-all duration-300">
                  Agendar Consultoria
                </button>
             </div>
           </div>
           <p className="absolute bottom-6 text-[10px] uppercase tracking-widest opacity-60">*Resultados Reais</p>
        </div>
      </div>
    </section>
  );
};