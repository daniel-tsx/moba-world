// Core type definitions for the interactive 3D fantasy world map.
// The whole scene is data-driven: regions, landmarks and camera framing
// are all described here and consumed by the R3F components.

export type Vec3 = [number, number, number];
export type Vec2 = [number, number];

/** High-level emotional flavour of a region, used for small UI accents. */
export type RegionMood =
  | "militant"
  | "noble"
  | "serene"
  | "frozen"
  | "mercantile"
  | "haunted"
  | "arcane";

/**
 * Every visual landmark/detail is one of these procedural primitives.
 * The same library powers both hand-placed landmarks and scattered details.
 */
export type LandmarkType =
  | "fortress"
  | "volcano"
  | "tower"
  | "banner"
  | "dome"
  | "obelisk"
  | "crystal"
  | "glowtree"
  | "tree"
  | "mountain"
  | "ruin"
  | "observatory"
  | "deadtree"
  | "lantern"
  | "rock"
  | "dune"
  | "mushroom";

/** A single hand-placed landmark, positioned relative to its region centre. */
export interface LandmarkConfig {
  type: LandmarkType;
  /** Offset from the region centre on the ground plane (x, z). */
  position: Vec2;
  scale?: number;
  /** Y-axis rotation in radians. */
  rotation?: number;
}

/** Instanced scatter of many small repeated details within a region. */
export interface ScatterConfig {
  type: LandmarkType;
  count: number;
  /** [min, max] uniform scale applied per instance. */
  scaleRange?: Vec2;
  /** Fraction of the region radius the scatter is allowed to fill (0-1). */
  spread?: number;
  /** Keep scatter outside this fraction of the radius (avoids the centre). */
  innerHole?: number;
}

/** Colour identity for a region. Drives terrain, glow and emissive details. */
export interface RegionPalette {
  /** Top surface of the terrain tile. */
  terrain: string;
  /** Cliff / extruded side of the terrain tile. */
  terrainDeep: string;
  /** Boundary glow + hover highlight colour. */
  accent: string;
  /** Secondary structure colour (roofs, walls, banners). */
  secondary: string;
  /** Colour of glowing/emissive details (crystals, lava, lanterns). */
  emissive: string;
}

export interface RegionConfig {
  id: string;
  name: string;
  /** Faction / civilisation flavour, e.g. "Volcanic War-Empire". */
  faction: string;
  /** Short region type label shown in the info panel. */
  theme: string;
  mood: RegionMood;
  /** Original lore blurb (2-3 sentences). */
  description: string;
  /** 3-4 quick facts shown as a list in the info panel. */
  facts: string[];
  /** Region centre on the world plane. */
  position: Vec3;
  /** Seed for deterministic footprint + scatter generation. */
  shapeSeed: number;
  /** Approximate footprint radius in world units. */
  radius: number;
  palette: RegionPalette;
  landmarks: LandmarkConfig[];
  scatter: ScatterConfig[];
  /** Camera eye position when this region is selected. */
  cameraPosition: Vec3;
  /** Camera look-at target when this region is selected. */
  cameraTarget: Vec3;
}

export interface WorldConfig {
  name: string;
  tagline: string;
  /** Camera eye position for the full world view. */
  defaultCameraPosition: Vec3;
  /** Camera look-at target for the full world view. */
  defaultCameraTarget: Vec3;
  /** Camera eye position the opening sweep starts from before easing to default. */
  introCameraPosition: Vec3;
  regions: RegionConfig[];
}
