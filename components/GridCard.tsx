
import React from 'react';
import { GridItem } from '../types';

interface GridCardProps {
  item: GridItem;
  heightClass?: string;
  isLCP?: boolean; // Nova prop para priorizar carregamento
}

export const GridCard: React.FC<GridCardProps> = React.memo(({ item, heightClass = "h-64", isLCP = false }) => {
  if (item.type === 'testimonial') {
    return (
      <div className={`relative group overflow-hidden rounded-2xl ${heightClass} w-full bg-cream-dark`}>
        <img 
          src={item.imageUrl} 
          alt={item.author || "Depoimento"} 
          // Atributos fundamentais para performance (CLS e LCP)
          width="400"
          height="600"
          loading={isLCP ? "eager" : "lazy"}
          /* Fix: Changed fetchpriority to fetchPriority to satisfy React/TypeScript types */
          fetchPriority={isLCP ? "high" : "auto"}
          decoding={isLCP ? "sync" : "async"}
          className="absolute inset-0 w-full h-full object-cover transform transition-transform duration-700 group-hover:scale-105"
          style={{ aspectRatio: '2/3' }}
        />
        
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-90" />
        
        <div className="absolute bottom-0 left-0 p-6 text-white w-full">
          <p className="text-lg md:text-xl font-medium leading-snug mb-4 text-white/95">
            "{item.quote}"
          </p>
          <div className="flex flex-col">
            <span className="text-[11px] font-bold uppercase tracking-widest text-white/70">
              {item.author}
            </span>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className={`relative flex flex-col items-center justify-center text-center p-6 rounded-2xl bg-cream-dark ${heightClass} transition-transform duration-300`}>
      <div className="w-full flex flex-col items-center justify-center space-y-3">
        {item.brandLogoComponent}
        {item.brandName && (
          <h3 className="font-serif text-2xl text-charcoal">{item.brandName}</h3>
        )}
        {item.brandSubtitle && (
          <p className="text-xs font-bold uppercase tracking-widest text-gray-500 max-w-[180px]">
            {item.brandSubtitle}
          </p>
        )}
      </div>
    </div>
  );
});