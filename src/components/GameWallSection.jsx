import React from 'react';
import { DRIFT_WALL_GAMES } from '../data/nexusData';
import { DriftWall } from './ui/DriftWall';
import { SectionHeader } from './ui/SectionHeader';

/**
 * Section 1 (after Hero): Full-Bleed Endless 3D Drift Wall — Left Top Header.
 */
export function GameWallSection({ onOpenGame }) {
  return (
    <section
      id="wall"
      className="relative min-h-[680px] w-full overflow-hidden bg-[#06060E] sm:min-h-[760px]"
    >
      {/* Full-bleed Drift Wall filling the entire section block */}
      <div className="absolute inset-0 h-full w-full">
        <DriftWall
          items={DRIFT_WALL_GAMES}
          columns={9}
          tileWidth={240}
          tileHeight={142}
          gap={20}
          radius={14}
          tilt={16}
          turn={-14}
          perspective={1200}
          depth={80}
          speed={36}
          direction="up"
          variance={0.45}
          parallax={0.6}
          lift={72}
          fade={0.12}
          dim={0.68}
          grayscale={false}
          overlayColor="#06060E"
          onTileClick={(game) => onOpenGame(game)}
        />
      </div>

      {/* Subtle top & bottom edge blends */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-44 bg-gradient-to-b from-[#04050A] via-[#06060E]/65 to-transparent"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-[#080A18] to-transparent"
      />

      {/* Right Top Header */}
      <div className="pointer-events-none relative z-10 mx-auto max-w-[1280px] px-5 pt-14 sm:px-8 sm:pt-18">
        <SectionHeader
          align="right"
          eyebrow="LIVING GAME LIBRARY"
          title="FEATURED GAMES"
          highlightWords={['GAMES']}
        />
      </div>
    </section>
  );
}
