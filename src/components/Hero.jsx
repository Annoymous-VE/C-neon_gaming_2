import React, { useRef, useState } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { Search, ArrowRight, Sparkles } from 'lucide-react';
import { AuroraBackground } from './ui/AuroraBackground';
import { ParticlesBackground } from './ui/ParticlesBackground';
import { SplitText } from './ui/SplitText';
import { QUICK_CATEGORIES } from '../data/nexusData';

/**
 * Phase 2: Cinematic Split Hero.
 * Desktop: Left ~44% headline, search, and CTAs; Right ~56% seamlessly blended gaming artwork
 * with pointer-based parallax, scroll-exit parallax, aurora lighting, and floating particles.
 */
export function Hero({
  searchQuery,
  onSearchChange,
  onSearchSubmit,
  onSelectQuickCategory,
  onExploreGames,
  onDiscoverWorlds,
  matchCount,
}) {
  const heroRef = useRef(null);
  const [pointer, setPointer] = useState({ x: 50, y: 50, parallaxX: 0, parallaxY: 0 });

  // Scroll-linked parallax handoff into the next section
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start'],
  });
  const artScrollY = useTransform(scrollYProgress, [0, 1], ['0%', '14%']);
  const artScrollScale = useTransform(scrollYProgress, [0, 1], [1, 1.08]);
  const contentScrollY = useTransform(scrollYProgress, [0, 1], [0, -32]);
  const contentScrollOpacity = useTransform(scrollYProgress, [0, 0.85], [1, 0.2]);

  const handleMouseMove = (event) => {
    if (
      window.matchMedia('(pointer: coarse)').matches ||
      window.matchMedia('(prefers-reduced-motion: reduce)').matches
    ) {
      return;
    }
    const rect = event.currentTarget.getBoundingClientRect();
    const xPct = ((event.clientX - rect.left) / rect.width) * 100;
    const yPct = ((event.clientY - rect.top) / rect.height) * 100;
    const parallaxX = ((xPct - 50) / 50) * -14;
    const parallaxY = ((yPct - 50) / 50) * -10;
    setPointer({ x: xPct, y: yPct, parallaxX, parallaxY });
  };

  const handleFormSubmit = (event) => {
    event.preventDefault();
    onSearchSubmit();
  };

  return (
    <section
      id="discover"
      ref={heroRef}
      onMouseMove={handleMouseMove}
      className="relative flex min-h-[92vh] items-center overflow-hidden bg-gradient-to-b from-[#05060B] via-[#080C18] to-[#05060B] pt-24 pb-16 sm:pt-28 sm:pb-20"
    >
      {/* Atmospheric background layers */}
      <AuroraBackground className="z-0" />
      <ParticlesBackground className="z-0 opacity-80" />

      {/* Soft cursor-reactive spotlight */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-0 transition-opacity duration-300"
        style={{
          background: `radial-gradient(600px circle at ${pointer.x}% ${pointer.y}%, rgba(150, 91, 255, 0.14), rgba(52, 216, 255, 0.06) 40%, transparent 70%)`,
        }}
      />

      {/* Right-side cinematic gaming artwork with scroll + pointer parallax */}
      <motion.div
        initial={{ opacity: 0, scale: 1.06 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
        style={{ y: artScrollY, scale: artScrollScale }}
        className="pointer-events-none absolute inset-y-0 right-0 z-0 w-full lg:w-[62%]"
      >
        <div
          className="relative h-full w-full transition-transform duration-300 ease-out"
          style={{
            transform: `translate3d(${pointer.parallaxX}px, ${pointer.parallaxY}px, 0) scale(1.04)`,
          }}
        >
          <img
            src="/images/game-aether-protocol.jpg"
            alt="Futuristic cybernetic warrior overlooking a neon cyberpunk metropolis"
            className="h-full w-full object-cover object-center opacity-50 sm:opacity-65 lg:opacity-95"
          />
          {/* Seamless edge blending into the left content & bottom section */}
          <div className="absolute inset-y-0 left-0 w-1/2 bg-gradient-to-r from-[#05060B] via-[#05060B]/85 to-transparent" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#05060B] via-transparent to-[#05060B]/70" />
          <div className="absolute inset-0 bg-gradient-to-l from-[#05060B]/40 via-transparent to-transparent" />
        </div>
      </motion.div>

      {/* Foreground Content (Left ~44% on desktop) */}
      <motion.div
        style={{ y: contentScrollY, opacity: contentScrollOpacity }}
        className="relative z-10 mx-auto w-full max-w-[1280px] px-5 sm:px-8"
      >
        <div className="max-w-xl lg:max-w-[560px]">
          {/* Eyebrow label */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45 }}
            className="mb-6 inline-flex items-center gap-2 rounded-full border border-[#965BFF]/35 bg-[#111525]/85 px-4 py-1.5 backdrop-blur-md"
          >
            <Sparkles className="h-3.5 w-3.5 text-[#34D8FF]" />
            <span className="font-mono-label text-xs uppercase tracking-[0.18em] text-[#A6A6C3]">
              NEXUS // Beyond Gaming
            </span>
          </motion.div>

          {/* Headline with gradient highlight on BEYOND PLAY. */}
          <h1 className="font-display text-4xl font-bold leading-[1.04] tracking-tight text-white sm:text-6xl lg:text-[64px]">
            <SplitText
              text="ENTER A WORLD BEYOND PLAY."
              highlightWords={['BEYOND', 'PLAY.']}
              delay={0.08}
            />
          </h1>

          {/* Subtitle */}
          <motion.p
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: 0.14 }}
            className="mt-6 max-w-lg text-base leading-relaxed text-[#A6A6C3] sm:text-lg"
          >
            Discover games. Explore new worlds. Find your next obsession across curated genres, featured worlds, and gaming culture.
          </motion.p>

          {/* Functional Search Bar with focus glow */}
          <motion.form
            onSubmit={handleFormSubmit}
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: 0.2 }}
            className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center"
          >
            <div className="relative flex-1">
              <Search
                aria-hidden="true"
                className="pointer-events-none absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-[#737991]"
              />
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => onSearchChange(e.target.value)}
                placeholder="Search games, genres or platforms..."
                aria-label="Search games, genres or platforms"
                className="h-13 w-full rounded-xl border border-white/15 bg-[#0B1020]/90 pl-12 pr-4 text-sm text-white placeholder-[#737991] backdrop-blur-md transition-all duration-300 focus:border-[#34D8FF] focus:shadow-[0_0_24px_rgba(52,216,255,0.22)] focus:outline-none sm:text-base"
              />
            </div>
            <button
              type="submit"
              className="group inline-flex h-13 cursor-pointer items-center justify-center gap-2 rounded-xl border border-white/15 bg-[#111525]/90 px-6 text-sm font-semibold text-white backdrop-blur-md transition-all hover:border-[#34D8FF]/60 hover:bg-[#181E35] active:scale-[0.98]"
            >
              <span>Search{searchQuery.trim() ? ` (${matchCount})` : ''}</span>
              <ArrowRight className="h-4 w-4 text-[#34D8FF] transition-transform duration-200 group-hover:translate-x-0.5" />
            </button>
          </motion.form>

          {/* Quick Popular Categories */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: 0.24 }}
            className="mt-5 flex flex-wrap items-center gap-2"
          >
            <span className="font-mono-label mr-1 text-xs uppercase tracking-wider text-[#737991]">
              Popular:
            </span>
            {QUICK_CATEGORIES.map((item) => (
              <button
                key={item.genreId}
                type="button"
                onClick={() => onSelectQuickCategory(item.genreId)}
                className="cursor-pointer rounded-full border border-white/10 bg-[#111525]/85 px-3.5 py-1 text-xs font-medium text-[#A6A6C3] backdrop-blur-sm transition-all hover:border-[#965BFF]/60 hover:text-white active:scale-95"
              >
                {item.label}
              </button>
            ))}
          </motion.div>

          {/* Primary & Secondary CTAs */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: 0.28 }}
            className="mt-9 flex flex-wrap items-center gap-4"
          >
            <button
              type="button"
              onClick={onExploreGames}
              className="group animate-gradient-btn inline-flex cursor-pointer items-center gap-2.5 rounded-full px-7 py-3.5 text-sm font-semibold text-[#05060B] shadow-[0_0_24px_rgba(150,91,255,0.3)] transition-all duration-300 hover:brightness-110 hover:shadow-[0_0_32px_rgba(52,216,255,0.45)] active:scale-[0.98]"
            >
              <span>Explore Games</span>
              <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
            </button>

            <button
              type="button"
              onClick={onDiscoverWorlds}
              className="inline-flex cursor-pointer items-center gap-2 rounded-full border border-white/20 bg-[#0B1020]/80 px-7 py-3.5 text-sm font-semibold text-white backdrop-blur-md transition-all hover:border-[#34D8FF]/60 hover:bg-[#111525] active:scale-[0.98]"
            >
              <span>Discover Worlds</span>
            </button>
          </motion.div>
        </div>
      </motion.div>
    </section>
  );
}
