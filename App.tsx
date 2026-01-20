import React from 'react';
import { Hero } from './components/Hero';
import { AuthoritySection } from './components/AuthoritySection';
import { AboutSection } from './components/AboutSection';
import { EditorialSection } from './components/EditorialSection';
import { ProceduresSection } from './components/ProceduresSection';
import { ProfessionalsSection } from './components/ProfessionalsSection';
import { PromotionSection } from './components/PromotionSection';
import { Footer } from './components/Footer';

const App: React.FC = () => {
  return (
    <main className="w-full min-h-screen bg-cream text-charcoal antialiased">
      <Hero />
      <AuthoritySection />
      <AboutSection />
      <EditorialSection />
      <ProceduresSection />
      <ProfessionalsSection />
      <PromotionSection />
      <Footer />
    </main>
  );
};

export default App;