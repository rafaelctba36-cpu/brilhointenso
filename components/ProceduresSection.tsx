import React, { useEffect, useRef, useState } from 'react';

const SplitText: React.FC<{ 
  text: string; 
  isVisible: boolean; 
  delay?: number;
  className?: string;
  type?: 'words' | 'chars' 
}> = ({ text, isVisible, delay = 0, className = "", type = 'words' }) => {
  const items = type === 'words' ? text.split(" ") : text.split("");
  return (
    <span className={`inline-block ${className}`}>
      {items.map((item, i) => (
        <span key={i} className="inline-block overflow-hidden py-1">
          <span 
            className={`inline-block transform transition-transform duration-[1200ms] ease-[cubic-bezier(0.16,1,0.3,1)] ${
              isVisible ? 'translate-y-0' : 'translate-y-full'
            }`}
            style={{ transitionDelay: `${delay + (i * 30)}ms` }}
          >
            {item === " " ? "\u00A0" : item}
          </span>
        </span>
      ))}
    </span>
  );
};

const procedures = [
  {
    id: 1,
    title: "Bioestimulação",
    subtitle: "Firmeza & Estrutura",
    description: "Ativando a produção natural de colágeno para uma pele densa e resiliente.",
    image: "https://i.ibb.co/60Z91yZK/AQMLp-Rwg-Qgv-OGM5p80-AS7l-Xz-C1-8-z-J.webp",
  },
  {
    id: 2,
    title: "Volumetria",
    subtitle: "Luz & Sombra",
    description: "Redefinição de contornos e reposição de volumes perdidos com precisão artística.",
    image: "https://i.ibb.co/27YNyDbP/AQNuqmuvo0-JPz3-Lq-RA-a-Lu-Gd-Uk-K3x-QJ.webp",
  },
  {
    id: 3,
    title: "Harmonização",
    subtitle: "Proporção & Equilíbrio",
    description: "Análise facial completa para equilibrar traços respeitando sua anatomia natural.",
    image: "https://i.ibb.co/MHqHNSR/AQMz-T41-Doyd-Uh6olsuv0-VVWGHq-Ybtq96.webp",
  },
  {
    id: 4,
    title: "Rejuvenescimento",
    subtitle: "Tempo & Renovação",
    description: "Tecnologias avançadas de laser para restaurar o brilho e a jovialidade da pele.",
    image: "https://i.ibb.co/mCWzzLR6/aqpiu-fmknpgaper1zwwlqfxzegih-sa-1.webp",
  },
  {
    id: 5,
    title: "Skin Quality",
    subtitle: "Brilho & Textura",
    description: "Protocolos exclusivos de hidratação profunda e refinamento de poros.",
    image: "https://i.ibb.co/YB8j0V2B/AQMsupr-T-PK-a-Sc6b-S7pa-GMl-BYkf9w4-T.webp",
  }
];

const ProcedureItem: React.FC<{ item: typeof procedures[0]; index: number }> = ({ item, index }) => {
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setIsVisible(true); },
      { threshold: 0.15 } 
    );
    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  return (
    <div 
      ref={sectionRef}
      /* Arredondamento superior generoso e sombra externa profunda para profundidade de cards */
      className={`sticky top-0 w-full h-screen flex items-center justify-center overflow-hidden bg-charcoal shadow-[0_-30px_60px_rgba(0,0,0,0.6)] ${index === 0 ? '' : 'rounded-t-[60px] md:rounded-t-[120px]'}`}
      style={{ zIndex: index + 1 }}
    >
      <div className="absolute inset-0 w-full h-full bg-charcoal">
         <img 
            src={item.image} 
            alt={item.title} 
            loading="lazy"
            decoding="async"
            width="1920"
            height="1080"
            className={`w-full h-full object-cover opacity-60 transition-transform duration-[2500ms] ease-out ${isVisible ? 'scale-105' : 'scale-100'}`}
            style={{ aspectRatio: '16/9' }}
         />
         {/* Gradiente sutil no topo para suavizar a entrada da borda arredondada sobre o card anterior */}
         <div className="absolute inset-0 bg-gradient-to-b from-black/50 via-transparent to-black/30" />
      </div>

      <div className="absolute inset-0 flex flex-col justify-center px-6 md:px-20 z-10 max-w-5xl">
        <span className={`text-terracotta font-serif italic text-xl md:text-3xl transition-opacity duration-[1500ms] ${isVisible ? 'opacity-100' : 'opacity-0'}`}>
          {item.subtitle}
        </span>
        <h3 className="text-white font-sans font-bold text-[8.5vw] md:text-8xl tracking-tighter uppercase mb-6 whitespace-nowrap leading-none">
          <SplitText text={item.title} isVisible={isVisible} delay={200} type="chars" />
        </h3>
        <p className={`text-white/80 max-w-md text-sm md:text-lg transition-all duration-[1500ms] delay-500 ease-out ${isVisible ? 'translate-y-0 opacity-100' : 'translate-y-4 opacity-0'}`}>
          {item.description}
        </p>
      </div>
    </div>
  );
};

export const ProceduresSection: React.FC = () => {
  return (
    <section id="procedimentos" className="w-full bg-charcoal relative">
      <div className="w-full py-20 px-6 bg-[#0a0a0a] text-center border-b border-white/5">
         <h2 className="text-4xl md:text-6xl text-[#F5F0E6] font-serif">Procedimentos Signature</h2>
      </div>
      <div className="w-full">
        {procedures.map((proc, index) => (
          <ProcedureItem key={proc.id} item={proc} index={index} />
        ))}
      </div>
    </section>
  );
};