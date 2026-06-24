"use client";

import { useFrame } from "@react-three/fiber";
import { useLayoutEffect, useMemo, useRef } from "react";
import * as THREE from "three";
import type { LandmarkType, RegionConfig, RegionPalette } from "@/types/world-map";
import { generateScatter, type ScatterInstance } from "./terrain-utils";

/* -------------------------------------------------------------------------- */
/*  Hero landmarks — hand-placed, stylized low-poly structures per region.     */
/* -------------------------------------------------------------------------- */

const TRUNK = "#6b4a2f";
const FOLIAGE = "#4f8f3a";
const SNOW = "#eef6fb";

interface LandmarkProps {
  palette: RegionPalette;
}

function TowerLandmark({ palette }: LandmarkProps) {
  return (
    <group>
      <mesh castShadow position={[0, 1.1, 0]}>
        <cylinderGeometry args={[0.55, 0.72, 2.2, 10]} />
        <meshStandardMaterial color={palette.secondary} flatShading roughness={0.75} />
      </mesh>
      <mesh castShadow position={[0, 2.55, 0]}>
        <coneGeometry args={[0.85, 1.1, 10]} />
        <meshStandardMaterial color={palette.accent} flatShading roughness={0.6} />
      </mesh>
      <mesh position={[0, 1.55, 0.7]}>
        <boxGeometry args={[0.18, 0.34, 0.08]} />
        <meshStandardMaterial
          color={palette.emissive}
          emissive={palette.emissive}
          emissiveIntensity={1.1}
          toneMapped={false}
        />
      </mesh>
    </group>
  );
}

function DomeLandmark({ palette }: LandmarkProps) {
  return (
    <group>
      <mesh castShadow position={[0, 0.7, 0]}>
        <cylinderGeometry args={[1.0, 1.15, 1.4, 12]} />
        <meshStandardMaterial color={palette.secondary} flatShading roughness={0.8} />
      </mesh>
      <mesh castShadow position={[0, 1.4, 0]}>
        <sphereGeometry args={[1.05, 16, 12, 0, Math.PI * 2, 0, Math.PI / 2]} />
        <meshStandardMaterial color={palette.accent} flatShading roughness={0.6} metalness={0.15} />
      </mesh>
      <mesh position={[0, 2.55, 0]}>
        <coneGeometry args={[0.12, 0.5, 8]} />
        <meshStandardMaterial
          color={palette.emissive}
          emissive={palette.emissive}
          emissiveIntensity={1.1}
          toneMapped={false}
        />
      </mesh>
    </group>
  );
}

function FortressLandmark({ palette }: LandmarkProps) {
  return (
    <group>
      <mesh castShadow position={[0, 0.9, 0]}>
        <boxGeometry args={[2.0, 1.8, 2.0]} />
        <meshStandardMaterial color={palette.secondary} flatShading roughness={0.9} />
      </mesh>
      <mesh castShadow position={[0, 2.05, 0]}>
        <boxGeometry args={[1.0, 1.4, 1.0]} />
        <meshStandardMaterial color={palette.secondary} flatShading roughness={0.9} />
      </mesh>
      {[-0.8, -0.3, 0.3, 0.8].map((x, i) => (
        <mesh key={i} castShadow position={[x, 1.95, 0.95]}>
          <boxGeometry args={[0.3, 0.4, 0.2]} />
          <meshStandardMaterial color={palette.secondary} flatShading />
        </mesh>
      ))}
      <mesh position={[0, 0.25, 1.02]}>
        <boxGeometry args={[1.6, 0.12, 0.06]} />
        <meshStandardMaterial
          color={palette.emissive}
          emissive={palette.emissive}
          emissiveIntensity={1.4}
          toneMapped={false}
        />
      </mesh>
    </group>
  );
}

