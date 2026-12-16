import React, { useEffect, useRef } from 'react';

/**
 * Sticky Scroll Stack container using window scroll.
 * Default specs match the requested configuration:
 * itemDistance=40, stackDistance=22, stackPosition='12%', itemScale=0.05,
 * baseScale=0.8, dim=0.25, blur=0, tilt=0, rotation=0.
 */
export function ScrollStack({
  items = [],
  itemDistance = 40,
  stackDistance = 22,
  stackPosition = '12%',
  itemScale = 0.05,
  baseScale = 0.8,
  dim = 0.25,
  renderItem,
}) {
  const containerRef = useRef(null);
  const slotRefs = useRef([]);

  useEffect(() => {
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let rafId = 0;

    const parseTopOffset = () => {
      const text = String(stackPosition).trim();
      if (text.endsWith('%')) {
        return (parseFloat(text) / 100) * window.innerHeight;
      }
      return parseFloat(text) || 0;
    };

    const updateCards = () => {
      rafId = 0;
      const slots = slotRefs.current.filter(Boolean);
      if (!slots.length) return;

      const pinTopBase = parseTopOffset();

      // Measure how much each subsequent card has overlapped the cards above it
      const depths = slots.map(() => 0);
      for (let j = 1; j < slots.length; j++) {
        const prevSlot = slots[j - 1];
        const currRect = slots[j].getBoundingClientRect();
        const prevPinY = pinTopBase + (j - 1) * stackDistance;
        const startY = prevPinY + prevSlot.offsetHeight;
        const travel = Math.max(1, startY - prevPinY - stackDistance);
        const progress = Math.min(1, Math.max(0, (startY - currRect.top) / travel));
        for (let i = 0; i < j; i++) {
          depths[i] += progress;
        }
      }

      slots.forEach((slot, index) => {
        const card = slot.firstElementChild;
        if (!card) return;
        const depth = reducedMotion ? 0 : depths[index];
        const scale = Math.max(baseScale, 1 - depth * itemScale);
        const dimOpacity = 1 - Math.pow(1 - dim, depth);

        card.style.transform =
          depth < 0.001 ? '' : `perspective(1200px) scale(${scale.toFixed(4)})`;
        card.style.setProperty('--stack-dim', dimOpacity.toFixed(3));
      });
    };

    const onScrollOrResize = () => {
      if (!rafId) rafId = requestAnimationFrame(updateCards);
    };

    window.addEventListener('scroll', onScrollOrResize, { passive: true });
    window.addEventListener('resize', onScrollOrResize, { passive: true });
    updateCards();

    return () => {
      if (rafId) cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', onScrollOrResize);
      window.removeEventListener('resize', onScrollOrResize);
    };
  }, [items.length, stackDistance, stackPosition, itemScale, baseScale, dim]);

  return (
    <div ref={containerRef} className="relative mx-auto w-full max-w-[980px]">
      {items.map((item, index) => {
        const gap = Math.max(0, itemDistance - (items.length - index) * stackDistance);
        return (
          <React.Fragment key={item.id}>
            {index > 0 && <div aria-hidden="true" style={{ height: `${gap}px` }} />}
            <div
              ref={(el) => (slotRefs.current[index] = el)}
              className="sticky"
              style={{
                top: `calc(${stackPosition} + ${index * stackDistance}px)`,
                marginBottom: `${(items.length - 1 - index) * stackDistance}px`,
                zIndex: index + 1,
              }}
            >
              <div className="relative origin-top overflow-hidden rounded-[26px] border border-white/15 bg-[#0B1020] shadow-[0_24px_60px_rgba(5,6,11,0.75)] will-change-transform">
                {renderItem(item, index)}
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 rounded-[inherit] bg-black opacity-[var(--stack-dim,0)] transition-opacity duration-150"
                />
              </div>
            </div>
          </React.Fragment>
        );
      })}
      <div aria-hidden="true" className="h-24" />
    </div>
  );
}
