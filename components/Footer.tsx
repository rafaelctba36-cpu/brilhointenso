import React from 'react';

export const Footer: React.FC = () => {
  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  };

  return (
    <footer className="bg-[#050505] text-[#F5F0E6] pt-16 md:pt-24 pb-8 md:pb-12 px-6 md:px-12 border-t border-white/5 relative overflow-hidden">
      
      {/* Massive Brand Watermark - Decorative */}
      <div className="absolute top-0 left-0 w-full overflow-hidden pointer-events-none opacity-[0.03]">
        <h1 className="text-[20vw] font-serif text-center leading-[0.8] tracking-tighter text-white whitespace-nowrap">
          BRILHO INTENSO
        </h1>
      </div>

      <div className="max-w-[1800px] mx-auto relative z-10">
        
        {/* Main Grid */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-8 mb-16 md:mb-24">
          
          {/* Col 1: Brand & Address (4 cols) */}
          <div className="md:col-span-4 flex flex-col justify-between h-full">
            <div className="mb-8">
              <h2 className="text-xl md:text-2xl font-serif mb-4 md:mb-6">Brilho Intenso</h2>
              <p className="text-white/40 text-sm font-sans leading-relaxed max-w-xs">
                Avenida Faria Lima, 4500 <br />
                Jardim Paulistano, São Paulo - SP <br />
                04538-133
              </p>
            </div>
            <div>
              <a href="mailto:contato@brilhointenso.com.br" className="text-sm text-white/60 hover:text-terracotta transition-colors duration-300">
                contato@brilhointenso.com.br
              </a>
              <br />
              <span className="text-sm text-white/40 mt-2 block">+55 11 99999-9999</span>
            </div>
          </div>

          {/* Col 2: Navigation (4 cols) */}
          <div className="md:col-span-4 flex gap-12 md:gap-24">
            <div>
              <span className="text-[10px] font-bold tracking-[0.2em] uppercase text-terracotta mb-4 md:mb-6 block">Menu</span>
              <ul className="space-y-3 md:space-y-4">
                {['Home', 'Sobre', 'Procedimentos', 'Especialistas', 'Blog'].map((item) => (
                  <li key={item}>
                    <a href="#" className="text-sm text-white/60 hover:text-white transition-colors duration-300 font-light">
                      {item}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <span className="text-[10px] font-bold tracking-[0.2em] uppercase text-terracotta mb-4 md:mb-6 block">Social</span>
              <ul className="space-y-3 md:space-y-4">
                {['Instagram', 'LinkedIn', 'WhatsApp'].map((item) => (
                  <li key={item}>
                    <a href="#" className="text-sm text-white/60 hover:text-white transition-colors duration-300 font-light">
                      {item}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Col 3: Newsletter (4 cols) */}
          <div className="md:col-span-4">
             <span className="text-[10px] font-bold tracking-[0.2em] uppercase text-terracotta mb-4 md:mb-6 block">Newsletter</span>
             <p className="text-white/40 text-sm font-light mb-6">
               Receba atualizações exclusivas sobre novos protocolos e convites para eventos.
             </p>
             <form className="group relative">
               <input 
                 type="email" 
                 placeholder="Seu e-mail" 
                 className="w-full bg-transparent border-b border-white/20 py-4 text-white text-sm focus:outline-none focus:border-terracotta transition-colors duration-300 placeholder:text-white/20"
               />
               <button 
                type="button"
                className="absolute right-0 top-1/2 -translate-y-1/2 text-[10px] font-bold uppercase tracking-widest text-white/40 hover:text-terracotta transition-colors duration-300"
               >
                 Assinar
               </button>
             </form>
          </div>

        </div>

        {/* Bottom Bar */}
        <div className="flex flex-col md:flex-row justify-between items-center border-t border-white/10 pt-8 gap-4 md:gap-0">
          
          <p className="text-[10px] text-white/30 uppercase tracking-widest text-center md:text-left">
            © 2025 Brilho Intenso. Todos os direitos reservados.
          </p>

          <div className="flex items-center gap-6">
             <a href="#" className="text-[10px] text-white/30 hover:text-white uppercase tracking-widest transition-colors">Privacidade</a>
             <a href="#" className="text-[10px] text-white/30 hover:text-white uppercase tracking-widest transition-colors">Termos</a>
             
             {/* Back to Top Button */}
             <button 
              onClick={scrollToTop}
              className="ml-4 md:ml-8 w-10 h-10 rounded-full border border-white/10 flex items-center justify-center hover:bg-terracotta hover:border-terracotta transition-all duration-300 group"
              aria-label="Voltar ao topo"
             >
               <svg 
                className="w-4 h-4 text-white/50 group-hover:text-white transition-colors" 
                fill="none" 
                viewBox="0 0 24 24" 
                stroke="currentColor"
               >
                 <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M5 10l7-7m0 0l7 7m-7-7v18" />
               </svg>
             </button>
          </div>

        </div>
      </div>
    </footer>
  );
};