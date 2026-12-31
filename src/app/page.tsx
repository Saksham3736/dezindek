import { LandingNav } from '@/components/landing/LandingNav';
import { WelcomeHero } from '@/components/landing/WelcomeHero';
import { TransformationStage } from '@/components/landing/TransformationStage';
import { ScrollShowcase } from '@/components/landing/ScrollShowcase';
import { CreatorSection } from '@/components/landing/CreatorSection';

export default function HomePage() {
  return (
    <div className="min-h-screen bg-[#09090B] text-[#F4F4F5] overflow-x-clip">
      <LandingNav />
      <main>
        <WelcomeHero />
        <TransformationStage />
        <ScrollShowcase />
        <CreatorSection />
      </main>
    </div>
  );
}
