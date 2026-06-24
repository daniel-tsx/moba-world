"use client";

import { getRegionById, WORLD } from "@/data/regions";
import { useWorldMapStore } from "./store";

export function MapControls() {
  const selectedRegionId = useWorldMapStore((s) => s.selectedRegionId);
  const clearSelection = useWorldMapStore((s) => s.clearSelection);
  const selected = getRegionById(selectedRegionId);

  return (
    <div className="pointer-events-none absolute inset-0 z-10 select-none">
      {/* World title */}
      <div className="absolute left-6 top-6 max-w-sm">
        <h1 className="text-2xl font-bold tracking-wide text-white drop-shadow-[0_2px_12px_rgba(0,0,0,0.7)]">
          The Realms of{" "}
          <span className="bg-gradient-to-r from-amber-200 to-sky-300 bg-clip-text text-transparent">
            {WORLD.name}
          </span>
        </h1>
        <p className="mt-1 max-w-xs text-sm leading-snug text-white/60">{WORLD.tagline}</p>
      </div>

      {/* Back button (world view returns) */}
      {selected && (
        <button
          type="button"
          onClick={() => clearSelection()}
          className="pointer-events-auto absolute left-6 top-28 rounded-full border border-white/20 bg-black/45 px-5 py-2 text-sm font-medium text-white/90 backdrop-blur-md transition hover:border-white/40 hover:bg-black/65"
        >
          ← Back to World Map
        </button>
      )}

      {/* Instructions (world view only) */}
      {!selected && (
        <div className="absolute bottom-7 left-1/2 -translate-x-1/2 rounded-full border border-white/10 bg-black/40 px-5 py-2.5 text-center text-sm text-white/70 backdrop-blur-md">
          <span className="text-white/90">Hover</span> regions to reveal borders ·{" "}
          <span className="text-white/90">Click</span> to explore · Drag &amp; scroll to look around
        </div>
      )}
    </div>
  );
}
