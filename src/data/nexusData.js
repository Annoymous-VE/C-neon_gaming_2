/**
 * Sample & curated catalog for NEXUS — Beyond Gaming.
 * - DRIFT_WALL_GAMES: 18 iconic real games with local verified capsule/header artwork
 *   for the ReactBits-inspired 3D Drift Wall section.
 * - GAMES: 14 illustrative showcase entries (2 per genre across all 7 genres)
 *   for the 3D Orbit Carousel in Featured Games.
 */

export const NAV_LINKS = [
  { id: 'discover', label: 'Discover', href: '#discover' },
  { id: 'games', label: 'Gear & Dev', href: '#games' },
  { id: 'culture', label: 'Culture', href: '#culture' },
  { id: 'showcase', label: 'Esports', href: '#showcase' },
  { id: 'wall', label: 'Featured', href: '#wall' },
];

export const QUICK_CATEGORIES = [
  { label: 'Action', genreId: 'action-adventure' },
  { label: 'RPG', genreId: 'rpg-fantasy' },
  { label: 'Racing', genreId: 'racing-sports' },
  { label: 'Survival', genreId: 'survival-horror' },
  { label: 'Indie', genreId: 'indie' },
];

export const GENRES = [
  {
    id: 'action-adventure',
    title: 'Action & Adventure',
    shortDesc: 'Kinetic combat, vertical traversal, and high-stakes narrative worlds.',
    accent: 'purple',
    span: 'lg:col-span-2',
    image: '/images/game-aether-protocol.jpg',
    tag: 'Kinetic Worlds',
  },
  {
    id: 'fps-shooting',
    title: 'FPS & Shooting',
    shortDesc: 'Precision gunplay, tactical squad dynamics, and reactive arenas.',
    accent: 'cyan',
    span: 'lg:col-span-1',
    image: '/images/culture-arena.jpg',
    tag: 'Tactical Precision',
  },
  {
    id: 'rpg-fantasy',
    title: 'RPG & Fantasy',
    shortDesc: 'Deep character builds, branching lore, and mythic realms.',
    accent: 'purple',
    span: 'lg:col-span-1',
    image: '/images/game-eclipse-blade.jpg',
    tag: 'Mythic Lore',
  },
  {
    id: 'racing-sports',
    title: 'Racing & Sports',
    shortDesc: 'Anti-gravity circuits, razor-thin slipstreams, and pure velocity.',
    accent: 'cyan',
    span: 'lg:col-span-1',
    image: '/images/game-apex-vector.jpg',
    tag: 'High Velocity',
  },
  {
    id: 'survival-horror',
    title: 'Survival & Horror',
    shortDesc: 'Resource tension, derelict stations, and atmospheric dread.',
    accent: 'pink',
    span: 'lg:col-span-1',
    image: '/images/game-void-station.jpg',
    tag: 'Atmospheric Dread',
  },
  {
    id: 'strategy-simulation',
    title: 'Strategy & Simulation',
    shortDesc: 'Fleet logistics, orbital command, and emergent systems.',
    accent: 'cyan',
    span: 'lg:col-span-1',
    image: '/images/game-orbital-command.jpg',
    tag: 'Grand Systems',
  },
  {
    id: 'indie',
    title: 'Indie Games',
    shortDesc: 'Hand-crafted mechanics, bold art direction, and fresh voices.',
    accent: 'pink',
    span: 'lg:col-span-2',
    image: '/images/showcase-starfall.jpg',
    tag: 'Curated Originals',
  },
];

