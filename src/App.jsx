import React, { useMemo, useState, useEffect } from 'react';
import { MotionConfig } from 'framer-motion';
import { GAMES, NAV_LINKS } from './data/nexusData';
import { filterGames } from './utils/gameFilters';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { GameWallSection } from './components/GameWallSection';
import { FeaturedGamesSection } from './components/FeaturedGamesSection';
import { CinematicShowcase } from './components/CinematicShowcase';
import { CultureSection } from './components/CultureSection';
import { FinalCta } from './components/FinalCta';
import { Footer } from './components/Footer';
import { DetailModal } from './components/DetailModal';
import { NeonScrollProgress } from './components/ui/NeonScrollProgress';

/**
 * NEXUS — Beyond Gaming
 * Root application orchestrating discovery state, section navigation, and reduced-motion config.
 */
export function App() {
  const [activeSection, setActiveSection] = useState('discover');
  const [activeGenre, setActiveGenre] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [modalItem, setModalItem] = useState(null);

  const filteredGames = useMemo(
    () => filterGames(GAMES, activeGenre, searchQuery),
    [activeGenre, searchQuery]
  );

  // Track which section is currently in view for the navbar indicator
  useEffect(() => {
    const sectionIds = NAV_LINKS.map((link) => link.id);
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries.find((entry) => entry.isIntersecting);
        if (visible?.target?.id) {
          setActiveSection(visible.target.id);
        }
      },
      { rootMargin: '-35% 0px -55% 0px' }
    );

    sectionIds.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  // Support deep-linking via URL hash (e.g. /#wall, /#games)
  useEffect(() => {
    const hash = window.location.hash?.slice(1);
    if (!hash) return;
    const target = document.getElementById(hash);
    if (target) {
      target.scrollIntoView({ behavior: 'auto', block: 'start' });
    }
  }, []);

  const scrollToSection = (sectionId) => {
    const el = document.getElementById(sectionId);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const handleSelectGenre = (genreId) => {
    setActiveGenre(genreId);
    scrollToSection('games');
  };

  const handleClearFilters = () => {
    setActiveGenre('all');
    setSearchQuery('');
  };

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen overflow-x-clip bg-[#05060B] text-white">
        <NeonScrollProgress />
        <Navbar activeSection={activeSection} onNavigate={scrollToSection} />

        <main>
          <Hero
            searchQuery={searchQuery}
            onSearchChange={setSearchQuery}
            onSearchSubmit={() => scrollToSection('games')}
            onSelectQuickCategory={handleSelectGenre}
            onExploreGames={() => scrollToSection('games')}
            onDiscoverWorlds={() => scrollToSection('showcase')}
            matchCount={filteredGames.length}
          />

          <GameWallSection
            onOpenGame={(game) => setModalItem({ type: 'game', data: game })}
          />

          <FeaturedGamesSection
            games={filteredGames}
            activeGenre={activeGenre}
            searchQuery={searchQuery}
            onClearFilters={handleClearFilters}
            onOpenGame={(game) => setModalItem({ type: 'game', data: game })}
          />

          <CinematicShowcase />

          <CultureSection
            onOpenCulture={(culture) =>
              setModalItem({ type: 'culture', data: culture })
            }
          />

          <FinalCta onExploreGames={() => scrollToSection('games')} />
        </main>

        <Footer
          onNavigate={scrollToSection}
          onSelectGenre={handleSelectGenre}
        />

        <DetailModal
          item={modalItem}
          onClose={() => setModalItem(null)}
          onFilterGenre={handleSelectGenre}
        />
      </div>
    </MotionConfig>
  );
}

export default App;
