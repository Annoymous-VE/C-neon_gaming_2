import React from 'react';

/**
 * Subtle atmospheric aurora backdrop for the Hero and Final CTA.
 * Uses restrained purple (#965BFF) and electric cyan (#34D8FF) radial gradients
 * with GPU-friendly CSS animation that automatically pauses under prefers-reduced-motion.
 */
export function AuroraBackground({ className = '' }) {
  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none absolute inset-0 overflow-hidden ${className}`}
    >
      {/* Primary violet aurora glow */}
      <div
        className="aurora-layer absolute -top-1/3 left-1/4 h-[620px] w-[720px] rounded-full blur-[120px]"
        style={{
          background:
            'radial-gradient(circle at center, rgba(150, 91, 255, 0.28) 0%, rgba(150, 91, 255, 0) 70%)',
        }}
      />
      {/* Secondary cyan atmospheric glow */}
      <div
        className="aurora-layer absolute -bottom-1/4 right-1/6 h-[520px] w-[640px] rounded-full blur-[130px]"
        style={{
          animationDelay: '-7s',
          background:
            'radial-gradient(circle at center, rgba(52, 216, 255, 0.2) 0%, rgba(52, 216, 255, 0) 70%)',
        }}
      />
    </div>
  );
}
