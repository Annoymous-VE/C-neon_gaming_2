import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { AuroraBackground } from './ui/AuroraBackground';
import { WarpCanvas } from './ui/WarpCanvas';

/**
 * Section 8: Final CTA.
 * Background: Live animated HTML5 WarpCanvas star-streaks across the section +
 * 3D cyber-horizon neon perspective grid inside the scaling CTA panel.
 */
export function FinalCta({ onExploreGames }) {
  const sectionRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'end end'],
  });

  const cardScale = useTransform(scrollYProgress, [0, 1], [0.92, 1]);
  const gridOpacity = useTransform(scrollYProgress, [0, 1], [0.15, 0.5]);

  return (
    <section
      ref={sectionRef}
      className="relative overflow-hidden bg-gradient-to-b from-[#080A18] via-[#05060B] to-[#040509] py-24 sm:py-32"
    >
      {/* Live animated neon warp-field running across the entire section background */}
      <WarpCanvas className="opacity-70" />

      <div className="relative z-10 mx-auto max-w-[1280px] px-5 sm:px-8">
        <motion.div
          style={{ scale: cardScale }}
          className="relative overflow-hidden rounded-3xl border border-[#965BFF]/30 bg-[#0B1020]/90 px-6 py-16 text-center shadow-[0_24px_90px_rgba(150,91,255,0.18)] backdrop-blur-md sm:px-12 sm:py-24"
        >
          <AuroraBackground />

          {/* Cyber-horizon neon perspective grid floor */}
          <motion.div
            aria-hidden="true"
            style={{
              opacity: gridOpacity,
              backgroundImage:
                'linear-gradient(to right, rgba(52, 216, 255, 0.24) 1px, transparent 1px), linear-gradient(to bottom, rgba(150, 91, 255, 0.24) 1px, transparent 1px)',
              backgroundSize: '44px 44px',
              transform: 'perspective(500px) rotateX(60deg) translateY(35%)',
            }}
            className="pointer-events-none absolute inset-x-0 bottom-0 h-64 origin-bottom [mask-image:linear-gradient(to_top,black_30%,transparent)]"
          />

          <div className="relative z-10 mx-auto max-w-2xl">
            <motion.span
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.4 }}
              transition={{ duration: 0.5 }}
              className="font-mono-label inline-block text-xs uppercase tracking-[0.22em] text-[#34D8FF]"
            >
              NEXUS // BEYOND GAMING
            </motion.span>
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.4 }}
              transition={{ duration: 0.6, delay: 0.08 }}
              className="font-display mt-4 text-3xl font-bold leading-tight text-white sm:text-5xl"
            >
              YOUR NEXT ADVENTURE{' '}
              <span className="animate-gradient-text">STARTS HERE.</span>
            </motion.h2>
            <motion.p
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.4 }}
              transition={{ duration: 0.55, delay: 0.16 }}
              className="mt-4 text-sm text-[#A6A6C3] sm:text-base"
            >
              Jump back into the curated catalog, filter by your favorite genre, and uncover new worlds built for deep play.
            </motion.p>

            <motion.button
              type="button"
              onClick={onExploreGames}
              initial={{ opacity: 0, scale: 0.94 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, amount: 0.4 }}
              transition={{ duration: 0.5, delay: 0.24 }}
              className="group animate-gradient-btn mt-8 inline-flex cursor-pointer items-center gap-2.5 rounded-full px-8 py-3.5 text-sm font-semibold text-[#05060B] shadow-[0_0_28px_rgba(150,91,255,0.35)] transition-all duration-300 hover:brightness-110 hover:shadow-[0_0_36px_rgba(52,216,255,0.5)] active:scale-95"
            >
              <span>Explore Games</span>
              <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
            </motion.button>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
