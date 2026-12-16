import React from 'react';
import { motion } from 'framer-motion';

/**
 * Distinct viewport-triggered entrance presets so each NEXUS section
 * reveals with its own visual character while triggering only once.
 */
const VARIANTS = {
  'fade-up': {
    initial: { opacity: 0, y: 24 },
    visible: { opacity: 1, y: 0 },
  },
  'slide-left': {
    initial: { opacity: 0, x: -42, scale: 0.97 },
    visible: { opacity: 1, x: 0, scale: 1 },
  },
  'slide-right': {
    initial: { opacity: 0, x: 42, scale: 0.97 },
    visible: { opacity: 1, x: 0, scale: 1 },
  },
  'depth-pop': {
    initial: { opacity: 0, y: 36, scale: 0.92, rotateX: 10 },
    visible: { opacity: 1, y: 0, scale: 1, rotateX: 0 },
  },
  'clip-scan': {
    initial: { opacity: 0, clipPath: 'inset(0 100% 0 0)' },
    visible: { opacity: 1, clipPath: 'inset(0 0% 0 0)' },
  },
  'clip-up': {
    initial: { opacity: 0, clipPath: 'inset(24% 0 0 0)', y: 20, filter: 'blur(4px)' },
    visible: { opacity: 1, clipPath: 'inset(0% 0 0 0)', y: 0, filter: 'blur(0px)' },
  },
};

export function AnimatedContent({
  children,
  className = '',
  delay = 0,
  duration = 0.65,
  variant = 'fade-up',
  style,
}) {
  const preset = VARIANTS[variant] || VARIANTS['fade-up'];

  return (
    <motion.div
      className={className}
      style={style}
      initial={preset.initial}
      whileInView={preset.visible}
      viewport={{ once: true, amount: 0.01 }}
      transition={{
        duration,
        delay,
        ease: [0.16, 1, 0.3, 1],
      }}
    >
      {children}
    </motion.div>
  );
}
