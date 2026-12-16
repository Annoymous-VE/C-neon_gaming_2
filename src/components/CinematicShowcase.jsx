import React from 'react';
import { SHOWCASE_WORLD, ESPORTS_STACK_CARDS } from '../data/nexusData';
import { AnimatedContent } from './ui/AnimatedContent';
import { ScrollStack } from './ui/ScrollStack';

/**
 * Section 5: Esports & Competitive Gaming Showcase.
 * Right-aligned esports header + ScrollStack (Stack preset, 40px distance, 22px stack distance,
 * 12% stack position, 0.05 item scale, 0.8 base scale, 0.25 dim).
 */
export function CinematicShowcase() {
  return (
    <section
      id="showcase"
      className="relative overflow-x-clip bg-[#04050A] py-20 sm:py-28"
    >
      {/* Full-bleed blurred esports arena backdrop + sweeping light beams */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
        <img
          src="/images/community/esports-finals.jpg"
          alt=""
          className="h-full w-full scale-110 object-cover opacity-20 blur-2xl"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#070A14] via-[#05060B]/75 to-[#05060B]" />
        <div
          className="showcase-beam absolute -top-1/2 left-1/4 h-[180%] w-64 blur-3xl"
          style={{
            background:
              'linear-gradient(180deg, rgba(52, 216, 255, 0) 0%, rgba(52, 216, 255, 0.16) 50%, rgba(150, 91, 255, 0) 100%)',
          }}
        />
      </div>

      <div className="relative z-10 mx-auto max-w-[1280px] px-5 sm:px-8">
        {/* Right-aligned Competitive Esports Header */}
        <AnimatedContent variant="slide-right">
          <div className="mb-14 ml-auto max-w-2xl text-right">
            <span className="font-mono-label text-xs font-semibold uppercase tracking-[0.24em] text-[#34D8FF]">
              {SHOWCASE_WORLD.eyebrow}
            </span>
            <h2 className="font-display mt-3 text-4xl font-bold uppercase leading-[1.05] tracking-tight text-white sm:text-5xl lg:text-6xl">
              ENTER THE WORLD OF{' '}
              <span className="animate-gradient-text">ESPORTS</span>
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-[#A6A6C3] sm:text-base">
              {SHOWCASE_WORLD.subtitle}
            </p>
          </div>
        </AnimatedContent>

        {/* Scroll Stack of 4 Esports Cards */}
        <ScrollStack
          items={ESPORTS_STACK_CARDS}
          itemDistance={40}
          stackDistance={22}
          stackPosition="12%"
          itemScale={0.05}
          baseScale={0.8}
          dim={0.25}
          renderItem={(card) => (
            <div className="relative h-[340px] w-full sm:h-[380px]">
              <img
                src={card.image}
                alt={card.title}
                loading="lazy"
                className="h-full w-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#05060B] via-[#05060B]/60 to-[#05060B]/20" />
              <div className="absolute inset-0 bg-gradient-to-r from-[#05060B]/85 via-[#05060B]/35 to-transparent" />

              <div className="absolute inset-x-0 bottom-0 p-6 sm:p-10">
                <div className="flex flex-wrap items-center gap-3">
                  <span className="font-mono-label rounded-full border border-[#34D8FF]/40 bg-[#05060B]/80 px-3 py-1 text-[11px] uppercase tracking-wider text-[#34D8FF] backdrop-blur-md">
                    {card.badge}
                  </span>
                  <span className="font-mono-label text-xs uppercase tracking-wider text-[#EA48D5]">
                    {card.topic}
                  </span>
                </div>

                <h3 className="font-display mt-3 text-2xl font-bold text-white sm:text-3xl">
                  {card.title}
                </h3>
                <p className="mt-2 max-w-2xl text-sm leading-relaxed text-[#D0D4E4] sm:text-base">
                  {card.description}
                </p>
              </div>
            </div>
          )}
        />
      </div>
    </section>
  );
}