function VolcanoLandmark({ palette }: LandmarkProps) {
  const lava = useRef<THREE.MeshStandardMaterial>(null);
  useFrame(({ clock }) => {
    if (lava.current) {
      lava.current.emissiveIntensity = 1.7 + Math.sin(clock.elapsedTime * 2) * 0.6;
    }
  });
  return (
    <group>
      <mesh castShadow position={[0, 1.3, 0]}>
        <coneGeometry args={[1.9, 2.9, 9]} />
        <meshStandardMaterial color={palette.terrainDeep} flatShading roughness={0.95} />
      </mesh>
      <mesh position={[0, 2.55, 0]}>
        <cylinderGeometry args={[0.7, 0.95, 0.4, 9]} />
        <meshStandardMaterial color="#1c1212" flatShading />
      </mesh>
      <mesh position={[0, 2.66, 0]}>
        <cylinderGeometry args={[0.6, 0.6, 0.18, 9]} />
        <meshStandardMaterial
          ref={lava}
          color={palette.emissive}
          emissive={palette.emissive}
          emissiveIntensity={1.8}
          toneMapped={false}
        />
      </mesh>
      {[0, 1, 2].map((i) => {
        const a = (i / 3) * Math.PI * 2;
        return (
          <mesh key={i} position={[Math.cos(a) * 0.95, 1.1, Math.sin(a) * 0.95]} rotation={[0, -a, 0]}>
            <boxGeometry args={[0.09, 1.9, 0.04]} />
            <meshStandardMaterial
              color={palette.emissive}
              emissive={palette.emissive}
              emissiveIntensity={1.2}
              toneMapped={false}
            />
          </mesh>
        );
      })}
    </group>
  );
}

function ObeliskLandmark({ palette }: LandmarkProps) {
  return (
    <group>
      <mesh castShadow position={[0, 1.2, 0]}>
        <cylinderGeometry args={[0.18, 0.38, 2.4, 4]} />
        <meshStandardMaterial color={palette.secondary} flatShading roughness={0.7} />
      </mesh>
      <mesh position={[0, 2.55, 0]}>
        <octahedronGeometry args={[0.28, 0]} />
        <meshStandardMaterial
          color={palette.emissive}
          emissive={palette.emissive}
          emissiveIntensity={1.5}
          toneMapped={false}
        />
      </mesh>
    </group>
  );
}

function CrystalLandmark({ palette }: LandmarkProps) {
  const mat = useRef<THREE.MeshStandardMaterial>(null);
  useFrame(({ clock }) => {
    if (mat.current) {
      mat.current.emissiveIntensity = 1.4 + Math.sin(clock.elapsedTime * 1.5) * 0.5;
    }
  });
  return (
    <group>
      <mesh castShadow position={[0, 1.0, 0]}>
        <octahedronGeometry args={[0.7, 0]} />
        <meshStandardMaterial
          ref={mat}
          color={palette.emissive}
          emissive={palette.emissive}
          emissiveIntensity={1.6}
          flatShading
          roughness={0.25}
          toneMapped={false}
        />
      </mesh>
      <mesh castShadow position={[0.55, 0.5, 0.2]} rotation={[0, 0.6, 0.2]}>
        <octahedronGeometry args={[0.4, 0]} />
        <meshStandardMaterial
          color={palette.emissive}
          emissive={palette.emissive}
          emissiveIntensity={1.2}
          toneMapped={false}
        />
      </mesh>
      <mesh castShadow position={[-0.5, 0.4, -0.1]} rotation={[0.1, -0.4, -0.2]}>
        <octahedronGeometry args={[0.32, 0]} />
        <meshStandardMaterial
          color={palette.emissive}
          emissive={palette.emissive}
          emissiveIntensity={1.2}
          toneMapped={false}
        />
      </mesh>
    </group>
  );
}

function GlowtreeLandmark({ palette }: LandmarkProps) {
  const canopy = useRef<THREE.Group>(null);
  useFrame(({ clock }) => {
    if (canopy.current) canopy.current.rotation.z = Math.sin(clock.elapsedTime * 0.8) * 0.04;
  });
  return (
    <group>
      <mesh castShadow position={[0, 0.9, 0]}>
        <cylinderGeometry args={[0.12, 0.22, 1.8, 6]} />
        <meshStandardMaterial color="#244b40" flatShading />
      </mesh>
      <group ref={canopy} position={[0, 1.8, 0]}>
        <mesh position={[0, 0.6, 0]}>
          <sphereGeometry args={[0.95, 16, 16]} />
          <meshStandardMaterial
            color={palette.emissive}
            emissive={palette.emissive}
            emissiveIntensity={1.3}
            toneMapped={false}
          />
        </mesh>
        <mesh position={[0.6, 0.1, 0.3]}>
          <sphereGeometry args={[0.5, 12, 12]} />
          <meshStandardMaterial
            color={palette.emissive}
            emissive={palette.emissive}
            emissiveIntensity={1.1}
            toneMapped={false}
          />
        </mesh>
      </group>
    </group>
  );
}

