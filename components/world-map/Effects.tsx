"use client";

import { Bloom, EffectComposer, Vignette } from "@react-three/postprocessing";

/**
 * Subtle post-processing. Bloom is thresholded so only bright emissive details
 * (lava, crystals, lanterns, boundary glow) bloom, keeping terrain crisp.
 */
export function Effects() {
  return (
    <EffectComposer enableNormalPass={false}>
      <Bloom
        intensity={0.9}
        luminanceThreshold={0.6}
        luminanceSmoothing={0.25}
        mipmapBlur
        radius={0.7}
      />
      <Vignette eskil={false} offset={0.25} darkness={0.55} />
    </EffectComposer>
  );
}
