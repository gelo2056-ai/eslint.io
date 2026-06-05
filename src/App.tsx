import { useSmoothScroll } from './hooks/useSmoothScroll';
import { Navigation } from './components/Navigation';
import { HeroSection } from './sections/HeroSection';
import { AboutSection } from './sections/AboutSection';
import { WorldSection } from './sections/WorldSection';
import { CharactersSection } from './sections/CharactersSection';
import { FeaturesSection } from './sections/FeaturesSection';
import { AwardsSection } from './sections/AwardsSection';
import { FooterSection } from './sections/FooterSection';

export default function App() {
  useSmoothScroll();

  return (
    <div className="relative" style={{ background: 'var(--bg-void)' }}>
      <Navigation />
      <main>
        <HeroSection />
        <AboutSection />
        <WorldSection />
        <CharactersSection />
        <FeaturesSection />
        <AwardsSection />
      </main>
      <FooterSection />
    </div>
  );
}
