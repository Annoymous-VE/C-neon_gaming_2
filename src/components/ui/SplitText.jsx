import React from 'react';
import { motion } from 'framer-motion';

/**
 * Staggered word-by-word headline reveal (ReactBits SplitText-inspired).
 * Highlighted words receive continuous cyberpunk glitch slices via .cyber-text + data-text.
 */
export function SplitText({ text, highlightWords = [], className = '', delay = 0 }) {
  const words = text.split(' ');

  return (
    <span className={`inline-block ${className}`}>
      {words.map((word, index) => {
        const isHighlighted = highlightWords.includes(word);
        return (
          <span
            key={`${word}-${index}`}
            className={`mr-[0.26em] inline-block align-bottom last:mr-0 ${
              isHighlighted ? 'overflow-visible' : 'overflow-hidden'
            }`}
          >
            <motion.span
              data-text={isHighlighted ? word : undefined}
              className={`inline-block ${isHighlighted ? 'cyber-text' : ''}`}
              initial={{ y: '105%', opacity: 0 }}
              animate={{ y: '0%', opacity: 1 }}
              transition={{
                duration: 0.65,
                delay: delay + index * 0.07,
                ease: [0.16, 1, 0.3, 1],
              }}
            >
              {word}
            </motion.span>
          </span>
        );
      })}
    </span>
  );
}
