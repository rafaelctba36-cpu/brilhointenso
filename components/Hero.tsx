import React, { useState, useEffect } from 'react';
import { GridCard } from './GridCard';
import { GridItem } from '../types';

const col1Items: GridItem[] = [
  {
    id: 'camila',
    type: 'testimonial',
    author: 'Camila Rodrigues',
    imageUrl: 'https://i.ibb.co/d0SCjzMj/3.webp',
    quote: "A atenção aos detalhes aqui é incomparável. Sinto-me renovada.",
  }
];

const col2Items: GridItem[] = [
  {
    id: 'juliana',
    type: 'testimonial',
    author: 'Dra. Juliana Paes',
    imageUrl: 'https://i.ibb.co/xqjdCZJN/2.webp',
    quote: "Finalmente uma clínica que une tecnologia de ponta e naturalidade.",
  }
];

const col3Items: GridItem[] = [
  {
    id: 'beatriz',
    type: 'testimonial',
    author: 'Beatriz Costa',
    imageUrl: 'https://i.ibb.co/H0PmjpH/4.webp',
    quote: "A harmonia que trouxeram para os meus traços é impressionante.",
  }
];

const col4Items: GridItem[] = [
  {
    id: 'mariana',
    type: 'testimonial',
    author: 'Mariana Santos',
    imageUrl: 'https://i.ibb.co/Y4j3Swzs/1.webp',
    quote: "O protocolo personalizado transformou completamente a minha pele.",
  }
];

const navItems = [
  { label: 'Sobre nós', href: '#sobre' },
  { label: 'Procedimentos', href: '#procedimentos' },
  { label: 'Profissionais', href: '#profissionais' },
  { label: 'Orçamento', href: '#orcamento' }
];

const easeInOutCubic = (t: number, b: number, c: number, d: number) => {
  t /= d / 2;
  if (t < 1) return c / 2 * t * t * t + b;
  t -= 2;
  return c / 2 * (t * t * t + 2) + b;
};