function TreeLandmark() {
  return (
    <group>
      <mesh castShadow position={[0, 0.6, 0]}>
        <cylinderGeometry args={[0.18, 0.26, 1.2, 6]} />
        <meshStandardMaterial color={TRUNK} flatShading />
      </mesh>
      <mesh castShadow position={[0, 1.5, 0]}>
        <coneGeometry args={[0.9, 1.4, 8]} />
        <meshStandardMaterial color={FOLIAGE} flatShading />
      </mesh>
      <mesh castShadow position={[0, 2.3, 0]}>
        <coneGeometry args={[0.6, 1.0, 8]} />
        <meshStandardMaterial color="#5fa047" flatShading />
      </mesh>
    </group>
  );
}

function MountainLandmark({ palette }: LandmarkProps) {
  return (
    <group>
      <mesh castShadow position={[0, 1.4, 0]}>
        <coneGeometry args={[1.8, 3.0, 7]} />
        <meshStandardMaterial color={palette.terrainDeep} flatShading roughness={0.95} />
      </mesh>
      <mesh castShadow position={[0, 2.7, 0]}>
        <coneGeometry args={[0.7, 0.9, 7]} />
        <meshStandardMaterial color={SNOW} flatShading roughness={0.6} />
      </mesh>
    </group>
  );
}

function RuinLandmark({ palette }: LandmarkProps) {
  const pillars: [number, number, number][] = [
    [-0.8, 1.4, 1.4],
    [0.8, 1.0, 1.0],
    [0, 0.7, -0.9],
  ];
  return (
    <group>
      {pillars.map(([x, h, z], i) => (
        <mesh key={i} castShadow position={[x, h / 2, z]}>
          <cylinderGeometry args={[0.22, 0.26, h, 8]} />
          <meshStandardMaterial color={palette.secondary} flatShading roughness={0.9} />
        </mesh>
      ))}
      <mesh castShadow position={[0, 1.45, 0.7]} rotation={[0, 0, 0.1]}>
        <boxGeometry args={[1.8, 0.25, 0.4]} />
        <meshStandardMaterial color={palette.secondary} flatShading />
      </mesh>
      <mesh position={[0, 0.35, -0.6]}>
        <octahedronGeometry args={[0.25, 0]} />
        <meshStandardMaterial
          color={palette.emissive}
          emissive={palette.emissive}
          emissiveIntensity={1.1}
          toneMapped={false}
        />
      </mesh>
    </group>
  );
}

function ObservatoryLandmark({ palette }: LandmarkProps) {
  const lens = useRef<THREE.MeshStandardMaterial>(null);
  useFrame(({ clock }) => {
    if (lens.current) lens.current.emissiveIntensity = 1.3 + Math.sin(clock.elapsedTime * 1.8) * 0.5;
  });
  return (
    <group>
      <mesh castShadow position={[0, 1.0, 0]}>
        <cylinderGeometry args={[0.9, 1.1, 2.0, 12]} />
        <meshStandardMaterial color={palette.secondary} flatShading roughness={0.7} />
      </mesh>
      <mesh castShadow position={[0, 2.2, 0]}>
        <sphereGeometry args={[1.0, 16, 12, 0, Math.PI * 2, 0, Math.PI / 2]} />
        <meshStandardMaterial color={palette.accent} flatShading roughness={0.5} metalness={0.2} />
      </mesh>
      <mesh position={[0, 2.35, 0.8]} rotation={[0.6, 0, 0]}>
        <cylinderGeometry args={[0.18, 0.18, 0.7, 10]} />
        <meshStandardMaterial
          ref={lens}
          color={palette.emissive}
          emissive={palette.emissive}
          emissiveIntensity={1.5}
          toneMapped={false}
        />
      </mesh>
    </group>
  );
}

function DeadtreeLandmark() {
  const branches: [number, number, number][] = [
    [0.4, 1.8, 0.5],
    [-0.45, 1.5, -0.3],
  ];
  return (
    <group>
      <mesh castShadow position={[0, 1.1, 0]}>
        <cylinderGeometry args={[0.14, 0.26, 2.2, 6]} />
        <meshStandardMaterial color="#2a2230" flatShading />
      </mesh>
      {branches.map(([x, y, a], i) => (
        <mesh key={i} castShadow position={[x, y, 0]} rotation={[0, 0, a]}>
          <cylinderGeometry args={[0.05, 0.1, 1.0, 5]} />
          <meshStandardMaterial color="#2a2230" flatShading />
        </mesh>
      ))}
    </group>
  );
}

