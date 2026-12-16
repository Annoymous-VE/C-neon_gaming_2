import React, { useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Monitor, CheckCircle2 } from 'lucide-react';

/**
 * Accessible detail modal for inspecting a Game or Culture Highlight.
 * Closes on Escape key or backdrop click.
 */
export function DetailModal({ item, onClose, onFilterGenre }) {
  useEffect(() => {
    if (!item) return;
    const onKeyDown = (event) => {
      if (event.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [item, onClose]);

  const isGame = item?.type === 'game';
  const data = item?.data;

  return (
    <AnimatePresence>
      {item && data && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-labelledby="nexus-modal-title"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#05060B]/80 p-4 backdrop-blur-md"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 12 }}
            transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="relative max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-2xl border border-white/15 bg-[#0B1020] shadow-2xl"
          >
            {/* Close Button */}
            <button
              type="button"
              onClick={onClose}
              aria-label="Close details"
              className="absolute right-4 top-4 z-10 flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-white/15 bg-[#05060B]/80 text-white backdrop-blur-md transition-colors hover:border-[#34D8FF] hover:text-[#34D8FF]"
            >
              <X className="h-4 w-4" />
            </button>

            {/* Header Image */}
            <div className="relative aspect-video w-full overflow-hidden">
              <img
                src={data.image}
                alt={data.title}
                className="h-full w-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0B1020] via-transparent to-transparent" />
              <span className="font-mono-label absolute bottom-4 left-6 rounded-full border border-white/15 bg-[#05060B]/80 px-3 py-1 text-xs uppercase tracking-wider text-[#34D8FF] backdrop-blur-md">
                {isGame ? data.genreLabel : data.category}
              </span>
            </div>

            {/* Body */}
            <div className="p-6 sm:p-8">
              <h2
                id="nexus-modal-title"
                className="font-display text-2xl font-bold text-white sm:text-3xl"
              >
                {data.title}
              </h2>

              <p className="mt-3 text-sm leading-relaxed text-[#A6A6C3] sm:text-base">
                {isGame ? data.description : data.detail}
              </p>

              {isGame && (
                <>
                  {/* Highlights */}
                  <div className="mt-6">
                    <h3 className="font-mono-label text-xs uppercase tracking-wider text-[#737991]">
                      Key Highlights
                    </h3>
                    <ul className="mt-3 space-y-2">
                      {data.highlights.map((highlight) => (
                        <li
                          key={highlight}
                          className="flex items-center gap-2.5 text-sm text-white"
                        >
                          <CheckCircle2 className="h-4 w-4 shrink-0 text-[#34D8FF]" />
                          <span>{highlight}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Platforms & Tags */}
                  <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-white/10 pt-5">
                    <div className="flex items-center gap-2 text-xs text-[#A6A6C3]">
                      <Monitor className="h-4 w-4 text-[#965BFF]" />
                      <span>{data.platforms.join(' · ')}</span>
                    </div>
                    <div className="flex flex-wrap items-center gap-2">
                      {data.tags.map((tag) => (
                        <span
                          key={tag}
                          className="font-mono-label rounded-full border border-white/10 bg-[#111525] px-3 py-1 text-[11px] text-[#A6A6C3]"
                        >
                          {tag}
                        </span>
                      ))}
                      {data.genreId && onFilterGenre && (
                        <button
                          type="button"
                          onClick={() => {
                            onFilterGenre(data.genreId);
                            onClose();
                          }}
                          className="cursor-pointer rounded-full bg-gradient-to-r from-[#965BFF] to-[#34D8FF] px-3.5 py-1 text-xs font-semibold text-[#05060B] transition-opacity hover:opacity-90"
                        >
                          Explore Genre in Orbit
                        </button>
                      )}
                    </div>
                  </div>
                </>
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
