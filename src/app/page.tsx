'use client';

import { useCallback, useState } from 'react';
import { motion } from 'framer-motion';
import { LandingNav } from '@/components/landing/LandingNav';
import { WelcomeSplash } from '@/components/landing/WelcomeSplash';
import { WelcomeHero } from '@/components/landing/WelcomeHero';
import { TransformationStage } from '@/components/landing/TransformationStage';
import { ScrollShowcase } from '@/components/landing/ScrollShowcase';
import { CreatorSection } from '@/components/landing/CreatorSection';

export default function HomePage() {
  const [heroReady, setHeroReady] = useState(false);

  const handleRevealStart = useCallback(() => {
    setHeroReady(true);
  }, []);

  return (
    <div className="min-h-screen bg-[#09090B] text-[#F4F4F5] overflow-x-clip">
      <WelcomeSplash onRevealStart={handleRevealStart} />

      <motion.div
        initial={{ opacity: 0.7 }}
        animate={heroReady ? { opacity: 1 } : { opacity: 0.7 }}
        transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
      >
        <LandingNav />
        <main>
          <WelcomeHero ready={heroReady} />
          <TransformationStage />
          <ScrollShowcase />
          <CreatorSection />
        </main>
      </motion.div>
    </div>
  );
}
