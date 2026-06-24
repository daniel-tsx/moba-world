"use client";

import { OrbitControls } from "@react-three/drei";
import { useFrame, useThree } from "@react-three/fiber";
import { useMemo, useRef } from "react";
import * as THREE from "three";
import { getRegionById, WORLD } from "@/data/regions";
import { useWorldMapStore } from "./store";
import { dampVector3 } from "./terrain-utils";

type Controls = React.ComponentRef<typeof OrbitControls>;

const toVec = (v: [number, number, number]) => new THREE.Vector3(...v);

export function CameraController() {
  const controlsRef = useRef<Controls>(null);
  const camera = useThree((s) => s.camera);

  const selectedRegionId = useWorldMapStore((s) => s.selectedRegionId);
  const transitioning = useWorldMapStore((s) => s.transitioning);
  const setTransitioning = useWorldMapStore((s) => s.setTransitioning);

  // Goal eye/target for the current view (selected region or full world).
  const { goalPos, goalTarget } = useMemo(() => {
    const region = getRegionById(selectedRegionId);
    return {
      goalPos: toVec(region ? region.cameraPosition : WORLD.defaultCameraPosition),
      goalTarget: toVec(region ? region.cameraTarget : WORLD.defaultCameraTarget),
    };
  }, [selectedRegionId]);

  // Plays once on first load: a slow sweep from the intro vantage to the world view.
  const introRef = useRef(true);

  useFrame((_, dt) => {
    const controls = controlsRef.current;
    if (!controls) return;

    if (introRef.current) {
      controls.enabled = false;
      dampVector3(camera.position, goalPos, 1.7, dt);
      controls.update();
      if (camera.position.distanceTo(goalPos) < 0.4) {
        camera.position.copy(goalPos);
        controls.update();
        controls.enabled = true;
        introRef.current = false;
      }
      return;
    }

    if (transitioning) {
      // Drive the camera ourselves for a smooth, controllable fly-to.
      controls.enabled = false;
      dampVector3(camera.position, goalPos, 4, dt);
      dampVector3(controls.target, goalTarget, 4, dt);
      controls.update();

      if (
        camera.position.distanceTo(goalPos) < 0.12 &&
        controls.target.distanceTo(goalTarget) < 0.06
      ) {
        camera.position.copy(goalPos);
        controls.target.copy(goalTarget);
        controls.update();
        controls.enabled = true;
        setTransitioning(false);
      }
    }
  });

  return (
    <OrbitControls
      ref={controlsRef}
      makeDefault
      target={WORLD.defaultCameraTarget}
      enableDamping
      dampingFactor={0.08}
      enablePan={false}
      minDistance={9}
      maxDistance={62}
      minPolarAngle={0.18}
      maxPolarAngle={1.28}
      rotateSpeed={0.6}
      zoomSpeed={0.8}
    />
  );
}
