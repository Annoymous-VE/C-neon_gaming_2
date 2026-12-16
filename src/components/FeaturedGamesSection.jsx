import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { RotateCcw } from 'lucide-react';
import { AnimatedContent } from './ui/AnimatedContent';
import { OrbitCarousel } from './ui/OrbitCarousel';

/**
 * Section 4: Featured Games Discovery Orbit.
 * Displays equal-sized tall cards in a 3D circular orbit carousel (preset: orbit, aspect: tall, intro: assemble).
 * Genre filter pills were removed from this section per user request; Hero search & Genres section still filter cleanly.
 */
export function FeaturedGamesSection({
  games,
  activeGenre,
  searchQuery,
  onClearFilters,
  onOpenGame,
}) {
  const sectionRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'end start'],
  });
  const glowY = useTransform(scrollYProgress, [0, 1], [60, -60]);

  const hasFilters = activeGenre !== 'all' || searchQuery.trim().length > 0;

  return (
    <section
      id="games"
      ref={sectionRef}
      className="relative overflow-hidden bg-[#070A14] py-20 sm:py-28"
    >
      {/* Patterned Background: Cyber dot-matrix + blueprint grid */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          backgroundImage:
            'radial-gradient(rgba(52, 216, 255, 0.2) 1px, transparent 1px), linear-gradient(to right, rgba(150, 91, 255, 0.06) 1px, transparent 1px), linear-gradient(to bottom, rgba(150, 91, 255, 0.06) 1px, transparent 1px)',
          backgroundSize: '24px 24px, 96px 96px, 96px 96px',
        }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#070A14] via-transparent to-[#070A14]"
      />

      {/* Scroll-linked purple ambient nebula */}
      <motion.div
        aria-hidden="true"
        style={{ y: glowY }}
        className="pointer-events-none absolute -right-40 top-1/4 h-[460px] w-[460px] rounded-full bg-[#965BFF]/14 blur-[140px]"
      />

      <div className="relative z-10 mx-auto max-w-[1280px] px-5 sm:px-8">
        <AnimatedContent variant="clip-up">
          <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <div>
              <div className="flex items-center gap-3">
                <span className="font-mono-label text-xs uppercase tracking-[0.2em] text-[#965BFF]">
                  Game Discovery
                </span>
                <span className="font-mono-label inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-[#111525] px-2.5 py-0.5 text-[11px] text-[#34D8FF]">
                  <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-[#34D8FF]" />
                  {games.length} {games.length === 1 ? 'title' : 'titles'}
                </span>
              </div>
              <h2 className="font-display mt-2 text-3xl font-bold text-white sm:text-4xl">
                Featured Games
              </h2>
              <p className="mt-2 max-w-xl text-sm text-[#A6A6C3] sm:text-base">
                Drag or click any card in the orbital ring to focus a title and explore its world.
              </p>
            </div>

            {hasFilters && (
              <button
                type="button"
                onClick={onClearFilters}
                className="inline-flex w-fit cursor-pointer items-center gap-2 rounded-full border border-white/15 bg-[#111525] px-4 py-2 text-xs font-medium text-[#A6A6C3] transition-colors hover:border-[#34D8FF]/50 hover:text-white active:scale-95"
              >
                <RotateCcw className="h-3.5 w-3.5" />
                <span>Reset Filters</span>
              </button>
            )}
          </div>
        </AnimatedContent>

        {/* Empty State or 3D Orbit Carousel */}
        {games.length === 0 ? (
          <div className="mt-12 rounded-2xl border border-white/10 bg-[#0B1020] p-12 text-center">
            <p className="font-display text-xl font-semibold text-white">
              No games match your current filter.
            </p>
            <p className="mt-2 text-sm text-[#A6A6C3]">
              Try clearing your search query or switching back to all genres.
            </p>
            <button
              type="button"
              onClick={onClearFilters}
              className="mt-6 inline-flex cursor-pointer items-center gap-2 rounded-full bg-white px-6 py-2.5 text-sm font-semibold text-[#05060B] transition-opacity hover:opacity-90"
            >
              Show All Games
            </button>
          </div>
        ) : (
          <OrbitCarousel items={games} onSelectItem={onOpenGame} />
        )}
      </div>
    </section>
  );
}