export const DRIFT_WALL_GAMES = [
  {
    id: 'wall-cyberpunk',
    title: 'Cyberpunk 2077',
    genreId: 'rpg-fantasy',
    genreLabel: 'Open-World RPG',
    image: '/images/wall/cyberpunk-2077.jpg',
    platforms: ['PC', 'PS5', 'Xbox Series X'],
    description: 'An open-world, action-adventure RPG set in the dark future megalopolis of Night City.',
    highlights: ['Vertical cybernetic metropolis', 'Deep build customization', 'Phantom Liberty expansion'],
    tags: ['Cyberpunk', 'RPG', 'Sci-Fi'],
  },
  {
    id: 'wall-elden-ring',
    title: 'ELDEN RING',
    genreId: 'rpg-fantasy',
    genreLabel: 'Action RPG',
    image: '/images/wall/elden-ring.jpg',
    platforms: ['PC', 'PS5', 'Xbox Series X'],
    description: 'Rise, Tarnished, and be guided by grace to brandish the power of the Elden Ring in the Lands Between.',
    highlights: ['Seamless open dark-fantasy world', 'Build variety & weapon arts', 'Monumental boss encounters'],
    tags: ['RPG', 'Dark Fantasy', 'Open World'],
  },
  {
    id: 'wall-hollow-knight',
    title: 'Hollow Knight',
    genreId: 'indie',
    genreLabel: 'Indie Metroidvania',
    image: '/images/wall/hollow-knight.jpg',
    platforms: ['PC', 'Switch', 'PS5'],
    description: 'Forge your own path in Hallownest, a vast ruined kingdom of insects and heroes.',
    highlights: ['Hand-drawn 2D art direction', 'Tight responsive combat', 'Interconnected cavern world'],
    tags: ['Indie', 'Metroidvania', 'Atmospheric'],
  },
  {
    id: 'wall-hades-2',
    title: 'Hades II',
    genreId: 'indie',
    genreLabel: 'Indie Roguelike',
    image: '/images/wall/hades-2.jpg',
    platforms: ['PC'],
    description: 'Battle beyond the Underworld using dark sorcery to take on the Titan of Time.',
    highlights: ['Fast reactive combat', 'Arcana & boon synergies', 'Rich mythological cast'],
    tags: ['Indie', 'Roguelike', 'Action'],
  },
  {
    id: 'wall-bg3',
    title: "Baldur's Gate 3",
    genreId: 'rpg-fantasy',
    genreLabel: 'Party RPG',
    image: '/images/wall/baldurs-gate-3.jpg',
    platforms: ['PC', 'PS5', 'Xbox Series X'],
    description: 'Gather your party and return to the Forgotten Realms in a tale of fellowship, betrayal, and survival.',
    highlights: ['Deep tactical turn-based combat', 'Reactive narrative choices', 'Co-op multiplayer campaign'],
    tags: ['RPG', 'Fantasy', 'Tactical'],
  },
  {
    id: 'wall-doom-eternal',
    title: 'DOOM Eternal',
    genreId: 'fps-shooting',
    genreLabel: 'FPS & Shooting',
    image: '/images/wall/doom-eternal.jpg',
    platforms: ['PC', 'PS5', 'Xbox Series X', 'Switch'],
    description: 'Become the Slayer in an epic single-player campaign to conquer demons across dimensions.',
    highlights: ['High-speed push-forward combat', 'Precision arsenal mastery', 'Driving industrial score'],
    tags: ['FPS', 'Action', 'Sci-Fi'],
  },
  {
    id: 'wall-cs2',
    title: 'Counter-Strike 2',
    genreId: 'fps-shooting',
    genreLabel: 'Tactical FPS',
    image: '/images/wall/counter-strike-2.jpg',
    platforms: ['PC'],
    description: 'The premier competitive 5v5 tactical shooter built on Source 2 with sub-tick precision.',
    highlights: ['Volumetric reactive smoke', 'Classic competitive maps', 'Precision recoil mechanics'],
    tags: ['FPS', 'Competitive', 'Tactical'],
  },
  {
    id: 'wall-apex',
    title: 'Apex Legends',
    genreId: 'fps-shooting',
    genreLabel: 'Hero Shooter',
    image: '/images/wall/apex-legends.jpg',
    platforms: ['PC', 'PS5', 'Xbox Series X', 'Switch'],
    description: 'Master an ever-growing roster of legendary characters in fast-paced squad battle royale.',
    highlights: ['Fluid movement & ping system', 'Synergistic squad abilities', 'Dynamic evolving arenas'],
    tags: ['FPS', 'Battle Royale', 'Sci-Fi'],
  },
  {
    id: 'wall-rdr2',
    title: 'Red Dead Redemption 2',
    genreId: 'action-adventure',
    genreLabel: 'Action & Adventure',
    image: '/images/wall/rdr2.jpg',
    platforms: ['PC', 'PS5', 'Xbox Series X'],
    description: 'An epic tale of honor and loyalty across America’s unforgiving heartland at the dawn of the modern age.',
    highlights: ['Living frontier ecosystem', 'Cinematic narrative pacing', 'Detailed world simulation'],
    tags: ['Action', 'Adventure', 'Story-Rich'],
  },
  {
    id: 'wall-helldivers-2',
    title: 'HELLDIVERS 2',
    genreId: 'fps-shooting',
    genreLabel: 'Co-op Shooter',
    image: '/images/wall/helldivers-2.jpg',
    platforms: ['PC', 'PS5'],
    description: 'Enlist in the Galaxy’s Last Line of Offence and coordinate orbital stratagems in 4-player co-op.',
    highlights: ['Tactical orbital stratagems', 'Dynamic galactic war front', 'Chaotic squad teamwork'],
    tags: ['Shooter', 'Co-op', 'Sci-Fi'],
  },
  {
    id: 'wall-control',
    title: 'CONTROL Ultimate Edition',
    genreId: 'action-adventure',
    genreLabel: 'Supernatural Action',
    image: '/images/wall/control.jpg',
    platforms: ['PC', 'PS5', 'Xbox Series X'],
    description: 'Master telekinetic abilities and the shifting Brutalist architecture of the Oldest House.',
    highlights: ['Destructible brutalist environments', 'Telekinetic combat flow', 'Surreal paranatural lore'],
    tags: ['Action', 'Sci-Fi', 'Atmospheric'],
  },
  {
    id: 'wall-portal-2',
    title: 'Portal 2',
    genreId: 'indie',
    genreLabel: 'Puzzle Adventure',
    image: '/images/wall/portal-2.jpg',
    platforms: ['PC', 'Switch'],
    description: 'Outsmart Aperture Science with momentum-bending portals, physics gels, and razor-sharp humor.',
    highlights: ['Ingenious spatial puzzles', 'Iconic narrative & voice cast', 'Dedicated co-op campaign'],
    tags: ['Puzzle', 'Sci-Fi', 'Co-op'],
  },
  {
    id: 'wall-subnautica',
    title: 'Subnautica',
    genreId: 'survival-horror',
    genreLabel: 'Oceanic Survival',
    image: '/images/wall/subnautica.jpg',
    platforms: ['PC', 'PS5', 'Xbox Series X', 'Switch'],
    description: 'Descend into the depths of an alien ocean world filled with wonder, bioluminescence, and peril.',
    highlights: ['Deep-sea base building', 'Submersible exploration', 'Atmospheric abyssal tension'],
    tags: ['Survival', 'Exploration', 'Sci-Fi'],
  },
  {
    id: 'wall-stellaris',
    title: 'Stellaris',
    genreId: 'strategy-simulation',
    genreLabel: 'Grand Strategy',
    image: '/images/wall/stellaris.jpg',
    platforms: ['PC', 'PS5', 'Xbox Series X'],
    description: 'Explore a vast galaxy full of wonder, forge interstellar empires, and chart cosmic anomalies.',
    highlights: ['Deep empire customization', 'Emergent galactic diplomacy', 'Real-time grand strategy'],
    tags: ['Strategy', 'Sci-Fi', 'Simulation'],
  },
  {
    id: 'wall-ghost',
    title: 'Ghost of Tsushima',
    genreId: 'action-adventure',
    genreLabel: 'Action & Adventure',
    image: '/images/wall/ghost-of-tsushima.jpg',
    platforms: ['PC', 'PS5'],
    description: 'Forge a new path and wage an unconventional war for the freedom of Tsushima Island.',
    highlights: ['Guiding wind exploration', 'Lethal katana stance duels', 'Painterly open-world vistas'],
    tags: ['Action', 'Adventure', 'Open World'],
  },
  {
    id: 'wall-witcher-3',
    title: 'The Witcher 3: Wild Hunt',
    genreId: 'rpg-fantasy',
    genreLabel: 'Story-Driven RPG',
    image: '/images/wall/witcher-3.jpg',
    platforms: ['PC', 'PS5', 'Xbox Series X', 'Switch'],
    description: 'Step into the boots of Geralt of Rivia, a monster slayer for hire across a war-torn continent.',
    highlights: ['Reactive side quests & lore', 'Alchemy & sign combat', 'Expansive fantasy realms'],
    tags: ['RPG', 'Fantasy', 'Story-Rich'],
  },
  {
    id: 'wall-destiny-2',
    title: 'Destiny 2',
    genreId: 'fps-shooting',
    genreLabel: 'Sci-Fi Action MMO',
    image: '/images/wall/destiny-2.jpg',
    platforms: ['PC', 'PS5', 'Xbox Series X'],
    description: 'Dive into the world of Destiny 2 to explore the mysteries of the solar system and responsive FPS combat.',
    highlights: ['6-player cooperative raids', 'Exotic weapon crafting', 'Crisp sci-fi gunplay'],
    tags: ['FPS', 'Sci-Fi', 'Co-op'],
  },
  {
    id: 'wall-forza-5',
    title: 'Forza Horizon 5',
    genreId: 'racing-sports',
    genreLabel: 'Open-World Racing',
    image: '/images/wall/forza-horizon-5.jpg',
    platforms: ['PC', 'Xbox Series X'],
    description: 'Lead breathtaking expeditions across the vibrant, ever-evolving open-world landscapes of Mexico.',
    highlights: ['Dynamic weather & seasons', 'Hundreds of tuned vehicles', 'Seamless open-world Horizon Festival'],
    tags: ['Racing', 'Open World', 'Arcade'],
  },
];

