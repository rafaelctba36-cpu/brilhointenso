import React from 'react';

// Elegant SVG Icons
const SparkleIcon = () => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
    <path d="M9.937 15.5A2 2 0 0 0 8.5 14.063l-6.135-1.582a.5.5 0 0 1 0-.962l6.135-1.583A2 2 0 0 0 9.937 8.5l1.582-6.135a.5.5 0 0 1 .963 0l1.583 6.135a2 2 0 0 0 1.437 1.437l6.135 1.583a.5.5 0 0 1 0 .962l-6.135 1.583a2 2 0 0 0-1.437 1.437l-1.583 6.135a.5.5 0 0 1-.963 0z" />
  </svg>
);

const DiamondIcon = () => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
    <path d="M2.7 10.3a2.41 2.41 0 0 0 0 3.4l8.3 8.3a2.41 2.41 0 0 0 3.4 0l8.3-8.3a2.41 2.41 0 0 0 0-3.4L14.4 2a2.41 2.41 0 0 0-3.4 0L2.7 10.3z" />
    <path d="M6 13h12" />
  </svg>
);

const CertificateIcon = () => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
    <circle cx="12" cy="8" r="6" />
    <path d="M15.477 12.89 17 22l-5-3-5 3 1.523-9.11" />
  </svg>
);

const LeafIcon = () => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
    <path d="M11 20A7 7 0 0 1 9.8 6.1C15.5 5 17 4.48 19 2c1 2 2 4.18 2 8 0 5.5-4.79 8.55-9.59 10H11Z" />
    <path d="M8 14s1.5 2 4 2.5" />
  </svg>
);

const features = [
  {
    title: "Atendimento humanizado e exclusivo",
    icon: <SparkleIcon />,
    description: "Sua jornada é única, assim como nosso atendimento."
  },
  {
    title: "Tecnologia de ponta e protocolos avançados",
    icon: <DiamondIcon />,
    description: "Inovação científica a favor da sua beleza."
  },
  {
    title: "Profissionais altamente qualificados",
    icon: <CertificateIcon />,
    description: "Especialistas dedicados à excelência técnica."
  },
  {
    title: "Resultados naturais e duradouros",
    icon: <LeafIcon />,
    description: "Realçando sua essência sem perder a identidade."
  }
];

export const AuthoritySection: React.FC = () => {
  return (
    <section className="w-full bg-cream py-16 md:py-32 px-4 md:px-8 lg:px-16 relative overflow-hidden">
      {/* Decorative Background Element */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[120%] h-[1px] bg-gradient-to-r from-transparent via-terracotta/20 to-transparent" />

      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-12 md:mb-20 space-y-4 md:space-y-6">
          <h2 className="text-3xl md:text-5xl text-charcoal leading-tight">
            <span className="font-serif block mb-2">Mais do que estética.</span>
            <span className="font-serif italic text-terracotta">Uma experiência completa de cuidado.</span>
          </h2>
          
          <div className="w-16 h-0.5 bg-terracotta/30 mx-auto my-6" />

          <p className="font-sans text-gray-600 text-base md:text-xl leading-relaxed font-light px-2">
            Não acreditamos em padrões. Acreditamos em identidade, autenticidade e resultados que respeitam sua individualidade.
            <br className="hidden md:block" />
            Cada protocolo é desenvolvido com base na sua história, no seu corpo e nos seus objetivos.
          </p>
        </div>

        {/* Features Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-8">
          {features.map((feature, index) => (
            <div 
              key={index}
              className="group relative bg-white rounded-sm p-6 md:p-8 hover:shadow-[0_20px_40px_-15px_rgba(166,124,82,0.15)] transition-all duration-500 ease-out border border-transparent hover:border-terracotta/20 hover:-translate-y-2 flex flex-col items-center text-center h-full"
            >
              {/* Icon Circle - Minimalist Version */}
              <div className="w-14 h-14 md:w-16 md:h-16 rounded-full border border-terracotta/20 bg-cream flex items-center justify-center text-terracotta mb-4 md:mb-6 group-hover:scale-105 transition-transform duration-500 group-hover:bg-terracotta group-hover:text-white group-hover:border-terracotta">
                <div className="w-6 h-6 md:w-8 md:h-8">
                  {feature.icon}
                </div>
              </div>

              {/* Title */}
              <h3 className="font-serif text-lg md:text-xl text-charcoal mb-3 group-hover:text-terracotta transition-colors duration-300">
                {feature.title}
              </h3>

              {/* Description */}
              <p className="font-sans text-sm text-gray-500 leading-relaxed opacity-80">
                {feature.description}
              </p>

              {/* Decorative corner */}
              <div className="absolute top-4 right-4 w-1.5 h-1.5 rounded-full bg-terracotta opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};