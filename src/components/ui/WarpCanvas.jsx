import React, { useEffect, useRef } from 'react';

/**
 * Animated neon star-streak / warp-field canvas for the Final CTA background.
 * Renders subtle outward-streaming cyan, violet, and pink light streaks
 * while respecting prefers-reduced-motion.
 */
export function WarpCanvas({ className = '' }) {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let frameId;
    let width = (canvas.width = canvas.offsetWidth);
    let height = (canvas.height = canvas.offsetHeight);

    const handleResize = () => {
      if (!canvas) return;
      width = canvas.width = canvas.offsetWidth;
      height = canvas.height = canvas.offsetHeight;
    };
    window.addEventListener('resize', handleResize);

    const palette = ['rgba(52, 216, 255, 0.55)', 'rgba(150, 91, 255, 0.55)', 'rgba(234, 72, 213, 0.45)'];
    const count = window.innerWidth < 768 ? 28 : 54;
    const stars = Array.from({ length: count }, (_, i) => ({
      angle: Math.random() * Math.PI * 2,
      dist: 20 + Math.random() * (Math.max(width, height) * 0.55),
      speed: 0.4 + Math.random() * 1.1,
      length: 8 + Math.random() * 18,
      color: palette[i % palette.length],
    }));

    const render = () => {
      ctx.clearRect(0, 0, width, height);
      const cx = width / 2;
      const cy = height / 2;
      const maxDist = Math.hypot(cx, cy) + 40;

      for (const s of stars) {
        if (!reducedMotion) {
          s.dist += s.speed;
          if (s.dist > maxDist) {
            s.dist = 12 + Math.random() * 40;
            s.angle = Math.random() * Math.PI * 2;
          }
        }
        const x1 = cx + Math.cos(s.angle) * s.dist;
        const y1 = cy + Math.sin(s.angle) * s.dist;
        const x2 = cx + Math.cos(s.angle) * (s.dist + s.length);
        const y2 = cy + Math.sin(s.angle) * (s.dist + s.length);

        ctx.beginPath();
        ctx.moveTo(x1, y1);
        ctx.lineTo(x2, y2);
        ctx.strokeStyle = s.color;
        ctx.lineWidth = 1.4;
        ctx.stroke();
      }

      if (!reducedMotion) {
        frameId = requestAnimationFrame(render);
      }
    };

    render();

    return () => {
      window.removeEventListener('resize', handleResize);
      if (frameId) cancelAnimationFrame(frameId);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className={`pointer-events-none absolute inset-0 h-full w-full ${className}`}
    />
  );
}
