import React, { useRef, useState } from 'react';

/**
 * Bento card with a restrained radial pointer spotlight (ReactBits MagicBento-inspired).
 */
export function MagicBentoCard({ children, className = '', onClick }) {
  const cardRef = useRef(null);
  const [spotlight, setSpotlight] = useState({ x: 50, y: 50, active: false });

  const handleMouseMove = (event) => {
    const rect = cardRef.current?.getBoundingClientRect();
    if (!rect) return;
    const x = ((event.clientX - rect.left) / rect.width) * 100;
    const y = ((event.clientY - rect.top) / rect.height) * 100;
    setSpotlight({ x, y, active: true });
  };

  const handleMouseLeave = () => {
    setSpotlight((prev) => ({ ...prev, active: false }));
  };

  return (
    <div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      onClick={onClick}
      className={`group relative overflow-hidden rounded-2xl border border-white/10 bg-[#0B1020]/90 transition-colors duration-300 hover:border-[#965BFF]/40 ${className}`}
    >
      {/* Pointer-following subtle spotlight */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 transition-opacity duration-300"
        style={{
          opacity: spotlight.active ? 1 : 0,
          background: `radial-gradient(420px circle at ${spotlight.x}% ${spotlight.y}%, rgba(150, 91, 255, 0.14), transparent 65%)`,
        }}
      />
      {children}
    </div>
  );
}
