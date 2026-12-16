import React, { useRef, useState } from 'react';

/**
 * Combined 3D tilt + cursor-reactive spotlight card (ReactBits TiltedCard + SpotlightCard).
 * Provides subtle depth, pointer-following purple/cyan light, and border illumination.
 */
export function TiltedCard({ children, className = '' }) {
  const cardRef = useRef(null);
  const [transform, setTransform] = useState('perspective(950px) rotateX(0deg) rotateY(0deg)');
  const [spotlight, setSpotlight] = useState({ x: 50, y: 50, active: false });

  const handleMouseMove = (event) => {
    if (
      window.matchMedia('(pointer: coarse)').matches ||
      window.matchMedia('(prefers-reduced-motion: reduce)').matches
    ) {
      return;
    }

    const rect = cardRef.current?.getBoundingClientRect();
    if (!rect) return;

    const px = ((event.clientX - rect.left) / rect.width) * 100;
    const py = ((event.clientY - rect.top) / rect.height) * 100;
    setSpotlight({ x: px, y: py, active: true });

    const x = (event.clientX - rect.left) / rect.width - 0.5;
    const y = (event.clientY - rect.top) / rect.height - 0.5;

    const rotateY = (x * 6).toFixed(2);
    const rotateX = (-y * 6).toFixed(2);
    setTransform(
      `perspective(950px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale3d(1.015, 1.015, 1.015)`
    );
  };

  const handleMouseLeave = () => {
    setTransform('perspective(950px) rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)');
    setSpotlight((prev) => ({ ...prev, active: false }));
  };

  return (
    <div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{
        transform,
        transition: 'transform 260ms cubic-bezier(0.16, 1, 0.3, 1)',
      }}
      className={`relative rounded-2xl ${className}`}
    >
      {/* Pointer-following purple/cyan spotlight overlay */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-20 rounded-2xl transition-opacity duration-300"
        style={{
          opacity: spotlight.active ? 1 : 0,
          background: `radial-gradient(360px circle at ${spotlight.x}% ${spotlight.y}%, rgba(52, 216, 255, 0.14), rgba(150, 91, 255, 0.08) 40%, transparent 70%)`,
        }}
      />
      {children}
    </div>
  );
}