export const GAMES = [
  // Action & Adventure (2)
  {
    id: 'aether-protocol',
    title: 'Aether Protocol',
    genreId: 'action-adventure',
    genreLabel: 'Action & Adventure',
    featured: true,
    platforms: ['PC', 'PS5', 'Xbox Series X'],
    releaseWindow: 'Illustrative Showcase',
    summary:
      'Navigate a rain-slicked vertical megacity where neural relays rewrite reality mid-combat.',
    description:
      'Step into the boots of an independent courier caught between orbital syndicates. Combine grapple-assisted traversal with real-time cybernetic parry mechanics across interconnected districts.',
    highlights: ['Seamless vertical district traversal', 'Dynamic weather & neon lighting', 'Branching faction allegiances'],
    image: '/images/game-aether-protocol.jpg',
    imagePosition: 'object-center',
    tags: ['Action', 'Cyberpunk', 'Story-Rich'],
  },
  {
    id: 'kestrel-drift',
    title: 'Kestrel: Skyward',
    genreId: 'action-adventure',
    genreLabel: 'Action & Adventure',
    featured: false,
    platforms: ['PC', 'PS5'],
    releaseWindow: 'Illustrative Showcase',
    summary:
      'Ascend suspended obsidian citadels using kinetic wind-gliders and resonant blade combat.',
    description:
      'Chart floating megastructures above a fractured cloud sea. Every spire hides forgotten propulsion relics and agile aerial encounters.',
    highlights: ['Momentum-driven glider traversal', 'Vertical spire dungeons', 'Reactive storm physics'],
    image: '/images/hero-world.jpg',
    imagePosition: 'object-center',
    tags: ['Action', 'Adventure', 'Traversal'],
  },

  // FPS & Shooting (2)
  {
    id: 'neon-breach',
    title: 'Neon Breach',
    genreId: 'fps-shooting',
    genreLabel: 'FPS & Shooting',
    featured: false,
    platforms: ['PC', 'PS5', 'Xbox Series X'],
    releaseWindow: 'Illustrative Showcase',
    summary:
      'Fast-paced tactical 5v5 arena encounters built around destructible cover and light-based recon.',
    description:
      'Outmaneuver rival squads in compact, readable arenas where every sightline and acoustic cue rewards crisp coordination.',
    highlights: ['128-tick responsive gunplay', 'Clean tactical sightlines', 'Custom arena training range'],
    image: '/images/culture-arena.jpg',
    imagePosition: 'object-center',
    tags: ['FPS', 'Tactical', 'Competitive'],
  },
  {
    id: 'helios-sector',
    title: 'Helios Sector',
    genreId: 'fps-shooting',
    genreLabel: 'FPS & Shooting',
    featured: false,
    platforms: ['PC', 'Xbox Series X'],
    releaseWindow: 'Illustrative Showcase',
    summary:
      'Co-op extraction shooter inside decaying orbital reactors bathed in volumetric emergency light.',
    description:
      'Coordinate thermal scans, breach sealed bulkheads, and extract unstable core data before station gravity collapses.',
    highlights: ['3-player tactical co-op', 'Ballistic penetration & ricochet', 'Zero-G breach corridors'],
    image: '/images/game-void-station.jpg',
    imagePosition: 'object-right',
    tags: ['FPS', 'Co-op', 'Extraction'],
  },

  // RPG & Fantasy (2)
  {
    id: 'eclipse-blade',
    title: 'Eclipse Blade',
    genreId: 'rpg-fantasy',
    genreLabel: 'RPG & Fantasy',
    featured: false,
    platforms: ['PC', 'PS5'],
    releaseWindow: 'Illustrative Showcase',
    summary:
      'An atmospheric dark-fantasy RPG set beneath a fractured moon and forgotten obsidian citadels.',
    description:
      'Forge your path through ruined astral sanctuaries. Master spectral weapon stances and uncover ancient inscriptions that reshape how magic behaves across the world.',
    highlights: ['Stance-based melee & spellweaving', 'Interconnected ruin exploration', 'Atmospheric orchestral score'],
    image: '/images/game-eclipse-blade.jpg',
    imagePosition: 'object-center',
    tags: ['RPG', 'Dark Fantasy', 'Exploration'],
  },
  {
    id: 'astral-crown',
    title: 'Astral Crown',
    genreId: 'rpg-fantasy',
    genreLabel: 'RPG & Fantasy',
    featured: false,
    platforms: ['PC', 'PS5', 'Switch'],
    releaseWindow: 'Illustrative Showcase',
    summary:
      'Lead a party of arcane scholars across bioluminescent valleys to reforge a shattered star-gate.',
    description:
      'Turn-based tactical spellcraft meets open-zone exploration. Combine elemental relics with companion bonds to unlock lost astral paths.',
    highlights: ['Synergistic party spellcraft', 'Hand-painted mythic vistas', 'Branching companion quests'],
    image: '/images/showcase-starfall.jpg',
    imagePosition: 'object-left',
    tags: ['RPG', 'Fantasy', 'Party-Based'],
  },

  // Racing & Sports (2)
  {
    id: 'apex-vector',
    title: 'Apex Vector Zero',
    genreId: 'racing-sports',
    genreLabel: 'Racing & Sports',
    featured: false,
    platforms: ['PC', 'PS5', 'Xbox Series X'],
    releaseWindow: 'Illustrative Showcase',
    summary:
      'Split-second anti-gravity racing across suspended mag-lev ribbons and neon canyon tunnels.',
    description:
      'Tuned for pure flow state. Balance thruster heat, magnetic apex drifting, and slipstream boosts on tracks suspended miles above the clouds.',
    highlights: ['120 FPS precision handling model', 'Dynamic track weather shifts', 'Ghost time-trial telemetry'],
    image: '/images/game-apex-vector.jpg',
    imagePosition: 'object-center',
    tags: ['Racing', 'Sci-Fi', 'Arcade'],
  },
  {
    id: 'hyperion-gp',
    title: 'Hyperion GP',
    genreId: 'racing-sports',
    genreLabel: 'Racing & Sports',
    featured: false,
    platforms: ['PC', 'PS5'],
    releaseWindow: 'Illustrative Showcase',
    summary:
      'Night-circuit championship racing through rain-soaked metropolitan expressways and glass tunnels.',
    description:
      'Master tire temperature, active aero flaps, and slipstream overtakes across 12 iconic futuristic street circuits.',
    highlights: ['Dynamic wet-track physics', 'Full cockpit telemetry HUD', 'Custom livery studio'],
    image: '/images/game-aether-protocol.jpg',
    imagePosition: 'object-right',
    tags: ['Racing', 'Motorsport', 'Night'],
  },

  // Survival & Horror (2)
  {
    id: 'void-station',
    title: 'Void Station 09',
    genreId: 'survival-horror',
    genreLabel: 'Survival & Horror',
    featured: false,
    platforms: ['PC', 'PS5'],
    releaseWindow: 'Illustrative Showcase',
    summary:
      'Restore power to a silent orbital research ring while rationing oxygen, light, and nerve.',
    description:
      'Every bulkhead hides a choice: divert auxiliary power to motion sensors or life support. Designed around spatial audio and diegetic visor interfaces.',
    highlights: ['Diegetic zero-HUD visor', 'Reactive acoustic stealth', 'Zero-gravity salvage sectors'],
    image: '/images/game-void-station.jpg',
    imagePosition: 'object-left',
    tags: ['Survival', 'Horror', 'Sci-Fi'],
  },
  {
    id: 'abyssal-echo',
    title: 'Abyssal Echo',
    genreId: 'survival-horror',
    genreLabel: 'Survival & Horror',
    featured: false,
    platforms: ['PC'],
    releaseWindow: 'Illustrative Showcase',
    summary:
      'Pilot a lone deep-sea research rig into an uncharted oceanic trench pulsing with unknown signals.',
    description:
      'Manage hull pressure, sonar pings, and battery reserves while navigating pitch-black underwater ruins.',
    highlights: ['Sonar-guided navigation', 'Tactile submarine cockpit', 'Dynamic pressure hazards'],
    image: '/images/game-eclipse-blade.jpg',
    imagePosition: 'object-right',
    tags: ['Survival', 'Horror', 'Deep-Sea'],
  },

  // Strategy & Simulation (2)
  {
    id: 'orbital-command',
    title: 'Orbital Command',
    genreId: 'strategy-simulation',
    genreLabel: 'Strategy & Simulation',
    featured: false,
    platforms: ['PC'],
    releaseWindow: 'Illustrative Showcase',
    summary:
      'Plot real-time orbital trajectories and command autonomous mecha wings across ringed exoplanets.',
    description:
      'A tactile grand-strategy sandbox where gravity wells, sensor lag, and supply corridors matter as much as firepower.',
    highlights: ['True orbital mechanics', 'Tactical pause & trajectory planner', 'Modular fleet engineering'],
    image: '/images/game-orbital-command.jpg',
    imagePosition: 'object-center',
    tags: ['Strategy', 'Simulation', 'Mecha'],
  },
  {
    id: 'terra-architect',
    title: 'Terra Architect',
    genreId: 'strategy-simulation',
    genreLabel: 'Strategy & Simulation',
    featured: false,
    platforms: ['PC', 'Mac'],
    releaseWindow: 'Illustrative Showcase',
    summary:
      'Design self-sustaining domed arcologies and atmospheric shields across volatile exoplanet moons.',
    description:
      'Balance solar array grids, magnetic storm deflectors, and transit monorails in a serene yet deep sci-fi city builder.',
    highlights: ['Atmospheric dome simulation', 'Modular transit networks', 'Creative sandbox mode'],
    image: '/images/hero-world.jpg',
    imagePosition: 'object-right',
    tags: ['Strategy', 'City Builder', 'Simulation'],
  },

  // Indie Games (2)
  {
    id: 'starfall-echo',
    title: 'Starfall Echo',
    genreId: 'indie',
    genreLabel: 'Indie Games',
    featured: false,
    platforms: ['PC', 'Switch'],
    releaseWindow: 'Illustrative Showcase',
    summary:
      'An intimate sci-fi journey about decoding harmonic signals left inside an ancient ring-gate.',
    description:
      'Explore bioluminescent valleys at your own pace, tuning acoustic relics to awaken dormant architecture and piece together a lost expedition.',
    highlights: ['Harmonic puzzle mechanics', 'Painterly sci-fi vistas', 'Non-violent contemplative pacing'],
    image: '/images/showcase-starfall.jpg',
    imagePosition: 'object-center',
    tags: ['Indie', 'Adventure', 'Atmospheric'],
  },
  {
    id: 'chromafall',
    title: 'Chromafall',
    genreId: 'indie',
    genreLabel: 'Indie Games',
    featured: false,
    platforms: ['PC', 'Switch', 'PS5'],
    releaseWindow: 'Illustrative Showcase',
    summary:
      'A minimalist synth-wave puzzle platformer where light frequency reshapes solid geometry.',
    description:
      'Shift between violet and cyan spectrums mid-leap to phase through barriers and illuminate silent monoliths.',
    highlights: ['Spectrum-shifting platforming', 'Reactive synth soundtrack', 'Speedrun ghost mode'],
    image: '/images/game-apex-vector.jpg',
    imagePosition: 'object-left',
    tags: ['Indie', 'Puzzle', 'Platformer'],
  },
];

