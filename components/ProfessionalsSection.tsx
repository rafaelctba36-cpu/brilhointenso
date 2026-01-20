import React, { useEffect, useRef, useState } from 'react';

const ProfessionalCard: React.FC<{ 
  name: string; 
  role: string; 
  description: string; 
  image: string; 
  delay: number;
  isVisible: boolean;
}> = ({ name, role, description, image, delay, isVisible }) => {
  return (
    <div 
      className={`group flex flex-col items-center text-center transform transition-all duration-[1500ms] ease-out`}
      style={{ 
        transitionDelay: `${delay}ms`,
        opacity: isVisible ? 1 : 0,
        transform: isVisible ? 'translateY(0)' : 'translateY(60px)'
      }}
    >
      {/* Image Container with elegant hover effect */}
      <div className="w-full aspect-[3/4] overflow-hidden mb-6 md:mb-8 relative">
        <div className="absolute inset-0 bg-terracotta/10 group-hover:bg-transparent transition-colors duration-500 z-10 mix-blend-multiply" />
        <img 
          src={image} 
          alt={name} 
          loading="lazy"
          className="w-full h-full object-cover transition-transform duration-[2000ms] ease-out group-hover:scale-110 grayscale group-hover:grayscale-0"
        />
        {/* Thin border frame */}
        <div className="absolute inset-4 border border-white/20 z-20 transition-all duration-500 group-hover:inset-2 group-hover:border-white/40" />
      </div>

      {/* Text Content */}
      <div className="max-w-xs space-y-2 md:space-y-3">
        <span className="text-[10px] tracking-[0.25em] uppercase text-terracotta font-bold block mb-1">
          {role}
        </span>
        <h3 className="font-serif text-2xl md:text-3xl text-charcoal">
          {name}
        </h3>
        <div className="w-8 h-[1px] bg-terracotta/30 mx-auto my-3 md:my-4 group-hover:w-16 transition-all duration-500" />
        <p className="font-sans text-sm text-gray-500 leading-relaxed opacity-90">
          {description}
        </p>
      </div>

      {/* Social/Contact minimal link */}
      <button className="mt-4 md:mt-6 text-xs font-bold uppercase tracking-widest text-charcoal/40 group-hover:text-terracotta transition-colors duration-300 pb-1 border-b border-transparent group-hover:border-terracotta">
        Ver Perfil
      </button>
    </div>
  );
};

export const ProfessionalsSection: React.FC = () => {
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        // Trigger earlier (0.15) to start the curve expansion as it enters viewport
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
    <div id="profissionais" className="bg-charcoal"> {/* Outer wrapper matching previous section color. Removed bottom padding to eliminate black bar gap. */}
      <section 
        ref={sectionRef}
        className="w-full bg-cream min-h-screen relative overflow-hidden transition-all duration-[2000ms] ease-[cubic-bezier(0.22,1,0.36,1)]"
        style={{
            // The Curve Swipe Effect using clip-path
            // Starts as a rounded arch pushed down, expands to full rectangle
            clipPath: isVisible 
              ? 'inset(0% 0% 0% 0% round 0 0 0 0)' 
              : 'inset(10% 2% 0% 2% round 50% 50% 0 0)'
        }}
      >
        <div className="max-w-[1800px] mx-auto px-6 md:px-12 py-16 md:py-32">
            
            {/* Header */}
            <div className={`flex flex-col items-center text-center mb-12 md:mb-32 transform transition-all duration-[1500ms] delay-300 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-20'}`}>
                <span className="text-terracotta text-xs font-bold tracking-[0.2em] uppercase mb-4 md:mb-6">
                    Corpo Clínico
                </span>
                <h2 className="text-4xl md:text-7xl text-charcoal font-serif mb-4 md:mb-6">
                    Nossos <span className="italic text-terracotta">Especialistas</span>
                </h2>
                <p className="max-w-lg text-gray-500 text-sm md:text-base leading-relaxed">
                    Uma equipe multidisciplinar de mulheres visionárias, unidas pela busca incansável da excelência técnica e do olhar artístico.
                </p>
            </div>

            {/* Grid */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-10 md:gap-16 lg:gap-24">
                
                <ProfessionalCard 
                  name="Dra. Helena Bittencourt"
                  role="Dermatologista | CRM 12345"
                  description="Referência nacional em rejuvenescimento facial. Combina tecnologias de ponta com injetáveis para criar resultados que preservam a identidade única de cada paciente."
                  image="https://i.ibb.co/mFNzMx9L/AQN2j-CYyd4-K466-CTKq-OCbsbqdk-Lg0c-FP.webp"
                  delay={500}
                  isVisible={isVisible}
                />

                <ProfessionalCard 
                  name="Dra. Renata Sales"
                  role="Cirurgiã Plástica | CRM 67890"
                  description="Especialista em contorno corporal e facial. Sua abordagem 'Deep Plane' privilegia a naturalidade extrema e cicatrizes imperceptíveis, redefinindo o conceito de lifting."
                  image="https://i.ibb.co/nNJ7xXDW/AQPHmr-Pei-Kj-TJl-RDrwar6-C-JQ0q-EWui6.webp"
                  delay={700}
                  isVisible={isVisible}
                />

                <ProfessionalCard 
                  name="Marina Dias"
                  role="Biomédica Esteta | CRBM 4455"
                  description="Mestre em cosmetologia e tecnologias a laser. Responsável pelos protocolos de qualidade de pele (Skin Quality) que garantem o famoso 'Glow' da clínica."
                  image="https://i.ibb.co/Dg5STF5x/AQNW3-XHrxnxf-IMt-Ct-Pgl9-YPBJq-IZ2-It-S.webp"
                  delay={900}
                  isVisible={isVisible}
                />

            </div>

            {/* Bottom Action */}
            <div className={`mt-16 md:mt-24 w-full flex justify-center transform transition-all duration-[1500ms] delay-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-20'}`}>
                <button className="px-8 md:px-10 py-3 md:py-4 bg-white text-terracotta border border-terracotta/20 rounded-full text-xs font-bold uppercase tracking-widest hover:bg-terracotta hover:text-white transition-all duration-500 shadow-xl shadow-terracotta/10">
                    Agendar Avaliação
                </button>
            </div>

        </div>
      </section>
    </div>
  );
};