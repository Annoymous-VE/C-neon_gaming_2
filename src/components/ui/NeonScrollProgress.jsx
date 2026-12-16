import React from 'react';
import { motion, useScroll, useSpring } from 'framer-motion';

/**
 * Fixed razor-thin neon scroll progress bar beneath the top viewport edge.
 * Uses GPU scaleX transform smoothed with a spring.
 */
export function NeonScrollProgress() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 28,
    restDelta: 0.001,
  });

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-x-0 top-0 z-[60] h-[2px] bg-transparent"
    >
      <motion.div
        style={{ scaleX }}
        className="h-full w-full origin-left bg-gradient-to-r from-[#965BFF] via-[#34D8FF] to-[#EA48D5] shadow-[0_0_12px_rgba(52,216,255,0.75)]"
      />
    </div>
  );
}