function BannerLandmark({ palette }: LandmarkProps) {
  const flag = useRef<THREE.Mesh>(null);
  useFrame(({ clock }) => {
    if (flag.current) flag.current.rotation.y = Math.sin(clock.elapsedTime * 2) * 0.15;
  });
  return (
    <group>
      <mesh castShadow position={[0, 1.0, 0]}>
        <cylinderGeometry args={[0.06, 0.06, 2.2, 6]} />
        <meshStandardMaterial color="#3a2f28" flatShading />
      </mesh>
      <mesh ref={flag} position={[0.45, 1.7, 0]}>
        <boxGeometry args={[0.8, 0.7, 0.04]} />
        <meshStandardMaterial
          color={palette.accent}
          flatShading
          side={THREE.DoubleSide}
          emissive={palette.accent}
          emissiveIntensity={0.25}
        />
      </mesh>
    </group>
  );
}

function LanternLandmark({ palette }: LandmarkProps) {
  const orb = useRef<THREE.Group>(null);
  const phase = useMemo(() => Math.random() * 6, []);
  useFrame(({ clock }) => {
    if (orb.current) orb.current.position.y = 1.4 + Math.sin(clock.elapsedTime * 1.2 + phase) * 0.18;
  });
  return (
    <group ref={orb} position={[0, 1.4, 0]}>
      <mesh>
        <sphereGeometry args={[0.28, 12, 12]} />
        <meshStandardMaterial
          color={palette.emissive}
          emissive={palette.emissive}
          emissiveIntensity={2.0}
          toneMapped={false}
        />
      </mesh>
      <mesh>
        <boxGeometry args={[0.36, 0.48, 0.36]} />
        <meshStandardMaterial
          color={palette.secondary}
          transparent
          opacity={0.22}
          emissive={palette.emissive}
          emissiveIntensity={0.5}
        />
      </mesh>
    </group>
  );
}

function SimpleRock({ palette }: LandmarkProps) {
  return (
    <mesh castShadow position={[0, 0.4, 0]}>
      <icosahedronGeometry args={[0.6, 0]} />
      <meshStandardMaterial color={palette.terrainDeep} flatShading roughness={0.95} />
    </mesh>
  );
}

const LANDMARK_COMPONENTS: Record<LandmarkType, (props: LandmarkProps) => React.ReactElement> = {
  tower: TowerLandmark,
  dome: DomeLandmark,
  fortress: FortressLandmark,
  volcano: VolcanoLandmark,
  obelisk: ObeliskLandmark,
  crystal: CrystalLandmark,
  glowtree: GlowtreeLandmark,
  tree: TreeLandmark,
  mountain: MountainLandmark,
  ruin: RuinLandmark,
  observatory: ObservatoryLandmark,
  deadtree: DeadtreeLandmark,
  banner: BannerLandmark,
  lantern: LanternLandmark,
  rock: SimpleRock,
  dune: SimpleRock,
  mushroom: SimpleRock,
};

export function Landmark({
  type,
  palette,
  scale = 1,
  rotation = 0,
}: {
  type: LandmarkType;
  palette: RegionPalette;
  scale?: number;
  rotation?: number;
}) {
  const Component = LANDMARK_COMPONENTS[type] ?? SimpleRock;
  return (
    <group scale={scale} rotation-y={rotation}>
      <Component palette={palette} />
    </group>
  );
}

/* -------------------------------------------------------------------------- */
/*  Instanced scatter — many cheap repeated details (trees, rocks, crystals…). */
/* -------------------------------------------------------------------------- */

// Shared, centred base geometries reused across every region's scatter.
const G = {
  rock: new THREE.IcosahedronGeometry(0.5, 0),
  crystal: new THREE.OctahedronGeometry(0.5, 0),
  sphere: new THREE.SphereGeometry(0.5, 12, 12),
  cone: new THREE.ConeGeometry(0.5, 1, 7),
  cyl: new THREE.CylinderGeometry(0.5, 0.5, 1, 8),
  trunk: new THREE.CylinderGeometry(0.15, 0.2, 1, 6),
};

interface ScatterPart {
  geometry: THREE.BufferGeometry;
  material: THREE.Material;
  /** Local transform applied within each placed instance. */
  matrix: THREE.Matrix4;
}

const Y_AXIS = new THREE.Vector3(0, 1, 0);

function localMatrix(
  pos: [number, number, number],
  scl: [number, number, number],
  rotY = 0
): THREE.Matrix4 {
  const q = new THREE.Quaternion().setFromAxisAngle(Y_AXIS, rotY);
  return new THREE.Matrix4().compose(
    new THREE.Vector3(...pos),
    q,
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
    roughness: opts.rough ?? 0.85,
    metalness: opts.metal ?? 0.05,
    emissive: opts.emissive ?? "#000000",
    emissiveIntensity: opts.ei ?? 0,
    toneMapped: opts.ei ? false : true,
  });
}

