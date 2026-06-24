"use client";

import { useFrame } from "@react-three/fiber";
import { useRef } from "react";
import * as THREE from "three";
import type { RegionConfig, RegionPalette } from "@/types/world-map";

/**
 * Bespoke signature centrepiece for each realm. One hero per region id, placed
 * at the realm centre. These are richer/animated composites that give every
 * realm a recognisable silhouette; the generic Landmark library handles the
 * supporting structures and scatter around them.
 */

interface HeroProps {
  palette: RegionPalette;
}

const ring = (n: number) => Array.from({ length: n }, (_, i) => i);

/* Lumengarde — the Sunlit Keep: tiered marble citadel with a floating halo. */
function LumengardeHero({ palette }: HeroProps) {
  const halo = useRef<THREE.Group>(null);
  const haloMat = useRef<THREE.MeshStandardMaterial>(null);
  useFrame((s) => {
    const t = s.clock.elapsedTime;
    if (halo.current) halo.current.rotation.y = t * 0.6;
    if (haloMat.current) haloMat.current.emissiveIntensity = 1.6 + Math.sin(t * 2) * 0.5;
  });
  return (
    <group>
      <mesh castShadow receiveShadow position={[0, 0.4, 0]}>
        <cylinderGeometry args={[2.0, 2.3, 0.8, 12]} />
        <meshStandardMaterial color={palette.secondary} flatShading roughness={0.7} />
      </mesh>
      <mesh castShadow position={[0, 1.0, 0]}>
        <cylinderGeometry args={[1.4, 1.7, 0.8, 12]} />
        <meshStandardMaterial color={palette.secondary} flatShading roughness={0.7} />
      </mesh>
      <mesh castShadow position={[0, 2.7, 0]}>
        <cylinderGeometry args={[0.55, 0.85, 3.0, 10]} />
        <meshStandardMaterial color={palette.secondary} flatShading roughness={0.6} />
      </mesh>
      <mesh castShadow position={[0, 4.6, 0]}>
        <coneGeometry args={[0.95, 1.8, 10]} />
        <meshStandardMaterial color={palette.accent} flatShading roughness={0.5} metalness={0.2} />
      </mesh>
      {ring(4).map((i) => {
        const a = (i / 4) * Math.PI * 2;
        return (
          <mesh key={i} position={[Math.cos(a) * 0.7, 2.7, Math.sin(a) * 0.7]} rotation={[0, -a, 0]}>
            <boxGeometry args={[0.16, 0.5, 0.06]} />
            <meshStandardMaterial color={palette.emissive} emissive={palette.emissive} emissiveIntensity={1.2} toneMapped={false} />
          </mesh>
        );
      })}
      {ring(4).map((i) => {
        const a = (i / 4) * Math.PI * 2 + Math.PI / 4;
        return (
          <group key={i} position={[Math.cos(a) * 1.7, 1.4, Math.sin(a) * 1.7]}>
            <mesh castShadow position={[0, 0.6, 0]}>
              <cylinderGeometry args={[0.3, 0.36, 1.4, 8]} />
              <meshStandardMaterial color={palette.secondary} flatShading roughness={0.7} />
            </mesh>
            <mesh castShadow position={[0, 1.6, 0]}>
              <coneGeometry args={[0.45, 0.7, 8]} />
              <meshStandardMaterial color={palette.accent} flatShading />
            </mesh>
          </group>
        );
      })}
      <group ref={halo} position={[0, 5.9, 0]}>
        <mesh rotation-x={Math.PI / 2}>
          <torusGeometry args={[0.9, 0.05, 8, 40]} />
          <meshStandardMaterial ref={haloMat} color={palette.emissive} emissive={palette.emissive} emissiveIntensity={1.6} toneMapped={false} />
        </mesh>
      </group>
    </group>
  );
}

