import { create } from "zustand";

interface WorldMapState {
  /** Region currently under the cursor (drives the hover glow + label). */
  hoveredRegionId: string | null;
  /** Region the camera has flown into, or null for the full world view. */
  selectedRegionId: string | null;
  /** True while the camera is animating between views (controls are softened). */
  transitioning: boolean;

  setHovered: (id: string | null) => void;
  selectRegion: (id: string) => void;
  clearSelection: () => void;
  setTransitioning: (value: boolean) => void;
}

export const useWorldMapStore = create<WorldMapState>((set) => ({
  hoveredRegionId: null,
  selectedRegionId: null,
  transitioning: false,

  setHovered: (id) => set({ hoveredRegionId: id }),
  selectRegion: (id) =>
    set({ selectedRegionId: id, hoveredRegionId: null, transitioning: true }),
  clearSelection: () => set({ selectedRegionId: null, transitioning: true }),
  setTransitioning: (value) => set({ transitioning: value }),
}));