export const Hero: React.FC = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  useEffect(() => {
    if (isMenuOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
  }, [isMenuOpen]);

  const smoothScrollTo = (e: React.MouseEvent<HTMLAnchorElement>, targetId: string) => {
    e.preventDefault();
    if (isMenuOpen) setIsMenuOpen(false);
    const target = document.querySelector(targetId);
    if (!target) return;
    const startPosition = window.scrollY;
    const targetBounding = target.getBoundingClientRect();
    const distance = targetBounding.top;
    const duration = 1200; 
    let startTime: number | null = null;
    const animation = (currentTime: number) => {
      if (startTime === null) startTime = currentTime;
      const timeElapsed = currentTime - startTime;
      const run = easeInOutCubic(timeElapsed, startPosition, distance, duration);
      window.scrollTo(0, run);
      if (timeElapsed < duration) requestAnimationFrame(animation);
    };
    requestAnimationFrame(animation);
  };

  return (
    <section className="min-h-screen w-full bg-cream pt-20 md:pt-28 pb-10 flex flex-col items-center relative overflow-hidden">
      <style>{`
        @keyframes fadeInLeft {
          0% { transform: translate3d(-80px, 0, 0); opacity: 0; filter: blur(10px); }
          100% { transform: translate3d(0, 0, 0); opacity: 1; filter: blur(0); }
        }
        @keyframes fadeInDown {
          0% { transform: translate3d(0, -80px, 0); opacity: 0; filter: blur(10px); }
          100% { transform: translate3d(0, 0, 0); opacity: 1; filter: blur(0); }
        }
        @keyframes fadeInUp {
          0% { transform: translate3d(0, 80px, 0); opacity: 0; filter: blur(10px); }
          100% { transform: translate3d(0, 0, 0); opacity: 1; filter: blur(0); }
        }
        @keyframes fadeInRight {
          0% { transform: translate3d(80px, 0, 0); opacity: 0; filter: blur(10px); }
          100% { transform: translate3d(0, 0, 0); opacity: 1; filter: blur(0); }
        }

        .animate-fade-left { animation: fadeInLeft 2.2s cubic-bezier(0.16, 1, 0.3, 1) forwards; }
        .animate-fade-down { animation: fadeInDown 2.2s cubic-bezier(0.16, 1, 0.3, 1) forwards; }
        .animate-fade-up { animation: fadeInUp 2.2s cubic-bezier(0.16, 1, 0.3, 1) forwards; }
        .animate-fade-right { animation: fadeInRight 2.2s cubic-bezier(0.16, 1, 0.3, 1) forwards; }
      `}</style>

      {/* Header Navigation */}
      <div className="absolute top-0 left-0 w-full px-6 md:px-10 py-6 flex justify-between items-center z-[100]">
        <div className="font-serif text-2xl md:text-3xl font-medium tracking-wide text-charcoal">
          Brilho Intenso
        </div>

        <nav className="hidden lg:flex items-center gap-10">
           {navItems.map((item) => (
             <a 
               key={item.label} 
               href={item.href}
               onClick={(e) => smoothScrollTo(e, item.href)}
               className="text-[11px] font-bold uppercase tracking-[0.15em] text-charcoal/60 hover:text-terracotta transition-colors"
             >
               {item.label}
             </a>
           ))}
        </nav>

        <div className="flex items-center gap-4">
          <button className="hidden sm:block px-6 py-2 bg-white border border-terracotta/10 text-terracotta hover:bg-terracotta hover:text-white transition-all rounded-full text-[10px] font-bold uppercase tracking-widest shadow-sm">
            Contato
          </button>
          <button 
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="w-10 h-10 flex flex-col justify-center items-center gap-1.5 z-[110] relative focus:outline-none"
            aria-label="Toggle Menu"
          >
            <span className={`block w-6 h-[1.5px] bg-charcoal transition-all duration-500 ${isMenuOpen ? 'rotate-45 translate-y-[4.5px]' : ''}`} />
            <span className={`block w-6 h-[1.5px] bg-charcoal transition-all duration-500 ${isMenuOpen ? '-rotate-45 -translate-y-[4.5px]' : ''}`} />
          </button>
        </div>
      </div>

      {/* Mobile Menu Overlay */}
      <div 
        className={`fixed inset-0 z-[90] bg-cream/98 backdrop-blur-xl flex flex-col items-center justify-center transition-all duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] ${
          isMenuOpen ? 'opacity-100 translate-y-0' : 'opacity-0 -translate-y-full pointer-events-none'
        }`}
      >
        <div className="flex flex-col items-center gap-8">
          {navItems.map((item, index) => (
            <a 
              key={item.label}
              href={item.href}
              onClick={(e) => smoothScrollTo(e, item.href)}
              className={`text-3xl md:text-4xl font-serif text-charcoal hover:text-terracotta transition-all duration-500 transform ${
                isMenuOpen ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'
              }`}
              style={{ transitionDelay: `${200 + index * 100}ms` }}
            >
              {item.label}
            </a>
          ))}
          <button 
            className={`mt-8 px-10 py-4 bg-terracotta text-white rounded-full text-xs font-bold uppercase tracking-widest transform transition-all duration-700 ${
                isMenuOpen ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'
            }`}
            style={{ transitionDelay: `${200 + navItems.length * 100}ms` }}
          >
            Falar com Especialista
          </button>
        </div>
      </div>

      <div className="w-full max-w-4xl text-center mb-10 px-4 mt-12 md:mt-0 relative z-10">
        <h1 className="text-4xl md:text-6xl lg:text-7xl text-charcoal tracking-tight leading-tight">
          <span className="font-serif">Beleza que ilumina. </span>
          <br className="hidden md:block"/>
          <span className="font-serif italic text-terracotta">Resultados que transformam.</span>
        </h1>
        <p className="text-gray-500 font-sans text-xs md:text-sm uppercase tracking-[0.3em] pt-4">
          Estética avançada para a mulher contemporânea
        </p>
      </div>

      <div className="w-full px-4 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 relative z-10">
        <div className="animate-fade-left opacity-0" style={{ animationDelay: '0.2s' }}>
          <GridCard item={col1Items[0]} heightClass="h-[400px] md:h-[550px]" isLCP={true} />
        </div>
        
        <div className="animate-fade-down opacity-0 md:mt-12 lg:mt-24" style={{ animationDelay: '0.5s' }}>
          <GridCard item={col2Items[0]} heightClass="h-[400px] md:h-[550px]" isLCP={true} />
        </div>
        
        <div className="animate-fade-up opacity-0" style={{ animationDelay: '0.8s' }}>
          <GridCard item={col3Items[0]} heightClass="h-[400px] md:h-[550px]" />
        </div>
        
        <div className="animate-fade-right opacity-0 md:mt-12 lg:mt-24" style={{ animationDelay: '1.1s' }}>
          <GridCard item={col4Items[0]} heightClass="h-[400px] md:h-[550px]" />
        </div>
      </div>
    </section>
  );
};