/* Emberhold — the Caldera Fortress: basalt keep around a glowing crater. */
function EmberholdHero({ palette }: HeroProps) {
  const lava = useRef<THREE.MeshStandardMaterial>(null);
  const shards = useRef<THREE.Group>(null);
  useFrame((s) => {
    const t = s.clock.elapsedTime;
    if (lava.current) lava.current.emissiveIntensity = 2.0 + Math.sin(t * 2.4) * 0.8;
    if (shards.current) shards.current.rotation.y = t * 0.5;
  });
  return (
    <group>
      <mesh castShadow receiveShadow position={[0, 0.35, 0]}>
        <cylinderGeometry args={[2.4, 2.6, 0.7, 6]} />
        <meshStandardMaterial color={palette.terrainDeep} flatShading roughness={0.95} />
      </mesh>
      <mesh castShadow position={[0, 0.9, 0]}>
        <cylinderGeometry args={[1.9, 2.1, 0.6, 6]} />
        <meshStandardMaterial color={palette.secondary} flatShading roughness={0.95} />
      </mesh>
      <mesh castShadow position={[0, 2.3, 0]}>
        <coneGeometry args={[1.5, 2.6, 8]} />
        <meshStandardMaterial color={palette.terrainDeep} flatShading roughness={0.95} />
      </mesh>
      <mesh position={[0, 3.55, 0]}>
        <cylinderGeometry args={[0.55, 0.7, 0.3, 8]} />
        <meshStandardMaterial ref={lava} color={palette.emissive} emissive={palette.emissive} emissiveIntensity={2.2} toneMapped={false} />
      </mesh>
      {ring(5).map((i) => {
        const a = (i / 5) * Math.PI * 2;
        return (
          <mesh key={i} position={[Math.cos(a) * 1.4, 1.24, Math.sin(a) * 1.4]} rotation={[-Math.PI / 2, 0, -a]}>
            <planeGeometry args={[0.12, 1.6]} />
            <meshStandardMaterial color={palette.emissive} emissive={palette.emissive} emissiveIntensity={1.4} toneMapped={false} side={THREE.DoubleSide} />
          </mesh>
        );
      })}
      {ring(6).map((i) => {
        const a = (i / 6) * Math.PI * 2;
        return (
          <mesh key={i} castShadow position={[Math.cos(a) * 1.7, 1.6, Math.sin(a) * 1.7]}>
            <coneGeometry args={[0.22, 0.9, 5]} />
            <meshStandardMaterial color={palette.secondary} flatShading roughness={0.95} />
          </mesh>
        );
      })}
      <group ref={shards} position={[0, 3.4, 0]}>
        {ring(3).map((i) => {
          const a = (i / 3) * Math.PI * 2;
          return (
            <mesh key={i} position={[Math.cos(a) * 1.6, Math.sin(i) * 0.3, Math.sin(a) * 1.6]}>
              <octahedronGeometry args={[0.18, 0]} />
              <meshStandardMaterial color={palette.emissive} emissive={palette.emissive} emissiveIntensity={1.6} toneMapped={false} />
            </mesh>
          );
        })}
      </group>
    </group>
  );
}

/* Sylvaren — the Heart-Tree: luminous world-tree with bobbing lanterns. */
function SylvarenHero({ palette }: HeroProps) {
  const sway = useRef<THREE.Group>(null);
  const lanterns = useRef<THREE.Group>(null);
  useFrame((s) => {
    const t = s.clock.elapsedTime;
    if (sway.current) sway.current.rotation.z = Math.sin(t * 0.7) * 0.05;
    if (lanterns.current)
      lanterns.current.children.forEach((c, i) => {
        c.position.y = Math.sin(t * 1.1 + i) * 0.25 + (i % 3) * 0.45;
      });
  });
  return (
    <group>
      {ring(5).map((i) => {
        const a = (i / 5) * Math.PI * 2;
        return (
          <mesh key={i} position={[Math.cos(a) * 0.8, 0.3, Math.sin(a) * 0.8]} rotation={[0, -a, 0.5]}>
            <coneGeometry args={[0.2, 1.2, 5]} />
            <meshStandardMaterial color="#1f5246" emissive={palette.emissive} emissiveIntensity={0.3} flatShading />
          </mesh>
        );
      })}
      <mesh castShadow position={[0, 1.6, 0]}>
        <cylinderGeometry args={[0.45, 0.8, 3.2, 7]} />
        <meshStandardMaterial color="#1f5246" flatShading roughness={0.8} />
      </mesh>
      <group ref={sway} position={[0, 3.4, 0]}>
        <mesh position={[0, 1.0, 0]}>
          <sphereGeometry args={[1.5, 16, 16]} />
          <meshStandardMaterial color={palette.emissive} emissive={palette.emissive} emissiveIntensity={1.4} toneMapped={false} />
        </mesh>
        <mesh position={[1.1, 0.2, 0.4]}>
          <sphereGeometry args={[0.8, 14, 14]} />
          <meshStandardMaterial color={palette.emissive} emissive={palette.emissive} emissiveIntensity={1.2} toneMapped={false} />
        </mesh>
        <mesh position={[-1.0, 0.4, -0.3]}>
          <sphereGeometry args={[0.9, 14, 14]} />
          <meshStandardMaterial color={palette.emissive} emissive={palette.emissive} emissiveIntensity={1.2} toneMapped={false} />
        </mesh>
        <mesh position={[0.1, 2.0, -0.2]}>
          <sphereGeometry args={[0.7, 14, 14]} />
          <meshStandardMaterial color={palette.emissive} emissive={palette.emissive} emissiveIntensity={1.3} toneMapped={false} />
        </mesh>
      </group>
      <group ref={lanterns} position={[0, 2.6, 0]}>
        {ring(6).map((i) => {
          const a = (i / 6) * Math.PI * 2;
          const r = 2.3;
          return (
            <mesh key={i} position={[Math.cos(a) * r, 0, Math.sin(a) * r]}>
              <sphereGeometry args={[0.2, 10, 10]} />
              <meshStandardMaterial color={palette.secondary} emissive={palette.emissive} emissiveIntensity={2.0} toneMapped={false} />
            </mesh>
          );
        })}
      </group>
    </group>
  );
}

