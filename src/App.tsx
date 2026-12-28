/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { MotionConfig } from 'framer-motion';
import { Header } from './components/Header';
import { HeroSection } from './components/HeroSection';
import { FeaturedShowcase } from './components/FeaturedShowcase';
import { PortfolioGrid } from './components/PortfolioGrid';
import { CapabilitiesAndProof } from './components/CapabilitiesAndProof';
import { ContactSection } from './components/ContactSection';
import { CaseStudyModal } from './components/CaseStudyModal';
import { PORTFOLIO_ITEMS, type PortfolioItem } from './data/portfolioData';

export default function App() {
  const [selectedProjectId, setSelectedProjectId] = useState<string | null>(null);
  const [prefillSubject, setPrefillSubject] = useState<string | undefined>(undefined);

  const selectedIndex = selectedProjectId
    ? PORTFOLIO_ITEMS.findIndex((item) => item.id === selectedProjectId)
    : -1;
  const selectedItem: PortfolioItem | null =
    selectedIndex >= 0 ? PORTFOLIO_ITEMS[selectedIndex] : null;

  const handleOpenById = (id: string) => setSelectedProjectId(id);

  const handlePrevProject = () => {
    if (selectedIndex < 0) return;
    const prevIdx = (selectedIndex - 1 + PORTFOLIO_ITEMS.length) % PORTFOLIO_ITEMS.length;
    setSelectedProjectId(PORTFOLIO_ITEMS[prevIdx].id);
  };

  const handleNextProject = () => {
    if (selectedIndex < 0) return;
    const nextIdx = (selectedIndex + 1) % PORTFOLIO_ITEMS.length;
    setSelectedProjectId(PORTFOLIO_ITEMS[nextIdx].id);
  };

  const handleRequestSimilar = (item: PortfolioItem) => {
    setPrefillSubject(item.title);
    setSelectedProjectId(null);
    const contactEl = document.getElementById('contact');
    if (contactEl) {
      contactEl.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-[#32363c] text-[#eef0f3]">
        <Header />

        <main>
          <HeroSection />
          <FeaturedShowcase onOpenProject={handleOpenById} />
          <PortfolioGrid onSelectProject={(item) => setSelectedProjectId(item.id)} />
          <CapabilitiesAndProof />
          <ContactSection prefillSubject={prefillSubject} />
        </main>

        <CaseStudyModal
          item={selectedItem}
          onClose={() => setSelectedProjectId(null)}
          onPrev={handlePrevProject}
          onNext={handleNextProject}
          onRequestSimilar={handleRequestSimilar}
        />
      </div>
    </MotionConfig>
  );
}
