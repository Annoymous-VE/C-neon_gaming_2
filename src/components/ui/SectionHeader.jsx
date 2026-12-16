import React from 'react';
import { SplitText } from './SplitText';
import { AnimatedContent } from './AnimatedContent';

/**
 * Compact, unified section header with alternating Left/Right alignment
 * and animated cyberpunk/gradient accent words.
 */
export function SectionHeader({
  eyebrow,
  title,
  highlightWords = [],
  brief,
  align = 'left',
  theme = 'dark',
  className = '',
}) {
  const isRight = align === 'right';
  const isLight = theme === 'light';

  return (
    <AnimatedContent variant={isRight ? 'slide-right' : 'slide-left'}>
      <div
        className={`max-w-lg ${
          isRight ? 'ml-auto text-right' : 'mr-auto text-left'
        } ${className}`}
      >
        {eyebrow && (
          <span
            className={`font-mono-label text-[11px] font-semibold uppercase tracking-[0.22em] ${
              isLight ? 'text-[#6D28D9]' : 'text-[#34D8FF]'
            }`}
          >
            {eyebrow}
          </span>
        )}

        <h2
          className={`font-display mt-2 text-2xl font-bold uppercase leading-[1.08] tracking-tight sm:text-3xl lg:text-[34px] ${
            isLight ? 'text-[#090D1A]' : 'text-white'
          }`}
        >
          <SplitText text={title} highlightWords={highlightWords} delay={0.05} />
        </h2>

        {brief && (
          <p
            className={`mt-2.5 text-xs leading-relaxed sm:text-sm ${
              isLight ? 'text-[#47506B]' : 'text-[#A6A6C3]'
            }`}
          >
            {brief}
          </p>
        )}
      </div>
    </AnimatedContent>
  );
}