export const SHOWCASE_WORLD = {
  eyebrow: 'E-SPORTS & COMPETITIVE GAMING',
  title: 'ENTER THE WORLD OF ESPORTS',
  subtitle:
    'Enter into the world of esports — where split-second reflexes, tactical team synergy, and stadium-scale pressure collide.',
};

export const HUB_CARDS = [
  {
    id: 'hub-gaming-pc',
    title: 'Custom Gaming PCs & Rigs',
    genreLabel: 'Hardware',
    tagLabel: 'PC Builds',
    summary: 'High-airflow liquid-cooled rigs and GPU benchmarks tuned for 240Hz play.',
    description:
      'Compare curated desktop builds, GPU pairings, and thermal-tuned components designed for competitive frame rates and smooth 4K worlds.',
    highlights: ['240Hz+ competitive frame-time targets', 'Modular upgrade paths', 'Curated thermal & PSU guides'],
    platforms: ['Desktop', 'Workstation'],
    image: '/images/hub/hub-pc.jpg',
    tags: ['PC', 'Hardware', 'Builds'],
  },
  {
    id: 'hub-peripherals',
    title: 'Pro Mice & Keyboards',
    genreLabel: 'Peripherals',
    tagLabel: 'Gear',
    summary: 'Ultra-lightweight wireless mice, rapid-trigger switches, and low-latency pads.',
    description:
      'Explore precision input gear built for fast flicks, crisp actuation, and zero wireless interference.',
    highlights: ['Sub-60g wireless esports mice', 'Hall-effect rapid-trigger boards', 'Low-friction control surfaces'],
    platforms: ['PC', 'Console'],
    image: '/images/hub/hub-mouse.jpg',
    tags: ['Mouse', 'Keyboard', 'Gear'],
  },
  {
    id: 'hub-audio',
    title: 'Spatial Audio & Earphones',
    genreLabel: 'Audio',
    tagLabel: 'Headsets',
    summary: 'Studio IEMs, open-back headsets, and acoustic tuning for positional clarity.',
    description:
      'Hear every footstep and environmental cue with tournament-grade in-ear monitors and low-latency wireless audio.',
    highlights: ['Balanced acoustic imaging', 'Noise-isolating stage IEMs', 'Broadcast-clear boom mics'],
    platforms: ['PC', 'PS5', 'Mobile'],
    image: '/images/hub/hub-audio.jpg',
    tags: ['Earphones', 'Audio', 'Headsets'],
  },
  {
    id: 'hub-gamedev-guide',
    title: 'Game Dev & Engine Guides',
    genreLabel: 'Dev Courses',
    tagLabel: 'Programming',
    summary: 'Hands-on C++, GDScript, physics loops, and netcode guides for game programmers.',
    description:
      'Structured developer tracks covering entity architectures, deterministic physics, input buffering, and multiplayer replication.',
    highlights: ['Engine architecture & C++ patterns', '60fps profiling & memory budgets', 'Complete playable starter repos'],
    platforms: ['Godot', 'Unreal', 'C++'],
    image: '/images/hub/hub-dev-godot.jpg',
    tags: ['Game Dev', 'Programming', 'Courses'],
  },
  {
    id: 'hub-3d-shaders',
    title: '3D Art & Shader Workshops',
    genreLabel: '3D & Shaders',
    tagLabel: 'Workshop',
    summary: 'Master Blender hard-surface modeling, PBR materials, and custom neon shaders.',
    description:
      'Step-by-step courses for environment artists and technical artists crafting stylized sci-fi props and real-time lighting.',
    highlights: ['PBR material pipelines', 'HLSL / GLSL post-processing', 'Game-ready LOD & UV workflows'],
    platforms: ['Blender', 'Shaders'],
    image: '/images/hub/hub-dev-blender.jpg',
    tags: ['3D Art', 'Shaders', 'Course'],
  },
  {
    id: 'hub-indie-art',
    title: '2D Pixel & Indie Dev Track',
    genreLabel: 'Indie Dev',
    tagLabel: 'Course',
    summary: 'Frame-by-frame animation, tilemaps, and game-feel polish for solo creators.',
    description:
      'Learn sprite rigging, palette harmony, and juice techniques to ship memorable 2D action and platformer titles.',
    highlights: ['Keyframe & smear animation', 'Palette & lighting contrast', 'Indie launch checklists'],
    platforms: ['Aseprite', '2D Engines'],
    image: '/images/hub/hub-dev-aseprite.jpg',
    tags: ['Indie Dev', 'Pixel Art', 'Courses'],
  },
  {
    id: 'hub-event-tickets',
    title: 'Arena & LAN Event Tickets',
    genreLabel: 'Event Passes',
    tagLabel: 'Tickets',
    summary: 'Reserve floor seats, BYOC LAN passes, and developer expo badges.',
    description:
      'Browse upcoming community LAN nights, championship arena passes, and indie showcase expo tickets in one place.',
    highlights: ['Main-stage arena seating', 'BYOC weekend LAN tables', 'Dev summit & playtest access'],
    platforms: ['Arena Pass', 'LAN Badge'],
    image: '/images/hub/hub-tickets.jpg',
    tags: ['Tickets', 'Events', 'LAN'],
  },
];

