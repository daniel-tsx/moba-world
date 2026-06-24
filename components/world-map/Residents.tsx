"use client";

import { useLayoutEffect, useMemo, useRef } from "react";
import * as THREE from "three";
import type { RegionConfig, RegionMood, RegionPalette } from "@/types/world-map";
import { createRng, TILE_HEIGHT } from "./terrain-utils";

/**
 * Realm residents — tiny low-poly figures that populate each realm wearing its
 * signature uniform: a robe in the realm's secondary colour, a glowing emblem in
 * its emissive colour, and mood-based headgear in its accent colour. Rendered as
 * instanced meshes (one per body part) so a whole population is a few draw calls.
 */

const Y_AXIS = new THREE.Vector3(0, 1, 0);
const SKIN = "#e8c7a3";

// Shared, centred base geometries reused by every realm's residents.
const robeGeo = new THREE.CylinderGeometry(0.11, 0.26, 0.5, 7);
const headGeo = new THREE.SphereGeometry(0.13, 10, 10);
const emblemGeo = new THREE.SphereGeometry(0.05, 8, 8);

function localMatrix(
  pos: [number, number, number],
  scl: [number, number, number] = [1, 1, 1]
): THREE.Matrix4 {
  return new THREE.Matrix4().compose(
    new THREE.Vector3(...pos),
    new THREE.Quaternion(),
    new THREE.Vector3(...scl)
  );
}

function mat(
  color: string,
  opts: { emissive?: string; ei?: number; rough?: number; metal?: number } = {}
): THREE.MeshStandardMaterial {
  return new THREE.MeshStandardMaterial({
    color,
    flatShading: true,
    roughness: opts.rough ?? 0.8,
    metalness: opts.metal ?? 0.05,
    emissive: opts.emissive ?? "#000000",
    emissiveIntensity: opts.ei ?? 0,
    toneMapped: opts.ei ? false : true,
  });
}

interface ResidentPart {
  geometry: THREE.BufferGeometry;
  material: THREE.Material;
  matrix: THREE.Matrix4;
}

interface ResidentInstance {
  position: THREE.Vector3;
  rotationY: number;
  scale: number;
}

/** Mood-specific headgear in the realm's accent colour. */
function headgearPart(mood: RegionMood, palette: RegionPalette): ResidentPart {
  switch (mood) {
    case "militant": // helmet dome
      return {
        geometry: new THREE.SphereGeometry(0.15, 10, 8, 0, Math.PI * 2, 0, Math.PI / 2),
        material: mat(palette.accent, { metal: 0.4, rough: 0.5 }),
        matrix: localMatrix([0, 0.66, 0]),
      };
    case "noble": // crown / circlet
      return {
        geometry: new THREE.CylinderGeometry(0.15, 0.15, 0.14, 8),
        material: mat(palette.accent, { metal: 0.3, rough: 0.5 }),
        matrix: localMatrix([0, 0.74, 0]),
      };
    case "arcane": // tall pointed hat
      return {
        geometry: new THREE.ConeGeometry(0.16, 0.42, 7),
        material: mat(palette.accent, { rough: 0.7 }),
        matrix: localMatrix([0, 0.86, 0]),
      };
    case "mercantile": // round turban
      return {
        geometry: new THREE.SphereGeometry(0.17, 10, 10),
        material: mat(palette.accent, { rough: 0.7 }),
        matrix: localMatrix([0, 0.68, 0], [1, 0.8, 1]),
      };
    case "frozen": // hood
      return {
        geometry: new THREE.ConeGeometry(0.18, 0.3, 7),
        material: mat(palette.accent, { rough: 0.75 }),
        matrix: localMatrix([0, 0.72, 0]),
      };
    case "serene": // floating spirit-orb above the head
      return {
        geometry: new THREE.SphereGeometry(0.1, 10, 10),
        material: mat(palette.emissive, { emissive: palette.emissive, ei: 1.8 }),
        matrix: localMatrix([0, 0.95, 0]),
      };
    case "haunted": // deep hood
    default:
      return {
        geometry: new THREE.ConeGeometry(0.18, 0.32, 7),
        material: mat(palette.accent, { rough: 0.85 }),
        matrix: localMatrix([0, 0.74, 0]),
      };
  }
}

function buildParts(mood: RegionMood, palette: RegionPalette): ResidentPart[] {
  return [
    { geometry: robeGeo, material: mat(palette.secondary, { rough: 0.85 }), matrix: localMatrix([0, 0.25, 0]) },
    { geometry: headGeo, material: mat(SKIN, { rough: 0.8 }), matrix: localMatrix([0, 0.6, 0]) },
    {
      geometry: emblemGeo,
      material: mat(palette.emissive, { emissive: palette.emissive, ei: 1.4 }),
      matrix: localMatrix([0, 0.36, 0.2]),
    },
    headgearPart(mood, palette),
  ];
}

function generateResidents(region: RegionConfig): ResidentInstance[] {
  const rng = createRng(region.shapeSeed * 31 + 7);
  const count = 6 + Math.floor(rng() * 4); // 6–9 residents
  const inner = 0.36 * region.radius;
  const outer = 0.82 * region.radius;
  const items: ResidentInstance[] = [];
  for (let i = 0; i < count; i++) {
    const a = rng() * Math.PI * 2;
    const r = Math.sqrt(rng() * (outer * outer - inner * inner) + inner * inner);
    items.push({
      position: new THREE.Vector3(Math.cos(a) * r, TILE_HEIGHT, Math.sin(a) * r),
      rotationY: rng() * Math.PI * 2,
      scale: 0.85 + rng() * 0.4,
    });
  }
  return items;
}

function ResidentPartInstances({
  part,
  instances,
}: {
  part: ResidentPart;
  instances: ResidentInstance[];
}) {
  const ref = useRef<THREE.InstancedMesh>(null);
  useLayoutEffect(() => {
    const mesh = ref.current;
    if (!mesh) return;
    const world = new THREE.Matrix4();
    const final = new THREE.Matrix4();
    const q = new THREE.Quaternion();
    const s = new THREE.Vector3();
    instances.forEach((it, i) => {
      q.setFromAxisAngle(Y_AXIS, it.rotationY);
      s.setScalar(it.scale);
      world.compose(it.position, q, s);
      final.multiplyMatrices(world, part.matrix);
      mesh.setMatrixAt(i, final);
    });
    mesh.instanceMatrix.needsUpdate = true;
    mesh.computeBoundingSphere();
  }, [instances, part]);

  if (instances.length === 0) return null;
  return <instancedMesh ref={ref} args={[part.geometry, part.material, instances.length]} castShadow />;
}

export function RegionResidents({ region }: { region: RegionConfig }) {
  const instances = useMemo(() => generateResidents(region), [region]);
  const parts = useMemo(() => buildParts(region.mood, region.palette), [region.mood, region.palette]);
  return (
    <>
      {parts.map((part, i) => (
        <ResidentPartInstances key={i} part={part} instances={instances} />
      ))}
    </>
  );
}
