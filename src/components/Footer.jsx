import React from 'react';
import { motion } from 'framer-motion';
import { Compass } from 'lucide-react';
import { GENRES, NAV_LINKS } from '../data/nexusData';
import { AnimatedContent } from './ui/AnimatedContent';

/**
 * Section 9: Minimal, consistent Footer with center-out neon hairline reveal.
 */
export function Footer({ onNavigate, onSelectGenre }) {
  return (
    <footer className="relative bg-[#040509] py-14">
      {/* Subtle matte scanline texture */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-25"
        style={{
          backgroundImage:
            'repeating-linear-gradient(to bottom, rgba(255, 255, 255, 0.03) 0px, rgba(255, 255, 255, 0.03) 1px, transparent 1px, transparent 4px)',
        }}
      />
      {/* Center-out neon divider */}
      <motion.div
        initial={{ scaleX: 0, opacity: 0 }}
        whileInView={{ scaleX: 1, opacity: 1 }}
        viewport={{ once: true, amount: 0.8 }}
        transition={{ duration: 0.85, ease: [0.16, 1, 0.3, 1] }}
        className="absolute inset-x-0 top-0 h-px origin-center bg-gradient-to-r from-transparent via-[#965BFF]/60 to-transparent"
      />

      <div className="mx-auto max-w-[1280px] px-5 sm:px-8">
        <AnimatedContent variant="fade-up" duration={0.55}>
          <div className="grid grid-cols-1 gap-10 md:grid-cols-12">
            {/* Brand */}
            <div className="md:col-span-5">
              <div className="flex items-center gap-3">
                <span className="flex h-9 w-9 items-center justify-center rounded-lg border border-[#965BFF]/40 bg-[#111525] text-[#34D8FF]">
                  <Compass className="h-5 w-5" />
                </span>
                <div>
                  <div className="font-display text-lg font-bold tracking-wider text-white">
                    NEXUS
                  </div>
                  <div className="font-mono-label text-[10px] tracking-[0.22em] text-[#737991]">
                    BEYOND GAMING
                  </div>
                </div>
              </div>
              <p className="mt-4 max-w-sm text-sm leading-relaxed text-[#737991]">
                A futuristic gaming discovery universe for exploring curated titles, atmospheric worlds, and gaming culture.
              </p>
            </div>

            {/* Navigation */}
            <div className="md:col-span-3">
              <h3 className="font-mono-label text-xs uppercase tracking-widest text-[#A6A6C3]">
                Explore
              </h3>
              <ul className="mt-4 space-y-2.5">
                {NAV_LINKS.map((link) => (
                  <li key={link.id}>
                    <a
                      href={link.href}
                      onClick={(e) => {
                        e.preventDefault();
                        onNavigate(link.id);
                      }}
                      className="text-sm text-[#737991] transition-colors hover:text-white"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Genre Quick Links */}
            <div className="md:col-span-4">
              <h3 className="font-mono-label text-xs uppercase tracking-widest text-[#A6A6C3]">
                Genres
              </h3>
              <ul className="mt-4 grid grid-cols-2 gap-2.5">
                {GENRES.map((genre) => (
                  <li key={genre.id}>
                    <button
                      type="button"
                      onClick={() => onSelectGenre(genre.id)}
                      className="cursor-pointer text-left text-sm text-[#737991] transition-colors hover:text-[#34D8FF]"
                    >
                      {genre.title}
                    </button>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="mt-12 flex flex-col items-start justify-between gap-4 border-t border-white/10 pt-8 text-xs text-[#737991] sm:flex-row sm:items-center">
            <p>© {new Date().getFullYear()} NEXUS — Beyond Gaming. Illustrative Showcase.</p>
            <p className="font-mono-label text-[11px] uppercase tracking-wider">
              Built with React & Vite
            </p>
          </div>
        </AnimatedContent>
      </div>
    </footer>
  );
}
