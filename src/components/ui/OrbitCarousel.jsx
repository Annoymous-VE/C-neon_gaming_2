import React, { useEffect, useRef, useState } from 'react';
import { useInView } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';

/**
 * 3D Circular Carousel (Preset: Orbit, Aspect: Tall, Intro: Rise, Autoplay: Drift Left @ 14 deg/s).
 * Supports smooth left/right pointer dragging with momentum, pause on hover,
 * focus on click, and continuous slow right-to-left orbital drift when idle.
 */
export function OrbitCarousel({ items, onSelectItem }) {
  const stageRef = useRef(null);
  const cardRefs = useRef([]);
  const isInView = useInView(stageRef, { once: true, amount: 0.12 });

  const [activeIndex, setActiveIndex] = useState(0);
  const angleRef = useRef(0); // degrees
  const velocityRef = useRef(0); // deg/sec from drag momentum
  const draggingRef = useRef(false);
  const hoveredRef = useRef(false);
  const pointerXRef = useRef(0);
  const pointerOffsetRef = useRef(0);
  const introStartRef = useRef(null);
  const didDragRef = useRef(false);

  const count = items.length;

  useEffect(() => {
    angleRef.current = 0;
    velocityRef.current = 0;
    setActiveIndex(0);
  }, [count]);

  useEffect(() => {
    if (!count) return undefined;
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const stepDeg = 360 / count;
    const driftSpeed = -14; // 14 deg/s right-to-left
    const tiltRad = (-16 * Math.PI) / 180;
    const radius = Math.max(220, (count * (220 + 25)) / (2 * Math.PI) * 1.15);

    let lastTs = null;
    let rafId = 0;

    const tick = (ts) => {
      if (lastTs === null) lastTs = ts;
      const dt = Math.min(0.05, (ts - lastTs) / 1000);
      lastTs = ts;

      if (isInView && introStartRef.current === null) {
        introStartRef.current = ts;
      }

      // Intro: Rise (1.4s easeOutQuint)
      let introProgress = 1;
      if (!reducedMotion) {
        if (introStartRef.current === null) {
          introProgress = 0;
        } else {
          const elapsed = (ts - introStartRef.current) / 1400;
          const clamped = Math.min(1, Math.max(0, elapsed));
          introProgress = 1 - Math.pow(1 - clamped, 5);
        }
      }

      // Continuous right-to-left drift when idle, or momentum decay after drag
      if (!reducedMotion && !draggingRef.current) {
        if (Math.abs(velocityRef.current) > 0.4) {
          angleRef.current += velocityRef.current * dt;
          velocityRef.current *= Math.pow(0.08, dt); // momentum decay
        } else if (!hoveredRef.current) {
          angleRef.current += driftSpeed * dt;
        }
      }

      // Determine nearest front-facing card
      const normalized = ((-angleRef.current % 360) + 360) % 360;
      const nearest = Math.round(normalized / stepDeg) % count;
      setActiveIndex((prev) => (prev !== nearest ? nearest : prev));

      // Position every billboard card in tilted 3D orbit
      for (let i = 0; i < count; i++) {
        const el = cardRefs.current[i];
        if (!el) continue;

        const deg = i * stepDeg + angleRef.current;
        const rad = (deg * Math.PI) / 180;

        // 3D ring coordinates with -16 deg X-axis orbital tilt
        const rx = Math.sin(rad) * radius;
        const rz = Math.cos(rad) * radius;
        const yTilted = -rz * Math.sin(tiltRad);
        const zTilted = rz * Math.cos(tiltRad);

        // Depth: 1 at front, 0 at back
        const depth = (zTilted / radius + 1) / 2;
        const stretchScale = 0.64 + depth * 0.42;

        // Rise intro offset
        const riseY = (1 - introProgress) * (110 + (i % 3) * 28);
        const riseScale = 0.78 + introProgress * 0.22;
        const finalScale = stretchScale * riseScale;

        // Depth fade (0.55) + inner shade (0.6)
        const opacity = introProgress * (0.45 + depth * 0.55);
        const shade = (1 - depth) * 0.6;

        el.style.transform = `translate3d(${rx.toFixed(1)}px, ${(yTilted + riseY).toFixed(1)}px, 0) scale(${finalScale.toFixed(4)})`;
        el.style.opacity = opacity.toFixed(3);
        el.style.zIndex = String(Math.round(depth * 100));
        el.style.setProperty('--card-shade', shade.toFixed(3));
      }

      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [count, isInView]);

  if (count === 0) return null;

  const stepDeg = 360 / count;

  const focusCard = (index) => {
    const current = angleRef.current;
    const targetBase = -index * stepDeg;
    const delta = ((((targetBase - current) % 360) + 540) % 360) - 180;
    angleRef.current = current + delta;
    velocityRef.current = 0;
  };

  const handlePointerDown = (event) => {
    if (event.target.closest('button')) return;
    draggingRef.current = true;
    didDragRef.current = false;
    pointerXRef.current = event.clientX;
    pointerOffsetRef.current = 0;
    velocityRef.current = 0;
  };

  const handlePointerMove = (event) => {
    if (!draggingRef.current) return;
    const dx = event.clientX - pointerXRef.current;
    pointerXRef.current = event.clientX;
    if (Math.abs(dx) > 1) didDragRef.current = true;
    const degDelta = dx * 0.32;
    angleRef.current += degDelta;
    velocityRef.current = degDelta * 18;
  };

  const handlePointerUp = () => {
    draggingRef.current = false;
  };

  const activeItem = items[activeIndex % count];

  return (
    <div ref={stageRef} className="relative select-none pt-4">
      <div
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerUp}
        onPointerCancel={handlePointerUp}
        onPointerEnter={() => {
          hoveredRef.current = true;
        }}
        onPointerLeave={() => {
          hoveredRef.current = false;
          draggingRef.current = false;
        }}
        style={{ perspective: '1500px' }}
        className="relative mx-auto flex h-[430px] w-full max-w-[1160px] cursor-grab items-center justify-center overflow-visible active:cursor-grabbing sm:h-[470px]"
      >
        {items.map((item, index) => {
          const isFront = index === activeIndex;
          return (
            <div
              key={item.id}
              ref={(el) => (cardRefs.current[index] = el)}
              onClick={() => {
                if (didDragRef.current) return;
                if (isFront) {
                  onSelectItem(item);
                } else {
                  focusCard(index);
                }
              }}
              className="absolute cursor-pointer will-change-transform"
            >
              {/* Tall 220px card with 12px radius */}
              <article
                className={`group relative flex h-[310px] w-[205px] flex-col justify-end overflow-hidden rounded-[12px] border bg-[#0b0b0c] transition-[border-color,box-shadow] duration-300 sm:h-[340px] sm:w-[220px] ${
                  isFront
                    ? 'border-[#34D8FF]/75 shadow-[0_24px_56px_rgba(52,216,255,0.22),0_0_24px_rgba(150,91,255,0.22)]'
                    : 'border-white/15 shadow-[0_18px_36px_rgba(5,6,11,0.75)] hover:border-[#965BFF]/60'
                }`}
              >
                <img
                  src={item.image}
                  alt={item.title}
                  draggable={false}
                  className="absolute inset-0 h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#05060B] via-[#05060B]/60 to-transparent" />
                {/* Depth inner shade */}
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-[#0b0b0c] opacity-[var(--card-shade,0)]"
                />

                {/* Category badge */}
                <span className="font-mono-label absolute left-3 top-3 rounded-full border border-white/15 bg-[#05060B]/80 px-2.5 py-0.5 text-[10px] uppercase tracking-wider text-[#34D8FF] backdrop-blur-md">
                  {item.genreLabel}
                </span>

                <div className="relative z-10 p-4">
                  <h3 className="font-display text-base font-bold leading-snug text-white sm:text-lg">
                    {item.title}
                  </h3>
                  <p className="mt-1 line-clamp-2 text-xs leading-relaxed text-[#C4C4DC]">
                    {item.summary}
                  </p>

                  <div className="mt-3 flex items-center justify-between border-t border-white/10 pt-2.5">
                    <span className="font-mono-label text-[10px] uppercase tracking-wider text-[#EA48D5]">
                      {item.tagLabel || 'Explore'}
                    </span>
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        onSelectItem(item);
                      }}
                      className="inline-flex cursor-pointer items-center gap-1 text-xs font-semibold text-white transition-colors hover:text-[#34D8FF]"
                    >
                      <span>Details</span>
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </button>
                  </div>
                </div>
              </article>
            </div>
          );
        })}
      </div>
    </div>
  );
}
