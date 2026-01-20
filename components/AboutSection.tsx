import React, { useEffect, useRef, useState } from 'react';

export const AboutSection: React.FC = () => {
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
      { threshold: 0.3 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  return (
    <section 
      id="sobre"
      ref={sectionRef} 
      className="w-full bg-cream py-16 md:py-32 px-4 md:px-12 lg:px-24 overflow-hidden"
    >
      <div className="max-w-[1600px] mx-auto flex flex-col lg:flex-row gap-10 lg:gap-24 items-center">
        
        {/* Left Column: Image Composition */}
        <div className={`w-full lg:w-1/2 relative transform transition-all duration-[1500ms] ease-[cubic-bezier(0.22,1,0.36,1)] ${isVisible ? 'translate-x-0 opacity-100' : '-translate-x-12 opacity-0'}`}>
          <div className="relative aspect-[4/5] overflow-hidden rounded-sm">
            <img 
              src="https://i.ibb.co/7tfyWwWv/AQNMn-LTDZ1nh-UX32-XRAe-EIZno7-Ll-KK.webp" 
              alt="Interior da Clínica Brilho Intenso" 
              loading="lazy"
              className="w-full h-full object-cover hover:scale-105 transition-transform duration-[2000ms]"
            />
            {/* Overlay Gradient */}
            <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent mix-blend-multiply" />
          </div>
          
          {/* Decorative Floating Element */}
          <div className="absolute -bottom-8 -right-8 w-48 h-48 bg-white p-6 shadow-xl hidden md:flex flex-col justify-center items-center text-center z-10 border border-terracotta/10">
             <span className="font-serif text-4xl text-terracotta italic mb-1">15+</span>
             <span className="text-[10px] uppercase tracking-widest text-charcoal/60 font-medium">Anos de<br/>Excelência</span>
          </div>
        </div>

        {/* Right Column: Text Content */}
        <div className={`w-full lg:w-1/2 flex flex-col justify-center transform transition-all duration-[1500ms] delay-300 ease-[cubic-bezier(0.22,1,0.36,1)] ${isVisible ? 'translate-x-0 opacity-100' : 'translate-x-12 opacity-0'}`}>
          
          <span className="text-terracotta text-xs font-bold tracking-[0.25em] uppercase mb-4 md:mb-6 flex items-center gap-4">
            <span className="w-8 h-[1px] bg-terracotta"></span>
            Sobre a Brilho Intenso
          </span>

          <h2 className="text-3xl md:text-5xl lg:text-6xl text-charcoal font-serif leading-[1.1] mb-6 md:mb-8">
            A união perfeita entre <br />
            <span className="italic text-terracotta/90">ciência e arte.</span>
          </h2>

          <div className="space-y-4 md:space-y-6 text-gray-600 font-sans text-base md:text-lg font-light leading-relaxed">
            <p>
              Acreditamos que a verdadeira beleza reside na harmonia. Na Brilho Intenso, não buscamos transformar você em outra pessoa, mas sim revelar a versão mais radiante e confiante de si mesma.
            </p>
            <p>
              Nossa abordagem integra tecnologia de ponta com um olhar artístico refinado. Cada plano de tratamento é meticulosamente desenhado considerando sua anatomia única, seus objetivos e seu estilo de vida, garantindo resultados que são, ao mesmo tempo, impactantes e incrivelmente naturais.
            </p>
          </div>

          {/* Signature / Quote Area */}
          <div className="mt-8 md:mt-12 pt-6 md:pt-8 border-t border-terracotta/20">
            <p className="font-serif italic text-lg md:text-xl text-charcoal/80 mb-4">
              "Cuidar de si é o ato mais poderoso de amor próprio."
            </p>
            <div className="flex items-center gap-4">
               {/* Small signature representation */}
               <div className="h-10 w-24 bg-contain bg-no-repeat bg-left opacity-60" style={{ backgroundImage: 'url("https://upload.wikimedia.org/wikipedia/commons/e/e4/Signature_sample.svg")' }}></div>
               <div className="text-xs uppercase tracking-widest text-gray-400">
                 Diretoria Clínica
               </div>
            </div>
          </div>

          <div className="mt-8 md:mt-10">
             <button className="text-xs font-bold uppercase tracking-widest text-charcoal border-b border-charcoal/20 pb-1 hover:text-terracotta hover:border-terracotta transition-all duration-300">
               Conheça Nossa História
             </button>
          </div>

        </div>
      </div>
    </section>
  );
};