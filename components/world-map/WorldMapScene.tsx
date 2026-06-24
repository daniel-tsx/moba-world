"use client";

import { ContactShadows } from "@react-three/drei";
import { Canvas } from "@react-three/fiber";
import { Suspense } from "react";
import { WORLD } from "@/data/regions";
import { Atmosphere } from "./Atmosphere";
import { CameraController } from "./CameraController";
import { Effects } from "./Effects";
import { Region } from "./Region";
import { RegionInfoPanel } from "./RegionInfoPanel";

export default function WorldMapScene() {
  return (
    <Canvas
      shadows
      dpr={[1, 1.75]}
      gl={{ antialias: true, powerPreference: "high-performance" }}
      camera={{ position: WORLD.defaultCameraPosition, fov: 38, near: 0.1, far: 600 }}
    >
      <color attach="background" args={["#05060f"]} />
      <fog attach="fog" args={["#0d1026", 48, 130]} />

      {/* Lighting: cool ambient + warm key light for a magical diorama feel. */}
      <hemisphereLight args={["#b9ccff", "#1a1626", 0.65]} />
      <ambientLight intensity={0.35} color="#9fb0d8" />
      <directionalLight
        castShadow
        position={[24, 34, 18]}
        intensity={1.7}
        color="#fff1d6"
        shadow-mapSize={[2048, 2048]}
        shadow-bias={-0.0004}
        shadow-camera-near={1}
        shadow-camera-far={130}
        shadow-camera-left={-48}
        shadow-camera-right={48}
        shadow-camera-top={48}
        shadow-camera-bottom={-48}
      />
      <directionalLight position={[-20, 12, -16]} intensity={0.35} color="#7aa2ff" />

      <Suspense fallback={null}>
        <Atmosphere />
        {WORLD.regions.map((region) => (
          <Region key={region.id} region={region} />
        ))}
        <RegionInfoPanel />
      </Suspense>

      <ContactShadows
        position={[0, 0.02, 0]}
        scale={90}
        resolution={1024}
        blur={2.6}
        far={16}
        opacity={0.42}
        color="#04040c"
      />

      <CameraController />
      <Effects />
    </Canvas>
  );
}
