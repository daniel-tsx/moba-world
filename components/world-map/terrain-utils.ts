import * as THREE from "three";
import type { ScatterConfig } from "@/types/world-map";

/** Height of a region's extruded terrain tile (top surface sits at this Y). */
export const TILE_HEIGHT = 1.2;

/** Deterministic PRNG (mulberry32) so footprints/scatter are stable per seed. */
export function createRng(seed: number): () => number {
  let a = seed >>> 0;
  return function () {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

const randRange = (rng: () => number, min: number, max: number) =>
  min + (max - min) * rng();

export interface RegionFootprint {
  /** 2D shape used to extrude the terrain tile. */
  shape: THREE.Shape;
  /** Smooth boundary points (world space, just above the tile top) for the glow outline. */
  outline: THREE.Vector3[];
}

/**
 * Build an organic, rounded irregular footprint for a region. Control points are
 * jittered around a circle then smoothed with a closed Catmull-Rom curve so each
 * region reads as a distinct landmass with clean silhouettes.
 */
export function createRegionFootprint(seed: number, radius: number): RegionFootprint {
  const rng = createRng(seed);
  const controlCount = 11;
  const controls: THREE.Vector3[] = [];
  for (let i = 0; i < controlCount; i++) {
    const angle = (i / controlCount) * Math.PI * 2;
    const jitter = randRange(rng, 0.78, 1.14);
    const r = radius * jitter;
    controls.push(new THREE.Vector3(Math.cos(angle) * r, Math.sin(angle) * r, 0));
  }

  const curve = new THREE.CatmullRomCurve3(controls, true, "catmullrom", 0.4);
  const smooth = curve.getPoints(80);

  const shape = new THREE.Shape(smooth.map((p) => new THREE.Vector2(p.x, p.y)));

  // Footprint is extruded then rotated flat, mapping shape (x, y) -> world (x, -y).
  const outline = smooth.map(
    (p) => new THREE.Vector3(p.x, TILE_HEIGHT + 0.08, -p.y)
  );

  return { shape, outline };
}

/**
 * Extrude a footprint into a chunky, beveled terrain tile lying on the XZ plane,
 * with its top surface at TILE_HEIGHT. Geometry is returned ready to use.
 */
export function createTerrainGeometry(shape: THREE.Shape): THREE.ExtrudeGeometry {
  const geometry = new THREE.ExtrudeGeometry(shape, {
    depth: TILE_HEIGHT,
    bevelEnabled: true,
    bevelThickness: 0.28,
    bevelSize: 0.32,
    bevelSegments: 2,
    steps: 1,
  });
  geometry.rotateX(-Math.PI / 2);
  geometry.computeVertexNormals();
  return geometry;
}

export interface ScatterInstance {
  position: THREE.Vector3;
  scale: number;
  rotationY: number;
}

/**
 * Produce deterministic instance transforms for one scatter group, distributed
 * in an annulus on the tile top (keeps detail off the centre where landmarks sit).
 */
export function generateScatter(
  seed: number,
  cfg: ScatterConfig,
  radius: number
): ScatterInstance[] {
  const rng = createRng(seed);
  const inner = (cfg.innerHole ?? 0) * radius;
  const outer = (cfg.spread ?? 0.9) * radius;
  const [minScale, maxScale] = cfg.scaleRange ?? [0.7, 1.1];

  const items: ScatterInstance[] = [];
  for (let i = 0; i < cfg.count; i++) {
    const angle = rng() * Math.PI * 2;
    const r = Math.sqrt(rng() * (outer * outer - inner * inner) + inner * inner);
    items.push({
      position: new THREE.Vector3(Math.cos(angle) * r, TILE_HEIGHT, Math.sin(angle) * r),
      scale: randRange(rng, minScale, maxScale),
      rotationY: rng() * Math.PI * 2,
    });
  }
  return items;
}

/** Frame-rate independent vector damping toward a target (mutates `current`). */
export function dampVector3(
  current: THREE.Vector3,
  target: THREE.Vector3,
  lambda: number,
  dt: number
): void {
  const f = 1 - Math.exp(-lambda * dt);
  current.lerp(target, f);
}
