import React, { useMemo, useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { HUB_CARDS } from '../data/nexusData';
import { OrbitCarousel } from './ui/OrbitCarousel';
import { SectionHeader } from './ui/SectionHeader';

import hubPcImg from '../assets/hub/hub-pc.jpg';
import hubMouseImg from '../assets/hub/hub-mouse.jpg';
import hubAudioImg from '../assets/hub/hub-audio.jpg';
import hubDevGodotImg from '../assets/hub/hub-dev-godot.jpg';
import hubDevBlenderImg from '../assets/hub/hub-dev-blender.jpg';
import hubDevAsepriteImg from '../assets/hub/hub-dev-aseprite.jpg';
import hubTicketsImg from '../assets/hub/hub-tickets.jpg';

const HUB_IMAGE_MAP = {
  'hub-gaming-pc': hubPcImg,
  'hub-peripherals': hubMouseImg,
  'hub-audio': hubAudioImg,
  'hub-gamedev-guide': hubDevGodotImg,
  'hub-3d-shaders': hubDevBlenderImg,
  'hub-indie-art': hubDevAsepriteImg,
  'hub-event-tickets': hubTicketsImg,
};

/**
 * Section 1 (after Hero): Gear, Dev Guides & Event Passes — Left Top Header.
 * Uses the 7-card Orbit Circular Carousel (Preset: Orbit, Aspect: Tall, Intro: Rise,
 * Autoplay: Drift Left @ 14 deg/s).
 */
export function FeaturedGamesSection({ onOpenGame }) {
  const sectionRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'end start'],
  });
  const glowY = useTransform(scrollYProgress, [0, 1], [60, -60]);

  const cards = useMemo(
    () =>
      HUB_CARDS.map((card) => ({
        ...card,
        image: HUB_IMAGE_MAP[card.id] || card.image,
      })),
    []
  );

  return (
    <section
      id="games"
      ref={sectionRef}
      className="relative overflow-hidden bg-[#070A14] py-20 sm:py-24"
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
        <div className="flex flex-col items-start gap-4">
          {/* Left Top Header */}
          <SectionHeader
            align="left"
            eyebrow="FOR GAMERS & GAME DEVELOPERS"
            title="GEAR, DEV & PASSES"
            highlightWords={['DEV']}
          />
        </div>

        <OrbitCarousel items={cards} onSelectItem={onOpenGame} />
      </div>
    </section>
  );
}
