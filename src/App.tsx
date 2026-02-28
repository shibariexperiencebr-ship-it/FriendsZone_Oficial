import { useState } from 'react';
import { HelmetProvider } from 'react-helmet-async';
import { Navbar } from '@/components/Navbar';
import { Hero } from '@/components/Hero';
import { LogoTicker } from '@/components/LogoTicker';
import { ProblemSection } from '@/components/ProblemSection';
import { VideoSection } from '@/components/VideoSection';
import { Features } from '@/components/Features';
import { Testimonials } from '@/components/Testimonials';
import { ContentSlider } from '@/components/ContentSlider';
import { StepsSection } from '@/components/StepsSection';
import { Pricing } from '@/components/Pricing';
import { SecuritySection } from '@/components/SecuritySection';
import { FAQ } from '@/components/FAQ';
import { Footer } from '@/components/Footer';
import { SEO } from '@/components/SEO';
import { WhatsAppButton } from '@/components/WhatsAppButton';
import { ExitIntentPopup } from '@/components/ExitIntentPopup';
import { LegalModal, TERMS_CONTENT, PRIVACY_CONTENT } from '@/components/LegalModal';

export default function App() {
  const [isTermsOpen, setIsTermsOpen] = useState(false);
  const [isPrivacyOpen, setIsPrivacyOpen] = useState(false);

  return (
    <HelmetProvider>
      <div className="min-h-screen bg-[#0a0a0a] text-white font-sans selection:bg-blue-500/30">
        <SEO />
        <Navbar />
        <main>
          <Hero />
          <LogoTicker />
          <VideoSection />
          <Features />
          <ProblemSection />
          <ContentSlider title="Filmes em Alta" type="movies" />
          <StepsSection />
          <Pricing />
          <SecuritySection />
          <Testimonials />
          <ContentSlider title="Séries Populares" type="series" />
          <FAQ />
        </main>
        <Footer 
          onOpenTerms={() => setIsTermsOpen(true)} 
          onOpenPrivacy={() => setIsPrivacyOpen(true)} 
        />
        
        <WhatsAppButton />
        <ExitIntentPopup />
        
        <LegalModal 
          isOpen={isTermsOpen} 
          onClose={() => setIsTermsOpen(false)} 
          title="Termos de Uso" 
          content={TERMS_CONTENT} 
        />
        
        <LegalModal 
          isOpen={isPrivacyOpen} 
          onClose={() => setIsPrivacyOpen(false)} 
          title="Política de Privacidade" 
          content={PRIVACY_CONTENT} 
        />
      </div>
    </HelmetProvider>
  );
}