export const ESPORTS_STACK_CARDS = [
  {
    id: 'esports-stage',
    badge: '01 // MAIN STAGE',
    topic: 'E-sports and competitive gaming',
    title: 'Championship Arenas & Live Stage Pressure',
    description:
      'Step beneath the stage lights of E-sports and competitive gaming, where every round tests composure, communication, and mechanical precision in front of roaring crowds.',
    image: '/images/community/esports-finals.jpg',
  },
  {
    id: 'esports-playoffs',
    badge: '02 // MAJOR BRACKETS',
    topic: 'E-sports and competitive gaming',
    title: 'High-Stakes Playoffs & Bracket Runs',
    description:
      'Follow intense E-sports and competitive gaming elimination brackets where underdog rosters clash with veteran champions for trophy supremacy.',
    image: '/images/community/major-playoffs.png',
  },
  {
    id: 'esports-tactical',
    badge: '03 // SQUAD SYNERGY',
    topic: 'E-sports and competitive gaming',
    title: 'Precision Aim, Economy & Tactical Calls',
    description:
      'At the heart of E-sports and competitive gaming lies disciplined strategy—utility timing, mid-round pivots, and split-second team execution.',
    image: '/images/wall/counter-strike-2.jpg',
  },
  {
    id: 'esports-pro-hub',
    badge: '04 // COMPETITIVE ARENA',
    topic: 'E-sports and competitive gaming',
    title: 'Low-Latency LAN Setups & Pro Training',
    description:
      'Built for peak E-sports and competitive gaming performance with tournament-grade hardware, zero-compromise refresh rates, and dedicated scrim arenas.',
    image: '/images/community/community-arena.jpg',
  },
];

