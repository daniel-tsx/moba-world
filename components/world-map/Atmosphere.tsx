"use client";

import { Sparkles, Stars } from "@react-three/drei";
import { useFrame } from "@react-three/fiber";
import { useMemo, useRef } from "react";
import * as THREE from "three";

/* Vertical gradient sky rendered on the inside of a large sphere. */
const skyVertex = /* glsl */ `
  varying vec3 vPos;
  void main() {
    vPos = position;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`;

const skyFragment = /* glsl */ `
  varying vec3 vPos;
  uniform vec3 uTop;
  uniform vec3 uBottom;
  void main() {
    float h = clamp(normalize(vPos).y * 0.5 + 0.5, 0.0, 1.0);
    vec3 col = mix(uBottom, uTop, pow(h, 0.75));
    gl_FragColor = vec4(col, 1.0);
  }
`;

function GradientSky() {
  const uniforms = useMemo(
    () => ({
      uTop: { value: new THREE.Color("#05060f") },
      uBottom: { value: new THREE.Color("#241a3c") },
    }),
    []
  );
  return (
    <mesh scale={[1, 1, 1]} renderOrder={-1}>
      <sphereGeometry args={[300, 32, 16]} />
      <shaderMaterial
        uniforms={uniforms}
        vertexShader={skyVertex}
        fragmentShader={skyFragment}
        side={THREE.BackSide}
        depthWrite={false}
      />
    </mesh>
  );
}

/* Stylized animated sea/void the continent floats on. */
const seaVertex = /* glsl */ `
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`;

const seaFragment = /* glsl */ `
  varying vec2 vUv;
  uniform float uTime;
  uniform vec3 uDeep;
  uniform vec3 uShallow;
  void main() {
    vec2 p = vUv * 18.0;
    float waves =
      sin(p.x + uTime * 0.6) * 0.5 +
      sin(p.y * 0.8 - uTime * 0.45) * 0.5 +
      sin((p.x + p.y) * 0.5 + uTime * 0.3) * 0.5;
    float t = smoothstep(-1.2, 1.2, waves);
    vec3 col = mix(uDeep, uShallow, t * 0.6);
    // fade out toward the rim so the sea melts into the sky/fog
    float d = distance(vUv, vec2(0.5));
    float edge = 1.0 - smoothstep(0.32, 0.5, d);
    gl_FragColor = vec4(col, edge);
  }
`;

function Sea() {
  const matRef = useRef<THREE.ShaderMaterial>(null);
  const uniforms = useMemo(
    () => ({
      uTime: { value: 0 },
      uDeep: { value: new THREE.Color("#070f1f") },
      uShallow: { value: new THREE.Color("#13314e") },
    }),
    []
  );
  useFrame((_, delta) => {
    if (matRef.current) matRef.current.uniforms.uTime.value += delta;
  });
  return (
    <mesh rotation-x={-Math.PI / 2} position={[0, -0.35, 0]} receiveShadow>
      <planeGeometry args={[180, 180, 1, 1]} />
      <shaderMaterial
        ref={matRef}
        uniforms={uniforms}
        vertexShader={seaVertex}
        fragmentShader={seaFragment}
        transparent
        depthWrite={false}
      />
    </mesh>
  );
}

export function Atmosphere() {
  return (
    <>
      <GradientSky />
      <Stars radius={140} depth={60} count={1400} factor={4} saturation={0} fade speed={0.4} />
      <Sparkles
        count={140}
        scale={[80, 26, 80]}
        position={[0, 12, 0]}
        size={3}
        speed={0.25}
        opacity={0.6}
        color="#a9c2ff"
      />
      <Sea />
    </>
  );
}