/* Frostmere — the Frozen Monolith: ice peak, broken stones, hovering crystal. */
function FrostmereHero({ palette }: HeroProps) {
  const crystal = useRef<THREE.Group>(null);
  const cm = useRef<THREE.MeshStandardMaterial>(null);
  useFrame((s) => {
    const t = s.clock.elapsedTime;
    if (crystal.current) {
      crystal.current.rotation.y = t * 0.4;
      crystal.current.position.y = 4.6 + Math.sin(t * 1.2) * 0.2;
    }
    if (cm.current) cm.current.emissiveIntensity = 1.6 + Math.sin(t * 1.8) * 0.6;
  });
  return (
    <group>
      <mesh castShadow receiveShadow position={[0, 1.8, 0]}>
        <coneGeometry args={[2.0, 3.6, 6]} />
        <meshStandardMaterial color={palette.terrainDeep} flatShading roughness={0.6} />
      </mesh>
      <mesh position={[0, 3.4, 0]}>
        <coneGeometry args={[0.7, 1.0, 6]} />
        <meshStandardMaterial color="#eef6fb" flatShading roughness={0.5} />
      </mesh>
      {ring(6).map((i) => {
        const a = (i / 6) * Math.PI * 2;
        const h = 0.8 + (i % 3) * 0.5;
        return (
          <mesh key={i} castShadow position={[Math.cos(a) * 2.2, h / 2, Math.sin(a) * 2.2]} rotation={[0, -a, i % 2 ? 0.12 : -0.1]}>
            <boxGeometry args={[0.5, h, 0.4]} />
            <meshStandardMaterial color={palette.secondary} flatShading roughness={0.8} />
          </mesh>
        );
      })}
      <mesh castShadow position={[2.2, 1.4, 0]} rotation={[0, 0, 0.2]}>
        <boxGeometry args={[0.4, 0.3, 1.4]} />
        <meshStandardMaterial color={palette.secondary} flatShading />
      </mesh>
      <group ref={crystal} position={[0, 4.6, 0]}>
        <mesh castShadow>
          <octahedronGeometry args={[0.8, 0]} />
          <meshStandardMaterial ref={cm} color={palette.emissive} emissive={palette.emissive} emissiveIntensity={1.8} flatShading roughness={0.15} toneMapped={false} />
        </mesh>
      </group>
    </group>
  );
}

