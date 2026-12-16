import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { CULTURE_HIGHLIGHTS } from '../data/nexusData';
import { Masonry } from './ui/Masonry';

const LIGHT_WAVE_PATTERN = `url("data:image/svg+xml,%3Csvg width='120' height='60' viewBox='0 0 120 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cpath d='M0 30 Q 30 5, 60 30 T 120 30' fill='none' stroke='%236D28D9' stroke-opacity='0.09' stroke-width='1.2'/%3E%3Cpath d='M0 45 Q 30 20, 60 45 T 120 45' fill='none' stroke='%230284C7' stroke-opacity='0.08' stroke-width='1'/%3E%3C/svg%3E")`;

/**
 * Section 6: Culture and Community.
 * Uses a 2-column ReactBits-inspired Masonry layout (preset: tilt, animateFrom: bottom)
 * with gaming community, tournament, and creator program cards.
 */
export function CultureSection({ onOpenCulture }) {
  const sectionRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'end start'],
  });
  const glowY = useTransform(scrollYProgress, [0, 1], [-40, 40]);

  return (
    <section
      id="culture"
      ref={sectionRef}
      className="relative overflow-hidden bg-gradient-to-b from-[#EEF2FA] via-[#F7F9FD] to-[#E8EDF7] py-20 text-[#090D1A] sm:py-28"
    >
      {/* Subtle topographic wave pattern */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          backgroundImage: LIGHT_WAVE_PATTERN,
          backgroundSize: '120px 60px',
        }}
      />

      {/* Scroll-linked pastel violet/pink wash */}
      <motion.div
        aria-hidden="true"
        style={{ y: glowY }}
        className="pointer-events-none absolute -left-24 bottom-10 h-96 w-96 rounded-full bg-[#EA48D5]/12 blur-[120px]"
      />

      <div className="relative z-10 mx-auto max-w-[1280px] px-5 sm:px-8">
        <h2 className="font-display mb-10 text-3xl font-bold text-[#090D1A] sm:text-4xl">
          Culture and Community
        </h2>

        <Masonry
          items={CULTURE_HIGHLIGHTS}
          columns={2}
          onItemClick={(item) => onOpenCulture(item)}
        />
      </div>
    </section>
  );
}
