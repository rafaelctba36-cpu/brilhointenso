import React, { useEffect, useRef, useState } from 'react';

// Linear Interpolation helper for smooth physics
const lerp = (start: number, end: number, factor: number) => {
  return start + (end - start) * factor;
};

export const PromotionSection: React.FC = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const [isVisible, setIsVisible] = useState(false);
  
  // Refs to store scroll values without triggering re-renders
  const scrollState = useRef({
    target: 0,  // Where the user has scrolled to
    current: 0  // Where the animation currently is (lagging behind)
  });
  
  // Fix: Explicitly type nullable ref for requestAnimationFrame ID
  const requestRef = useRef<number | null>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.1 }
    );

    if (containerRef.current) {
      observer.observe(containerRef.current);
    }

    return () => observer.disconnect();
  }, []);

  // Animation Loop for Smooth Inertia
  useEffect(() => {
    const animate = () => {
      if (trackRef.current) {
        // Optimization: Calculate difference to avoid updating DOM if movement is negligible
        const diff = scrollState.current.target - scrollState.current.current;
        
        // Only trigger layout update/style change if there is a visible pixel difference
        // This saves CPU/GPU when the scroll is idle
        if (Math.abs(diff) > 0.0001) {
          scrollState.current.current = lerp(
            scrollState.current.current,
            scrollState.current.target,
            0.06 // Adjustable: Lower = heavier/smoother, Higher = snappier
          );

          // We have 2 slides, so width is 200%. 
          // We need to move from 0% to -50%.
          // Target calculation is 0 to 1.
          const translateX = scrollState.current.current * 50;
          
          // Use translate3d for hardware acceleration
          trackRef.current.style.transform = `translate3d(-${translateX}%, 0, 0)`;
        }
      }
      
      requestRef.current = requestAnimationFrame(animate);
    };

    requestRef.current = requestAnimationFrame(animate);

    return () => {
      if (requestRef.current) cancelAnimationFrame(requestRef.current);
    };
  }, []);

  // Scroll Listener - Only updates the TARGET, doesn't animate directly
  useEffect(() => {
    const handleScroll = () => {
      if (!containerRef.current) return;
      
      const rect = containerRef.current.getBoundingClientRect();
      const viewportHeight = window.innerHeight;
      
      const scrollDist = rect.height - viewportHeight;
      let scrolled = -rect.top;
      
      if (scrolled < 0) scrolled = 0;
      if (scrolled > scrollDist) scrolled = scrollDist;
      
      // Update target progress (0 to 1)
      const progress = scrollDist > 0 ? scrolled / scrollDist : 0;
      scrollState.current.target = progress;
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    // Initial calc
    handleScroll();
    
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    // Height: 250vh provides enough scroll runway for the transition
    <div id="orcamento" ref={containerRef} className="relative w-full h-[250vh] bg-cream">
      
      <div className="sticky top-0 w-full h-screen overflow-hidden">
        
        {/* Animated Entrance Wrapper */}
        <div 
          className="w-full h-full relative"
          style={{
            // Center Outwards Swipe Effect
            // Using a custom bezier that is extremely smooth at the end
            transition: 'clip-path 2.5s cubic-bezier(0.23, 1, 0.32, 1)',
            willChange: 'clip-path', // Performance optimization
            clipPath: isVisible 
              ? 'inset(0% 0% 0% 0%)' 
              : 'inset(0% 50% 0% 50%)'
          }}
        >
          {/* Horizontal Track */}
          <div 
            ref={trackRef}
            className="flex h-full w-[200%] will-change-transform"
          >
            
            {/* SLIDE 1: SKYLINE OFFER */}
            <div className="w-1/2 h-full relative">
              <div className="absolute inset-0">
                <img 
                  src="https://i.ibb.co/N2nS6RpJ/AQO6wg-Nne9rx-UZzipen-Ou-Zy-G9um-K4-Mu2.webp" 
                  alt="Promotion Background" 
                  loading="lazy"
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-black/40 mix-blend-multiply" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/50 to-black/30 opacity-90" />
                <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-black/20 via-black/40 to-black/80 opacity-60" />
              </div>

              <div className="relative z-10 w-full h-full flex flex-col items-center justify-center text-center px-6 max-w-4xl mx-auto">
                <div className={`overflow-hidden mb-4 md:mb-6 transition-all duration-1000 delay-500 ease-out ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
                  <span className="inline-block px-4 py-1 rounded-full border border-white/30 text-white text-[10px] font-bold uppercase tracking-[0.3em] backdrop-blur-md">
                    Oferta Especial
                  </span>
                </div>

                <h2 className={`font-serif text-5xl md:text-8xl lg:text-9xl text-white mb-4 md:mb-6 leading-none transition-all duration-1000 delay-700 ease-out ${isVisible ? 'opacity-100 scale-100' : 'opacity-0 scale-95'}`}>
                  SKYLINE
                </h2>

                <p className={`font-sans text-white text-sm md:text-lg max-w-lg mx-auto mb-8 md:mb-10 leading-relaxed font-light tracking-wide transition-all duration-1000 delay-900 ease-out drop-shadow-md ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
                  No seu primeiro agendamento garanta de brinde um ácido importado.
                </p>

                <div className={`transition-all duration-1000 delay-1000 ease-out ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
                  <button className="group relative px-8 md:px-10 py-3 md:py-4 bg-white text-charcoal overflow-hidden rounded-full text-xs font-bold uppercase tracking-widest shadow-2xl transition-transform duration-300 hover:scale-105">
                    <span className="relative z-10 group-hover:text-white transition-colors duration-300">AGENDAR AGORA</span>
                    <div className="absolute inset-0 bg-terracotta transform scale-x-0 group-hover:scale-x-100 transition-transform duration-500 origin-left ease-out" />
                  </button>
                  <p className="mt-4 text-white/50 text-[10px] uppercase tracking-widest">
                    *Válido até 30/04
                  </p>
                </div>
              </div>
            </div>

            {/* SLIDE 2: ACID PRODUCT DETAILS */}
            <div className="w-1/2 h-full relative bg-[#121212]">
              <div className="flex flex-col md:flex-row w-full h-full">
                  
                  {/* Left Column: Image */}
                  <div className="w-full md:w-1/2 h-1/2 md:h-full relative overflow-hidden group">
                    <img 
                      src="https://i.ibb.co/M5j7WThn/AQPQ06nt1ioj8b2es-Bqk-XGt-Qs8-DLU5-C3.webp" 
                      alt="Luminous Acid Product" 
                      loading="lazy"
                      className="w-full h-full object-cover transition-transform duration-[3000ms] ease-out hover:scale-110"
                    />
                    <div className="absolute inset-0 bg-gradient-to-r from-transparent to-[#121212] opacity-50 md:opacity-100 md:bg-gradient-to-l md:from-[#121212] md:via-transparent md:to-transparent" />
                    <div className="absolute bottom-6 left-6 md:hidden text-white/80 text-[10px] uppercase tracking-widest">
                      Tecnologia Suíça
                    </div>
                  </div>

                  {/* Right Column: Content */}
                  <div className="w-full md:w-1/2 h-1/2 md:h-full flex items-center justify-center p-6 md:p-16 relative">
                    <div className="max-w-md text-left space-y-4 md:space-y-8">
                      
                      <div className="space-y-2">
                        <span className="text-terracotta text-[10px] md:text-xs font-bold tracking-[0.3em] uppercase block">
                            Edição Limitada
                        </span>
                        <h3 className="font-serif text-3xl md:text-5xl lg:text-6xl text-[#F5F0E6] leading-tight">
                          Luminous <br/>
                          <span className="italic text-white/60">Elixir</span>
                        </h3>
                      </div>

                      <div className="w-12 h-[1px] bg-terracotta/40 hidden md:block" />

                      <p className="font-sans text-gray-400 text-xs md:text-base leading-relaxed font-light">
                        Uma obra-prima da cosmetologia moderna. Este complexo ácido combina 
                        <span className="text-white mx-1">retinóides de liberação lenta</span> 
                        com ouro coloidal para promover uma renovação celular profunda enquanto você dorme.
                      </p>

                      <ul className="space-y-2 md:space-y-3 pt-2">
                        {[
                          "Redução visível de linhas finas",
                          "Uniformização do tom da pele",
                          "Luminosidade imediata"
                        ].map((benefit, i) => (
                          <li key={i} className="flex items-center text-xs md:text-sm text-gray-300 font-light tracking-wide">
                            <span className="w-1.5 h-1.5 rounded-full bg-terracotta mr-3" />
                            {benefit}
                          </li>
                        ))}
                      </ul>

                      <div className="pt-4 md:pt-6">
                        <button className="text-xs font-bold uppercase tracking-widest text-white border-b border-white/30 pb-1 hover:border-terracotta hover:text-terracotta transition-all duration-300">
                          Descobrir Fórmula
                        </button>
                      </div>

                    </div>

                    {/* Decorative background element */}
                    <div className="absolute top-10 right-10 w-24 h-24 border border-white/5 rounded-full animate-[spin_10s_linear_infinite] pointer-events-none hidden md:block" />
                  </div>
              </div>
            </div>

          </div>
        </div>
      </div>
    </div>
  );
};