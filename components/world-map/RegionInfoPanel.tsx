"use client";

import { Float, Html } from "@react-three/drei";
import { useFrame } from "@react-three/fiber";
import { useRef } from "react";
import * as THREE from "three";
import { getRegionById } from "@/data/regions";
import type { RegionConfig } from "@/types/world-map";
import { useWorldMapStore } from "./store";
import { TILE_HEIGHT } from "./terrain-utils";

/** Pulsing ring on the ground marking the selected region. */
function SelectionRing({ region }: { region: RegionConfig }) {
  const ring = useRef<THREE.Mesh>(null);
  const mat = useRef<THREE.MeshStandardMaterial>(null);
  useFrame((state) => {
    if (ring.current) ring.current.rotation.z = state.clock.elapsedTime * 0.25;
    if (mat.current)
      mat.current.emissiveIntensity = 1.6 + Math.sin(state.clock.elapsedTime * 2.5) * 0.5;
  });
  return (
    <mesh
      ref={ring}
      rotation-x={-Math.PI / 2}
      position={[0, TILE_HEIGHT + 0.12, 0]}
    >
      <torusGeometry args={[region.radius * 0.82, 0.08, 8, 80]} />
      <meshStandardMaterial
        ref={mat}
        color={region.palette.accent}
        emissive={region.palette.accent}
        emissiveIntensity={1.8}
        toneMapped={false}
      />
    </mesh>
  );
}

function Panel({ region }: { region: RegionConfig }) {
  const clearSelection = useWorldMapStore((s) => s.clearSelection);
  const accent = region.palette.accent;

  return (
    <Html
      transform
      distanceFactor={9}
      position={[region.radius * 0.62, 5.4, region.radius * 0.12]}
      zIndexRange={[30, 0]}
      style={{ pointerEvents: "none" }}
    >
      <div
        className="region-panel"
        style={{
          pointerEvents: "auto",
          width: 320,
          padding: "20px 22px",
          borderRadius: 18,
          fontFamily: "var(--font-geist-sans), system-ui, sans-serif",
          color: "#eef1fb",
          background: "rgba(12, 14, 28, 0.78)",
          border: `1px solid ${accent}`,
          boxShadow: `0 18px 50px rgba(0,0,0,0.55), 0 0 28px ${accent}55, inset 0 0 24px ${accent}1a`,
          backdropFilter: "blur(12px)",
          WebkitBackdropFilter: "blur(12px)",
        }}
      >
        <div
          style={{
            fontSize: 11,
            letterSpacing: "0.22em",
            textTransform: "uppercase",
            color: accent,
            fontWeight: 700,
          }}
        >
          {region.theme}
        </div>
        <h2 style={{ margin: "6px 0 2px", fontSize: 26, fontWeight: 700, lineHeight: 1.1 }}>
          {region.name}
        </h2>
        <div style={{ fontSize: 13, color: "#aeb6d6", marginBottom: 12 }}>{region.faction}</div>

        <div style={{ height: 1, background: `${accent}44`, margin: "0 0 12px" }} />

        <p style={{ fontSize: 13.5, lineHeight: 1.55, color: "#cdd3ea", margin: 0 }}>
          {region.description}
        </p>

        <ul style={{ listStyle: "none", padding: 0, margin: "14px 0 0", display: "grid", gap: 7 }}>
          {region.facts.map((fact) => (
            <li
              key={fact}
              style={{ display: "flex", gap: 9, alignItems: "center", fontSize: 12.5, color: "#dfe3f5" }}
            >
              <span
                style={{
                  width: 7,
                  height: 7,
                  borderRadius: 999,
                  flexShrink: 0,
                  background: accent,
                  boxShadow: `0 0 8px ${accent}`,
                }}
              />
              {fact}
            </li>
          ))}
        </ul>

        <button
          type="button"
          onClick={() => clearSelection()}
          style={{
            marginTop: 18,
            width: "100%",
            padding: "10px 14px",
            borderRadius: 11,
            cursor: "pointer",
            fontWeight: 600,
            fontSize: 13,
            color: "#0a0c18",
            background: accent,
            border: "none",
            boxShadow: `0 0 18px ${accent}77`,
          }}
        >
          ← Back to World Map
        </button>
      </div>
    </Html>
  );
}

export function RegionInfoPanel() {
  const selectedRegionId = useWorldMapStore((s) => s.selectedRegionId);
  const transitioning = useWorldMapStore((s) => s.transitioning);
  const region = getRegionById(selectedRegionId);

  if (!region) return null;

  return (
    <group position={region.position}>
      <SelectionRing region={region} />
      {/* Panel appears once the camera has settled on the region. */}
      <Float speed={2} rotationIntensity={0.15} floatIntensity={0.4} floatingRange={[-0.12, 0.12]}>
        {!transitioning && <Panel region={region} />}
      </Float>
    </group>
  );
}
