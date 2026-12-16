import React, { useEffect, useRef, useState } from 'react';
import { motion, useInView } from 'framer-motion';
import { ArrowUpRight, ChevronLeft, ChevronRight, Monitor } from 'lucide-react';

/**
 * 3D Circular Orbit Carousel (preset: orbit, aspect: tall, intro: assemble).
 * Renders equal-sized tall portrait cards arranged in an elliptical 3D orbit
 * with drag/swipe rotation, click-to-focus, and an assemble entrance animation.
 */
export function OrbitCarousel({ items, onSelectItem }) {
  const stageRef = useRef(null);
  const isInView = useInView(stageRef, { once: true, amount: 0.01 });
  const [assembled, setAssembled] = useState(false);
  const [activeIndex, setActiveIndex] = useState(0);
  const [dragOffset, setDragOffset] = useState(0);
  const dragStartRef = useRef(null);

  useEffect(() => {
    if (isInView) {
      setAssembled(true);
      return;
    }
    const timer = setTimeout(() => setAssembled(true), 120);
    return () => clearTimeout(timer);
  }, [isInView]);

  // Reset active index cleanly when filtered list changes
  useEffect(() => {
    setActiveIndex(0);
    setDragOffset(0);
  }, [items.length]);

  const count = items.length;
  if (count === 0) return null;

  const stepAngle = (Math.PI * 2) / count;
  const currentAngle = -activeIndex * stepAngle + dragOffset * 0.0045;

  const goPrev = () => {
    setActiveIndex((prev) => (prev - 1 + count) % count);
  };

  const goNext = () => {
    setActiveIndex((prev) => (prev + 1) % count);
  };

  const handlePointerDown = (event) => {
    if (event.target.closest('button')) return;
    dragStartRef.current = event.clientX;
  };

  const handlePointerMove = (event) => {
    if (dragStartRef.current === null) return;
    setDragOffset(event.clientX - dragStartRef.current);
  };

  const handlePointerUp = () => {
    if (dragStartRef.current === null) return;
    const threshold = 48;
    if (dragOffset > threshold) {
      goPrev();
    } else if (dragOffset < -threshold) {
      goNext();
    }
    dragStartRef.current = null;
    setDragOffset(0);
  };

  const activeItem = items[activeIndex % count];

  return (
    <div ref={stageRef} className="relative select-none pt-6">
      {/* 3D Orbit Stage */}
      <div
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerUp}
        onPointerLeave={handlePointerUp}
        style={{ perspective: '1300px' }}
        className="relative mx-auto flex h-[470px] w-full max-w-[1160px] cursor-grab items-center justify-center overflow-visible active:cursor-grabbing sm:h-[520px]"
      >
        {items.map((game, index) => {
          const theta = index * stepAngle + currentAngle;
          const sinT = Math.sin(theta);
          const cosT = Math.cos(theta);
          // depth: 1 at front center, 0 at far back
          const depth = (cosT + 1) / 2;

          // Responsive elliptical orbit radii
          const radiusX = count <= 2 ? 170 : 390;
          const radiusY = count <= 2 ? 0 : 72;

          const x = sinT * radiusX;
          const y = (1 - cosT) * -radiusY + 26;
          const scale = count === 1 ? 1 : 0.58 + depth * 0.44;
          const rotateY = -sinT * 18;
          const opacity = count === 1 ? 1 : 0.35 + depth * 0.65;
          const zIndex = Math.round(depth * 100);
          const isFront = index === activeIndex;

          // Scatter offsets for "assemble" intro
          const assembleX = x * 1.6 + (index % 2 === 0 ? -90 : 90);
          const assembleY = y - 90;

          return (
            <motion.div
              key={game.id}
              initial={{
                x: assembleX,
                y: assembleY,
                scale: 0.42,
                opacity: 0,
                rotateZ: index % 2 === 0 ? -12 : 12,
              }}
              animate={
                assembled
                  ? {
                      x,
                      y,
                      scale,
                      opacity,
                      rotateY,
                      rotateZ: 0,
                    }
                  : {}
              }
              transition={{
                type: 'spring',
                stiffness: 140,
                damping: 20,
                delay: assembled ? Math.min(index * 0.04, 0.35) : 0,
              }}
              style={{
                zIndex,
                transformStyle: 'preserve-3d',
              }}
              onClick={() => {
                if (isFront) {
                  onSelectItem(game);
                } else {
                  setActiveIndex(index);
                }
              }}
              className="absolute cursor-pointer"
            >
              {/* Uniform tall portrait card */}
              <article
                className={`group relative flex h-[340px] w-[235px] flex-col justify-end overflow-hidden rounded-2xl border bg-[#0B1020] transition-shadow duration-300 sm:h-[385px] sm:w-[265px] ${
                  isFront
                    ? 'border-[#34D8FF]/70 shadow-[0_24px_60px_rgba(52,216,255,0.22),0_0_30px_rgba(150,91,255,0.25)]'
                    : 'border-white/15 shadow-[0_18px_40px_rgba(5,6,11,0.75)] hover:border-[#965BFF]/60'
                }`}
              >
                <img
                  src={game.image}
                  alt={game.title}
                  loading="lazy"
                  draggable={false}
                  className={`absolute inset-0 h-full w-full object-cover ${game.imagePosition || 'object-center'} transition-transform duration-500 group-hover:scale-105`}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#05060B] via-[#05060B]/60 to-transparent" />

                {/* Top genre badge */}
                <span className="font-mono-label absolute left-3.5 top-3.5 rounded-full border border-white/15 bg-[#05060B]/80 px-2.5 py-1 text-[10px] uppercase tracking-wider text-[#34D8FF] backdrop-blur-md">
                  {game.genreLabel}
                </span>

                {/* Bottom card content */}
                <div className="relative z-10 p-5">
                  <h3 className="font-display text-lg font-bold leading-snug text-white sm:text-xl">
                    {game.title}
                  </h3>
                  <p className="mt-1.5 line-clamp-2 text-xs leading-relaxed text-[#C4C4DC]">
                    {game.summary}
                  </p>

                  <div className="mt-4 flex items-center justify-between border-t border-white/10 pt-3">
                    <div className="flex items-center gap-1.5 text-[11px] text-[#A6A6C3]">
                      <Monitor className="h-3 w-3 text-[#965BFF]" />
                      <span className="truncate max-w-[115px]">{game.platforms[0]}</span>
                    </div>

                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        onSelectItem(game);
                      }}
                      className="inline-flex cursor-pointer items-center gap-1 text-xs font-semibold text-white transition-colors hover:text-[#34D8FF]"
                    >
                      <span>Explore</span>
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </button>
                  </div>
                </div>
              </article>
            </motion.div>
          );
        })}
      </div>

      {/* Orbit Controls & Active Title Readout */}
      <div className="mt-4 flex items-center justify-center gap-4">
        <button
          type="button"
          onClick={goPrev}
          aria-label="Previous game in orbit"
          className="flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-white/15 bg-[#111525] text-white transition-colors hover:border-[#34D8FF] hover:text-[#34D8FF] active:scale-95"
        >
          <ChevronLeft className="h-5 w-5" />
        </button>

        <div className="min-w-[190px] text-center">
          <div className="font-mono-label text-[11px] uppercase tracking-widest text-[#34D8FF]">
            {String(activeIndex + 1).padStart(2, '0')} / {String(count).padStart(2, '0')}
          </div>
          <div className="font-display text-sm font-semibold text-white">
            {activeItem?.title}
          </div>
        </div>

        <button
          type="button"
          onClick={goNext}
          aria-label="Next game in orbit"
          className="flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-white/15 bg-[#111525] text-white transition-colors hover:border-[#34D8FF] hover:text-[#34D8FF] active:scale-95"
        >
          <ChevronRight className="h-5 w-5" />
        </button>
      </div>
    </div>
  );
}
