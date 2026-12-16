import React, { useRef, useState } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { AuroraBackground } from './ui/AuroraBackground';
import { ParticlesBackground } from './ui/ParticlesBackground';
import { SplitText } from './ui/SplitText';

/**
 * Full-Bleed Cinematic Hero.
 * Background artwork spans the entire viewport with pointer & scroll parallax,
 * cyberpunk headline treatment on "BEYOND PLAY.", and Explore Games / Discover Worlds CTAs.
 */
export function Hero({ onExploreGames, onDiscoverWorlds }) {
  const heroRef = useRef(null);
  const [pointer, setPointer] = useState({ x: 50, y: 50, parallaxX: 0, parallaxY: 0 });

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
    const parallaxX = ((xPct - 50) / 50) * -12;
    const parallaxY = ((yPct - 50) / 50) * -8;
    setPointer({ x: xPct, y: yPct, parallaxX, parallaxY });
  };

  return (
    <section
      id="discover"
      ref={heroRef}
      onMouseMove={handleMouseMove}
      className="relative flex min-h-[92vh] items-center overflow-hidden bg-[#05060B] pt-24 pb-16 sm:pt-28 sm:pb-20"
    >
      {/* Full-bleed background gaming artwork spanning the entire Hero */}
      <motion.div
        initial={{ opacity: 0, scale: 1.06 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
        style={{ y: artScrollY, scale: artScrollScale }}
        className="pointer-events-none absolute inset-0 z-0 w-full"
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
            className="h-full w-full object-cover object-center opacity-85"
          />
          {/* Balanced scrims so full-bleed artwork stays vivid while left copy stays crisp */}
          <div className="absolute inset-0 bg-gradient-to-r from-[#05060B]/88 via-[#05060B]/45 to-[#05060B]/15" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#05060B] via-transparent to-[#05060B]/60" />
        </div>
      </motion.div>

      {/* Atmospheric aurora + floating particles + cursor spotlight */}
      <AuroraBackground className="z-0" />
      <ParticlesBackground className="z-0 opacity-75" />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-0 transition-opacity duration-300"
        style={{
          background: `radial-gradient(600px circle at ${pointer.x}% ${pointer.y}%, rgba(150, 91, 255, 0.14), rgba(52, 216, 255, 0.06) 40%, transparent 70%)`,
        }}
      />

      {/* Foreground Content */}
      <motion.div
        style={{ y: contentScrollY, opacity: contentScrollOpacity }}
        className="relative z-10 mx-auto w-full max-w-[1280px] px-5 sm:px-8"
      >
        <div className="max-w-xl lg:max-w-[580px]">
          {/* Headline with cyberpunk effect on BEYOND PLAY. */}
          <h1 className="font-display text-4xl font-bold leading-[1.04] tracking-tight text-white sm:text-6xl lg:text-[68px]">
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
            className="mt-6 max-w-lg text-base leading-relaxed text-[#D0D4E4] sm:text-lg"
          >
            Discover games. Explore new worlds. Find your next obsession across curated worlds, competitive esports, and gaming culture.
          </motion.p>

          {/* Primary & Secondary CTAs */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: 0.22 }}
            className="mt-9 flex flex-wrap items-center gap-4"
          >
            <button
              type="button"
              onClick={onExploreGames}
              className="group animate-gradient-btn inline-flex cursor-pointer items-center gap-2.5 rounded-full px-7 py-3.5 text-sm font-semibold text-[#05060B] shadow-[0_0_24px_rgba(150,91,255,0.35)] transition-all duration-300 hover:brightness-110 hover:shadow-[0_0_32px_rgba(52,216,255,0.5)] active:scale-[0.98]"
            >
              <span>Explore Games</span>
              <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
            </button>

            <button
              type="button"
              onClick={onDiscoverWorlds}
              className="inline-flex cursor-pointer items-center gap-2 rounded-full border border-white/25 bg-[#0B1020]/75 px-7 py-3.5 text-sm font-semibold text-white backdrop-blur-md transition-all hover:border-[#34D8FF]/60 hover:bg-[#111525] active:scale-[0.98]"
            >
              <span>Discover Worlds</span>
            </button>
          </motion.div>
        </div>
      </motion.div>
    </section>
  );
}
