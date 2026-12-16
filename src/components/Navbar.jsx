import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, Compass } from 'lucide-react';
import { NAV_LINKS } from '../data/nexusData';

/**
 * Minimal, responsive navigation bar.
 * Transparent on initial load; transitions to dark glass on scroll with an animated active indicator.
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
          ? 'border-b border-white/10 bg-[#05060B]/92 backdrop-blur-xl shadow-[0_8px_32px_rgba(5,6,11,0.7)]'
          : 'bg-[#05060B]/60 backdrop-blur-md'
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
          <span className="flex h-9 w-9 items-center justify-center rounded-lg border border-[#965BFF]/40 bg-[#111525] text-[#34D8FF] transition-transform duration-300 group-hover:scale-105">
            <Compass className="h-5 w-5" />
          </span>
          <div className="flex flex-col leading-none">
            <span className="font-display text-lg font-bold tracking-wider text-white">
              NEXUS
            </span>
            <span className="font-mono-label text-[10px] tracking-[0.22em] text-[#A6A6C3]">
              BEYOND GAMING
            </span>
          </div>
        </a>

        {/* Desktop Links */}
        <nav aria-label="Main navigation" className="hidden items-center gap-1 md:flex">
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
                className={`relative rounded-full px-4 py-2 text-sm font-medium transition-colors ${
                  isActive ? 'text-white' : 'text-[#A6A6C3] hover:text-white'
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="nexus-nav-pill"
                    transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                    className="absolute inset-0 -z-10 rounded-full border border-white/10 bg-white/10"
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
            className="hidden shrink-0 cursor-pointer whitespace-nowrap rounded-full bg-gradient-to-r from-[#965BFF] to-[#34D8FF] px-5 py-2 text-sm font-semibold text-[#05060B] transition-all duration-300 hover:brightness-110 hover:shadow-[0_0_24px_rgba(150,91,255,0.45)] sm:inline-flex"
          >
            Explore Games
          </button>

          <button
            type="button"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            onClick={() => setMobileOpen((prev) => !prev)}
            className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-white/25 bg-[#111525] text-white md:hidden"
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
            className="overflow-hidden border-b border-white/10 bg-[#05060B]/95 backdrop-blur-xl md:hidden"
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
                      ? 'bg-white/10 text-white'
                      : 'text-[#A6A6C3] hover:bg-white/5 hover:text-white'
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