function getScatterParts(type: LandmarkType, palette: RegionPalette): ScatterPart[] {
  switch (type) {
    case "tree":
      return [
        { geometry: G.trunk, material: mat(TRUNK), matrix: localMatrix([0, 0.35, 0], [0.18, 0.7, 0.18]) },
        { geometry: G.cone, material: mat(FOLIAGE), matrix: localMatrix([0, 1.05, 0], [0.95, 1.3, 0.95]) },
      ];
    case "glowtree":
      return [
        { geometry: G.trunk, material: mat("#244b40"), matrix: localMatrix([0, 0.4, 0], [0.16, 0.8, 0.16]) },
        {
          geometry: G.sphere,
          material: mat(palette.emissive, { emissive: palette.emissive, ei: 1.3 }),
          matrix: localMatrix([0, 1.4, 0], [0.9, 1.0, 0.9]),
        },
      ];
    case "crystal":
      return [
        {
          geometry: G.crystal,
          material: mat(palette.emissive, { emissive: palette.emissive, ei: 1.5, rough: 0.25 }),
          matrix: localMatrix([0, 0.55, 0], [0.5, 1.1, 0.5]),
        },
        {
          geometry: G.crystal,
          material: mat(palette.emissive, { emissive: palette.emissive, ei: 1.1 }),
          matrix: localMatrix([0.22, 0.3, 0.1], [0.3, 0.6, 0.3], 0.5),
        },
      ];
    case "lantern":
      return [
        {
          geometry: G.sphere,
          material: mat(palette.emissive, { emissive: palette.emissive, ei: 2.0 }),
          matrix: localMatrix([0, 1.0, 0], [0.34, 0.34, 0.34]),
        },
      ];
    case "mushroom":
      return [
        { geometry: G.cyl, material: mat("#d8cdb0"), matrix: localMatrix([0, 0.18, 0], [0.16, 0.36, 0.16]) },
        {
          geometry: G.sphere,
          material: mat(palette.accent, { emissive: palette.accent, ei: 0.5 }),
          matrix: localMatrix([0, 0.42, 0], [0.45, 0.32, 0.45]),
        },
      ];
    case "mountain":
      return [
        {
          geometry: G.cone,
          material: mat(palette.terrainDeep, { rough: 0.95 }),
          matrix: localMatrix([0, 0.6, 0], [1.0, 1.2, 1.0]),
        },
        { geometry: G.cone, material: mat(SNOW, { rough: 0.6 }), matrix: localMatrix([0, 1.15, 0], [0.5, 0.45, 0.5]) },
      ];
    case "dune":
      return [
        {
          geometry: G.sphere,
          material: mat(palette.terrain, { rough: 1.0 }),
          matrix: localMatrix([0, 0.05, 0], [1.5, 0.5, 1.1]),
        },
      ];
    case "deadtree":
      return [
        { geometry: G.cyl, material: mat("#2a2230"), matrix: localMatrix([0, 0.7, 0], [0.14, 1.4, 0.14]) },
      ];
    case "rock":
    default:
      return [
        {
          geometry: G.rock,
          material: mat(palette.terrainDeep, { rough: 0.95 }),
          matrix: localMatrix([0, 0.22, 0], [0.6, 0.5, 0.6]),
        },
      ];
  }
}

function PartInstances({ part, instances }: { part: ScatterPart; instances: ScatterInstance[] }) {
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
  return (
    <instancedMesh
      ref={ref}
      args={[part.geometry, part.material, instances.length]}
      castShadow
    />
  );
}

function ScatterGroup({
  type,
  palette,
  instances,
}: {
  type: LandmarkType;
  palette: RegionPalette;
  instances: ScatterInstance[];
}) {
  const parts = useMemo(() => getScatterParts(type, palette), [type, palette]);
  return (
    <>
      {parts.map((part, i) => (
        <PartInstances key={i} part={part} instances={instances} />
      ))}
    </>
  );
}

export function RegionScatter({ region }: { region: RegionConfig }) {
  const groups = useMemo(
    () =>
      region.scatter.map((cfg, i) => ({
        type: cfg.type,
        instances: generateScatter(region.shapeSeed + i * 131 + cfg.type.length, cfg, region.radius),
      })),
    [region]
  );
  return (
    <>
      {groups.map((g, i) => (
        <ScatterGroup key={i} type={g.type} palette={region.palette} instances={g.instances} />
      ))}
    </>
  );
}