export const CULTURE_HIGHLIGHTS = [
  {
    id: 'community-championships',
    category: 'Live Esports & Arenas',
    tag: 'TOURNAMENT',
    title: 'Global Arena Finals & Community Watch Parties',
    summary:
      'Packed stadium stages, regional qualifier watch parties, and grassroots brackets uniting competitive players and fans.',
    detail:
      'From local collegiate brackets to international LAN finals, live arena events bring tens of thousands of players together for shared stage moments, cosplay showcases, and community meetups.',
    image: '/images/community/esports-finals.jpg',
    ctaLabel: 'Explore Event',
    masonryHeight: 430,
  },
  {
    id: 'community-majors',
    category: 'Competitive Community',
    tag: 'MAJOR PLAYOFFS',
    title: 'Open Qualifiers & Regional Team Showcases',
    summary:
      'Highlighting community-backed rosters climbing from open online ladders onto international playoff stages.',
    detail:
      'Community-run leagues and open qualifier circuits give emerging squads a clear path to test their teamwork on LAN stages with live crowd energy.',
    image: '/images/community/major-playoffs.png',
    ctaLabel: 'View Program',
    masonryHeight: 330,
  },
  {
    id: 'community-creators',
    category: 'Creator Programs',
    tag: 'CREATORS',
    title: 'Streamer Squads, Modders & Community Hosts',
    summary:
      'Supporting independent event organizers, custom lobby hosts, and community creators building shared spaces.',
    detail:
      'Creator programs empower community hosts with custom server tools, co-streaming kits, and seasonal spotlight events that keep player groups active year-round.',
    image: '/images/community/apex-community.jpg',
    ctaLabel: 'Explore Program',
    masonryHeight: 340,
  },
  {
    id: 'community-lan',
    category: 'Community Gatherings',
    tag: 'LAN & MEETUPS',
    title: 'NEXUS Community LAN Nights & Exhibition Stages',
    summary:
      'Weekend BYOC gatherings, indie playtest booths, and friendly exhibition matches built for in-person connection.',
    detail:
      'Designed around welcoming local gaming hubs: bring-your-own-rig tables, developer Q&A lounges, and casual community tournaments for every skill level.',
    image: '/images/community/community-arena.jpg',
    ctaLabel: 'Explore Meetup',
    masonryHeight: 420,
  },
];
