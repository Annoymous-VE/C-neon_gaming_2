import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, Compass } from 'lucide-react';
import { NAV_LINKS } from '../data/nexusData';

/**
 * Transparent floating navigation bar.
 * Stays transparent at the top and transitions to a light frosted-glass tint on scroll,
 * using subtle drop shadows and a glass nav pill for legibility over any artwork.
 */
export function Navbar({ activeSection, onNavigate }) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleLinkClick = (sectionId) => {
    setMobileOpen(false);
    onNavigate(sectionId);
  };

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'border-b border-white/10 bg-[#05060B]/35 backdrop-blur-md'
          : 'bg-transparent'
      }`}
    >
      <div className="mx-auto flex h-18 max-w-[1280px] items-center justify-between px-5 sm:px-8">
        {/* Brand Identity */}
        <a
          href="#discover"
          onClick={(e) => {
            e.preventDefault();
            handleLinkClick('discover');
          }}
          className="group flex items-center gap-3 focus-visible:rounded-lg"
        >
          <span className="flex h-9 w-9 items-center justify-center rounded-lg border border-[#34D8FF]/40 bg-white/5 text-[#34D8FF] backdrop-blur-md transition-transform duration-300 group-hover:scale-105">
            <Compass className="h-5 w-5 drop-shadow-[0_0_8px_rgba(52,216,255,0.6)]" />
          </span>
          <div className="flex flex-col leading-none drop-shadow-[0_1px_8px_rgba(0,0,0,0.85)]">
            <span className="font-display text-lg font-bold tracking-wider text-white">
              NEXUS
            </span>
            <span className="font-mono-label text-[10px] tracking-[0.22em] text-white/75">
              BEYOND GAMING
            </span>
          </div>
        </a>

        {/* Desktop Links inside subtle translucent glass pill */}
        <nav
          aria-label="Main navigation"
          className="hidden items-center gap-1 rounded-full border border-white/10 bg-[#05060B]/25 px-2 py-1 backdrop-blur-md md:flex"
        >
          {NAV_LINKS.map((link) => {
            const isActive = activeSection === link.id;
            return (
              <a
                key={link.id}
                href={link.href}
                onClick={(e) => {
                  e.preventDefault();
                  handleLinkClick(link.id);
                }}
                className={`relative rounded-full px-4 py-1.5 text-sm font-medium transition-colors drop-shadow-[0_1px_4px_rgba(0,0,0,0.65)] ${
                  isActive ? 'text-white' : 'text-white/75 hover:text-white'
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="nexus-nav-pill"
                    transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                    className="absolute inset-0 -z-10 rounded-full border border-white/20 bg-white/15"
                  />
                )}
                {link.label}
              </a>
            );
          })}
        </nav>

        {/* Primary CTA + Mobile Toggle */}
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={() => handleLinkClick('games')}
            className="hidden shrink-0 cursor-pointer whitespace-nowrap rounded-full border border-white/20 bg-gradient-to-r from-[#965BFF]/90 to-[#34D8FF]/90 px-5 py-2 text-sm font-semibold text-[#05060B] backdrop-blur-md transition-all duration-300 hover:brightness-110 hover:shadow-[0_0_24px_rgba(150,91,255,0.45)] sm:inline-flex"
          >
            Explore Games
          </button>

          <button
            type="button"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            onClick={() => setMobileOpen((prev) => !prev)}
            className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-white/20 bg-[#05060B]/40 text-white backdrop-blur-md md:hidden"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.25 }}
            className="overflow-hidden border-b border-white/10 bg-[#05060B]/80 backdrop-blur-xl md:hidden"
          >
            <nav
              aria-label="Mobile navigation"
              className="flex flex-col gap-1 px-5 py-4"
            >
              {NAV_LINKS.map((link) => (
                <a
                  key={link.id}
                  href={link.href}
                  onClick={(e) => {
                    e.preventDefault();
                    handleLinkClick(link.id);
                  }}
                  className={`rounded-xl px-4 py-3 text-base font-medium transition-colors ${
                    activeSection === link.id
                      ? 'bg-white/15 text-white'
                      : 'text-white/75 hover:bg-white/10 hover:text-white'
                  }`}
                >
                  {link.label}
                </a>
              ))}
              <button
                type="button"
                onClick={() => handleLinkClick('games')}
                className="mt-2 w-full rounded-xl bg-gradient-to-r from-[#965BFF] to-[#34D8FF] px-5 py-3 text-center text-sm font-semibold text-[#05060B]"
              >
                Explore Games
              </button>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