/* Zafrah — the Grand Souk: onion-domed palace with corner minarets. */
function ZafrahHero({ palette }: HeroProps) {
  const finial = useRef<THREE.MeshStandardMaterial>(null);
  useFrame((s) => {
    if (finial.current) finial.current.emissiveIntensity = 1.2 + Math.sin(s.clock.elapsedTime * 2) * 0.4;
  });
  return (
    <group>
      <mesh castShadow receiveShadow position={[0, 0.35, 0]}>
        <cylinderGeometry args={[2.4, 2.6, 0.7, 16]} />
        <meshStandardMaterial color={palette.secondary} flatShading roughness={0.85} />
      </mesh>
      <mesh castShadow position={[0, 1.4, 0]}>
        <cylinderGeometry args={[1.2, 1.3, 1.4, 16]} />
        <meshStandardMaterial color={palette.secondary} flatShading roughness={0.8} />
      </mesh>
      <mesh castShadow position={[0, 2.7, 0]}>
        <sphereGeometry args={[1.25, 18, 16, 0, Math.PI * 2, 0, Math.PI * 0.62]} />
        <meshStandardMaterial color={palette.accent} flatShading roughness={0.5} metalness={0.25} />
      </mesh>
      <mesh position={[0, 3.95, 0]}>
        <coneGeometry args={[0.18, 0.7, 8]} />
        <meshStandardMaterial ref={finial} color={palette.emissive} emissive={palette.emissive} emissiveIntensity={1.3} toneMapped={false} />
      </mesh>
      {ring(4).map((i) => {
        const a = (i / 4) * Math.PI * 2 + Math.PI / 4;
        return (
          <group key={i} position={[Math.cos(a) * 2.0, 0, Math.sin(a) * 2.0]}>
            <mesh castShadow position={[0, 1.5, 0]}>
              <cylinderGeometry args={[0.22, 0.3, 3.0, 8]} />
              <meshStandardMaterial color={palette.secondary} flatShading roughness={0.8} />
            </mesh>
            <mesh castShadow position={[0, 3.15, 0]}>
              <coneGeometry args={[0.32, 0.7, 8]} />
              <meshStandardMaterial color={palette.accent} flatShading />
            </mesh>
            <mesh position={[0, 3.7, 0]}>
              <sphereGeometry args={[0.1, 8, 8]} />
              <meshStandardMaterial color={palette.emissive} emissive={palette.emissive} emissiveIntensity={1.2} toneMapped={false} />
            </mesh>
          </group>
        );
      })}
      {[-1, 1].map((sgn, i) => (
        <group key={i} position={[sgn * 1.5, 0, 1.4]}>
          <mesh castShadow position={[0, 0.95, 0]}>
            <cylinderGeometry args={[0.5, 0.55, 0.7, 12]} />
            <meshStandardMaterial color={palette.secondary} flatShading />
          </mesh>
          <mesh castShadow position={[0, 1.5, 0]}>
            <sphereGeometry args={[0.55, 14, 12, 0, Math.PI * 2, 0, Math.PI / 2]} />
            <meshStandardMaterial color={palette.accent} flatShading metalness={0.2} />
          </mesh>
        </group>
      ))}
    </group>
  );
}

/* Tidecrest — the Star Spire: rotating observatory with orbiting crystals. */
function TidecrestHero({ palette }: HeroProps) {
  const dome = useRef<THREE.Group>(null);
  const orbit = useRef<THREE.Group>(null);
  const lens = useRef<THREE.MeshStandardMaterial>(null);
  useFrame((s) => {
    const t = s.clock.elapsedTime;
    if (dome.current) dome.current.rotation.y = t * 0.3;
    if (orbit.current) orbit.current.rotation.y = -t * 0.5;
    if (lens.current) lens.current.emissiveIntensity = 1.4 + Math.sin(t * 2) * 0.5;
  });
  return (
    <group>
      <mesh castShadow receiveShadow position={[0, 2.0, 0]}>
        <cylinderGeometry args={[0.7, 1.1, 4.0, 12]} />
        <meshStandardMaterial color={palette.secondary} flatShading roughness={0.6} />
      </mesh>
      <mesh position={[0, 2.4, 0]} rotation-x={Math.PI / 2}>
        <torusGeometry args={[1.0, 0.04, 8, 40]} />
        <meshStandardMaterial color={palette.emissive} emissive={palette.emissive} emissiveIntensity={1.2} toneMapped={false} />
      </mesh>
      <group ref={dome} position={[0, 4.2, 0]}>
        <mesh castShadow>
          <sphereGeometry args={[1.05, 18, 14, 0, Math.PI * 2, 0, Math.PI / 2]} />
          <meshStandardMaterial color={palette.accent} flatShading roughness={0.5} metalness={0.25} />
        </mesh>
        <mesh position={[0, 0.5, 0.7]} rotation={[0.7, 0, 0]}>
          <cylinderGeometry args={[0.16, 0.2, 1.0, 10]} />
          <meshStandardMaterial color={palette.secondary} flatShading />
        </mesh>
        <mesh position={[0, 0.85, 1.0]} rotation={[0.7, 0, 0]}>
          <cylinderGeometry args={[0.17, 0.17, 0.15, 10]} />
          <meshStandardMaterial ref={lens} color={palette.emissive} emissive={palette.emissive} emissiveIntensity={1.5} toneMapped={false} />
        </mesh>
      </group>
      <group ref={orbit} position={[0, 3.0, 0]}>
        {ring(4).map((i) => {
          const a = (i / 4) * Math.PI * 2;
          return (
            <mesh key={i} position={[Math.cos(a) * 1.7, Math.sin(i) * 0.3, Math.sin(a) * 1.7]} rotation={[0.3, a, 0]}>
              <octahedronGeometry args={[0.28, 0]} />
              <meshStandardMaterial color={palette.emissive} emissive={palette.emissive} emissiveIntensity={1.5} toneMapped={false} />
            </mesh>
          );
        })}
      </group>
    </group>
  );
}

