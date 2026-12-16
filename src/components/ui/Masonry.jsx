import React, { useEffect, useRef, useState } from 'react';
import { motion, useInView } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';

/**
 * ReactBits-inspired Masonry Grid (columns: 2, preset: tilt, animateFrom: bottom).
 * Arranges varied-height community cards into 2 balanced columns on desktop (1 on mobile),
 * animates in from the bottom on scroll, and applies pointer-reactive 3D tilt on hover.
 */
function MasonryTiltCard({ item, index, isInView, onOpen }) {
  const cardRef = useRef(null);
  const [tilt, setTilt] = useState({ rx: 0, ry: 0, scale: 1 });

  const handlePointerMove = (event) => {
    if (
      window.matchMedia('(pointer: coarse)').matches ||
      window.matchMedia('(prefers-reduced-motion: reduce)').matches
    ) {
      return;
    }
    const rect = cardRef.current?.getBoundingClientRect();
    if (!rect) return;
    const nx = (event.clientX - rect.left) / rect.width - 0.5;
    const ny = (event.clientY - rect.top) / rect.height - 0.5;
    setTilt({
      rx: Number((-ny * 10).toFixed(2)),
      ry: Number((nx * 10).toFixed(2)),
      scale: 1.025,
    });
  };

  const handlePointerLeave = () => {
    setTilt({ rx: 0, ry: 0, scale: 1 });
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 72, filter: 'blur(6px)' }}
      animate={
        isInView
          ? { opacity: 1, y: 0, filter: 'blur(0px)' }
          : {}
      }
      transition={{
        duration: 0.65,
        delay: index * 0.08,
        ease: [0.2, 0.9, 0.2, 1],
      }}
      style={{ perspective: '950px' }}
    >
      <article
        ref={cardRef}
        onPointerMove={handlePointerMove}
        onPointerLeave={handlePointerLeave}
        onClick={() => onOpen?.(item)}
        style={{
          height: `${item.masonryHeight || 360}px`,
          transform: `perspective(950px) rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg) scale(${tilt.scale})`,
          transition: 'transform 250ms cubic-bezier(0.2, 0.8, 0.2, 1), box-shadow 350ms ease',
        }}
        className="group relative flex w-full cursor-pointer flex-col justify-end overflow-hidden rounded-2xl border border-[#0B1020]/15 bg-[#0B1020] shadow-[0_18px_40px_rgba(11,16,32,0.16)] hover:border-[#965BFF]/60 hover:shadow-[0_28px_52px_-16px_rgba(109,40,217,0.35)]"
      >
        <img
          src={item.image}
          alt={item.title}
          loading="lazy"
          className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 ease-[cubic-bezier(0.2,0.8,0.2,1)] group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#05060B] via-[#05060B]/65 to-[#05060B]/15" />

        {/* Top badge */}
        <span className="font-mono-label absolute left-5 top-5 rounded-full border border-white/20 bg-[#05060B]/80 px-3 py-1 text-[11px] uppercase tracking-wider text-white backdrop-blur-md">
          {item.tag}
        </span>

        {/* Community Card Content */}
        <div className="relative z-10 p-6 sm:p-7">
          <span className="font-mono-label text-xs text-[#34D8FF]">
            {item.category}
          </span>
          <h3 className="font-display mt-1.5 text-xl font-bold leading-snug text-white sm:text-2xl">
            {item.title}
          </h3>
          <p className="mt-2 line-clamp-3 text-sm leading-relaxed text-[#D0D4E4]">
            {item.summary}
          </p>

          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              onOpen?.(item);
            }}
            className="mt-4 inline-flex cursor-pointer items-center gap-1.5 text-sm font-semibold text-white transition-colors hover:text-[#34D8FF]"
          >
            <span>{item.ctaLabel}</span>
            <ArrowUpRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </button>
        </div>
      </article>
    </motion.div>
  );
}

export function Masonry({ items = [], columns = 2, onItemClick }) {
  const containerRef = useRef(null);
  const isInView = useInView(containerRef, { once: true, amount: 0.05 });
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    if (isInView) {
      setVisible(true);
      return;
    }
    const timer = setTimeout(() => setVisible(true), 250);
    return () => clearTimeout(timer);
  }, [isInView]);

  // Distribute items across 2 masonry columns
  const colArrays = Array.from({ length: columns }, () => []);
  items.forEach((item, idx) => {
    colArrays[idx % columns].push({ item, index: idx });
  });

  return (
    <div
      ref={containerRef}
      className="grid grid-cols-1 gap-6 md:grid-cols-2"
    >
      {colArrays.map((col, colIdx) => (
        <div key={`masonry-col-${colIdx}`} className="flex flex-col gap-6">
          {col.map(({ item, index }) => (
            <MasonryTiltCard
              key={item.id}
              item={item}
              index={index}
              isInView={visible}
              onOpen={onItemClick}
            />
          ))}
        </div>
      ))}
    </div>
  );
}
