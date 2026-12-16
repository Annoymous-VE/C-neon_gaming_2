import React from 'react';
import { DRIFT_WALL_GAMES } from '../data/nexusData';
import { DriftWall } from './ui/DriftWall';

/**
 * Section 3: Full-Bleed Endless 3D Drift Wall — "Featured Games".
 * Fills the entire section block edge-to-edge with 7 tilted drifting columns.
 */
export function GameWallSection({ onOpenGame }) {
  return (
    <section
      id="wall"
      className="relative min-h-[680px] w-full overflow-hidden bg-[#06060E] sm:min-h-[780px]"
    >
      {/* Full-bleed Drift Wall filling the entire section block */}
      <div className="absolute inset-0 h-full w-full">
        <DriftWall
          items={DRIFT_WALL_GAMES}
          columns={7}
          tileWidth={230}
          tileHeight={138}
          gap={20}
          radius={14}
          tilt={16}
          turn={-14}
          perspective={1200}
          depth={110}
          speed={36}
          direction="up"
          variance={0.45}
          parallax={0.6}
          lift={72}
          fade={0.18}
          dim={0.66}
          grayscale={false}
          overlayColor="#06060E"
          onTileClick={(game) => onOpenGame(game)}
        />
      </div>

      {/* Subtle top & bottom edge blends */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-44 bg-gradient-to-b from-[#05060B]/90 via-[#06060E]/55 to-transparent"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-[#070A14] to-transparent"
      />

      {/* Section Heading Only */}
      <div className="pointer-events-none relative z-10 mx-auto max-w-[1280px] px-5 pt-16 sm:px-8 sm:pt-20">
        <h2 className="font-display text-3xl font-bold text-white sm:text-4xl">
          Featured Games
        </h2>
      </div>
    </section>
  );
}
