"use client";

import { Html } from "@react-three/drei";
import { ThreeEvent, useFrame } from "@react-three/fiber";
import { useMemo, useRef } from "react";
import * as THREE from "three";
import type { RegionConfig } from "@/types/world-map";
import { RegionHero } from "./HeroStructures";
import { Landmark, RegionScatter } from "./Landmarks";
import { useWorldMapStore } from "./store";
import {
  createRegionFootprint,
  createTerrainGeometry,
  TILE_HEIGHT,
} from "./terrain-utils";

const damp = THREE.MathUtils.damp;

export function Region({ region }: { region: RegionConfig }) {
  const liftRef = useRef<THREE.Group>(null);
  const topMatRef = useRef<THREE.MeshStandardMaterial>(null);
  const glowMatRef = useRef<THREE.MeshStandardMaterial>(null);

  const hovered = useWorldMapStore((s) => s.hoveredRegionId === region.id);
  const selected = useWorldMapStore((s) => s.selectedRegionId === region.id);
  const anySelected = useWorldMapStore((s) => s.selectedRegionId !== null);
  const setHovered = useWorldMapStore((s) => s.setHovered);
  const selectRegion = useWorldMapStore((s) => s.selectRegion);

  // Geometry is generated once per region from its seed.
  const { terrainGeometry, glowGeometry } = useMemo(() => {
    const { shape, outline } = createRegionFootprint(region.shapeSeed, region.radius);
    const curve = new THREE.CatmullRomCurve3(outline, true);
    return {
      terrainGeometry: createTerrainGeometry(shape),
      glowGeometry: new THREE.TubeGeometry(curve, 140, 0.07, 6, true),
    };
  }, [region.shapeSeed, region.radius]);

  const onOver = (e: ThreeEvent<PointerEvent>) => {
    if (anySelected) return;
    e.stopPropagation();
    setHovered(region.id);
    document.body.style.cursor = "pointer";
  };
  const onOut = () => {
    if (anySelected) return;
    setHovered(null);
    document.body.style.cursor = "auto";
  };
  const onClick = (e: ThreeEvent<MouseEvent>) => {
    if (anySelected) return;
    e.stopPropagation();
    document.body.style.cursor = "auto";
    selectRegion(region.id);
  };

  useFrame((state, dt) => {
    const active = selected || (hovered && !anySelected);
    const lift = selected ? 0.3 : hovered && !anySelected ? 0.55 : 0;
    if (liftRef.current) {
      liftRef.current.position.y = damp(liftRef.current.position.y, lift, 7, dt);
    }
    if (topMatRef.current) {
      const target = active ? 0.28 : 0;
      topMatRef.current.emissiveIntensity = damp(topMatRef.current.emissiveIntensity, target, 7, dt);
    }
    if (glowMatRef.current) {
      const pulse = 0.82 + Math.sin(state.clock.elapsedTime * 3) * 0.18;
      const opacityTarget = selected ? 1 : hovered && !anySelected ? pulse : 0;
      glowMatRef.current.opacity = damp(glowMatRef.current.opacity, opacityTarget, 9, dt);
      glowMatRef.current.emissiveIntensity = damp(
        glowMatRef.current.emissiveIntensity,
        active ? 2.4 : 0.6,
        9,
        dt
      );
    }
  });

  return (
    <group position={region.position}>
      <group ref={liftRef}>
        {/* Terrain tile: two materials (top cap + extruded cliff sides). */}
        <mesh
          geometry={terrainGeometry}
          receiveShadow
          castShadow
          onPointerOver={onOver}
          onPointerOut={onOut}
          onClick={onClick}
        >
          <meshStandardMaterial
            ref={topMatRef}
            attach="material-0"
            color={region.palette.terrain}
            emissive={region.palette.accent}
            emissiveIntensity={0}
            flatShading
            roughness={0.92}
          />
          <meshStandardMaterial
            attach="material-1"
            color={region.palette.terrainDeep}
            flatShading
            roughness={0.96}
          />
        </mesh>

        {/* Animated glowing boundary. */}
        <mesh geometry={glowGeometry}>
          <meshStandardMaterial
            ref={glowMatRef}
            color={region.palette.accent}
            emissive={region.palette.accent}
            emissiveIntensity={0.6}
            transparent
            opacity={0}
            toneMapped={false}
          />
        </mesh>

        {/* Signature centrepiece for this realm. */}
        <group position={[0, TILE_HEIGHT, 0]}>
          <RegionHero region={region} />
        </group>

        {/* Hand-placed supporting landmarks. */}
        {region.landmarks.map((lm, i) => (
          <group key={i} position={[lm.position[0], TILE_HEIGHT, lm.position[1]]}>
            <Landmark
              type={lm.type}
              palette={region.palette}
              scale={lm.scale ?? 1}
              rotation={lm.rotation ?? 0}
            />
          </group>
        ))}

        {/* Instanced scatter details. */}
        <RegionScatter region={region} />
      </group>

      {/* Hover label, only on the world view. */}
      {hovered && !anySelected && (
        <Html position={[0, TILE_HEIGHT + 3.4, 0]} center distanceFactor={26} zIndexRange={[20, 0]}>
          <div
            style={{
              pointerEvents: "none",
              whiteSpace: "nowrap",
              padding: "6px 14px",
              borderRadius: 999,
              fontFamily: "var(--font-geist-sans), system-ui, sans-serif",
              fontWeight: 600,
              fontSize: 15,
              letterSpacing: "0.02em",
              color: "#f4f6ff",
              background: "rgba(10, 12, 24, 0.72)",
              border: `1px solid ${region.palette.accent}`,
              boxShadow: `0 0 18px ${region.palette.accent}66`,
              backdropFilter: "blur(6px)",
            }}
          >
            {region.name}
          </div>
        </Html>
      )}
    </group>
  );
}
