import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { CULTURE_HIGHLIGHTS } from '../data/nexusData';
import { Masonry } from './ui/Masonry';
import { SectionHeader } from './ui/SectionHeader';

const DARK_WAVE_PATTERN = `url("data:image/svg+xml,%3Csvg width='120' height='60' viewBox='0 0 120 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cpath d='M0 30 Q 30 5, 60 30 T 120 30' fill='none' stroke='%23965BFF' stroke-opacity='0.16' stroke-width='1.2'/%3E%3Cpath d='M0 45 Q 30 20, 60 45 T 120 45' fill='none' stroke='%2334D8FF' stroke-opacity='0.12' stroke-width='1'/%3E%3C/svg%3E")`;

/**
 * Section 2 (after Hero): Culture and Community — Right Top Header.
 * Dark indigo-obsidian background preserving the topographic wave pattern.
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
      className="relative overflow-hidden bg-gradient-to-b from-[#070A14] via-[#0D0B1E] to-[#04050A] py-20 text-white sm:py-24"
    >
      {/* Topographic wave pattern on dark surface */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          backgroundImage: DARK_WAVE_PATTERN,
          backgroundSize: '120px 60px',
        }}
      />

      {/* Scroll-linked neon pink/violet wash */}
      <motion.div
        aria-hidden="true"
        style={{ y: glowY }}
        className="pointer-events-none absolute -left-24 bottom-10 h-96 w-96 rounded-full bg-[#EA48D5]/14 blur-[130px]"
      />

      <div className="relative z-10 mx-auto max-w-[1280px] px-5 sm:px-8">
        {/* Right Top Header */}
        <div className="mb-10">
          <SectionHeader
            align="right"
            eyebrow="PLAYERS, CREATORS & EVENTS"
            title="CULTURE AND COMMUNITY"
            highlightWords={['COMMUNITY']}
          />
        </div>

        <Masonry
          items={CULTURE_HIGHLIGHTS}
          columns={2}
          onItemClick={(item) => onOpenCulture(item)}
        />
      </div>
    </section>
  );
}