/* Gloamfen — the Drowned Spire: leaning broken tower wreathed in wisp-fire. */
function GloamfenHero({ palette }: HeroProps) {
  const wisps = useRef<THREE.Group>(null);
  const rune = useRef<THREE.MeshStandardMaterial>(null);
  useFrame((s) => {
    const t = s.clock.elapsedTime;
    if (wisps.current) {
      wisps.current.rotation.y = t * 0.15;
      wisps.current.children.forEach((c, i) => {
        c.position.y = 2.0 + (i % 3) * 0.6 + Math.sin(t * 1.3 + i) * 0.3;
      });
    }
    if (rune.current) rune.current.emissiveIntensity = 1.3 + Math.sin(t * 2.2) * 0.6;
  });
  return (
    <group rotation={[0, 0, 0.08]}>
      {ring(4).map((i) => {
        const a = (i / 4) * Math.PI * 2;
        const h = 0.6 + (i % 2) * 0.7;
        return (
          <mesh key={i} castShadow position={[Math.cos(a) * 1.6, h / 2, Math.sin(a) * 1.6]} rotation={[0, -a, i % 2 ? 0.15 : -0.12]}>
            <boxGeometry args={[0.45, h, 0.4]} />
            <meshStandardMaterial color={palette.secondary} flatShading roughness={0.95} />
          </mesh>
        );
      })}
      <mesh castShadow position={[0, 2.0, 0]} rotation={[0, 0, 0.06]}>
        <cylinderGeometry args={[0.55, 0.85, 4.0, 8]} />
        <meshStandardMaterial color={palette.secondary} flatShading roughness={0.95} />
      </mesh>
      {ring(3).map((i) => {
        const a = (i / 3) * Math.PI * 2;
        return (
          <mesh key={i} castShadow position={[Math.cos(a) * 0.4, 4.1, Math.sin(a) * 0.4]} rotation={[0, 0, (i - 1) * 0.3]}>
            <coneGeometry args={[0.22, 0.8, 5]} />
            <meshStandardMaterial color={palette.secondary} flatShading />
          </mesh>
        );
      })}
      <mesh position={[0, 0.15, 0]} rotation-x={-Math.PI / 2}>
        <torusGeometry args={[1.0, 0.06, 8, 40]} />
        <meshStandardMaterial ref={rune} color={palette.emissive} emissive={palette.emissive} emissiveIntensity={1.4} toneMapped={false} />
      </mesh>
      <group ref={wisps}>
        {ring(6).map((i) => {
          const a = (i / 6) * Math.PI * 2;
          const r = 1.8;
          return (
            <mesh key={i} position={[Math.cos(a) * r, 2, Math.sin(a) * r]}>
              <sphereGeometry args={[0.16, 10, 10]} />
              <meshStandardMaterial color={palette.emissive} emissive={palette.emissive} emissiveIntensity={2.2} toneMapped={false} />
            </mesh>
          );
        })}
      </group>
    </group>
  );
}

const HEROES: Record<string, (props: HeroProps) => React.ReactElement> = {
  lumengarde: LumengardeHero,
  emberhold: EmberholdHero,
  sylvaren: SylvarenHero,
  frostmere: FrostmereHero,
  zafrah: ZafrahHero,
  tidecrest: TidecrestHero,
  gloamfen: GloamfenHero,
};

export function RegionHero({ region }: { region: RegionConfig }) {
  const Hero = HEROES[region.id];
  if (!Hero) return null;
  return <Hero palette={region.palette} />;
}
