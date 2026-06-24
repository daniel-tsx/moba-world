# The Realms of Eldemora

An interactive, single-screen **3D fantasy world map** built as a creative
experiment. Explore seven original realms on a floating diorama continent —
orbit the camera, hover a realm to reveal its glowing borders, and click to fly
in for a cinematic close-up with a floating 3D lore panel.

> Original world. No copyrighted names, maps, or assets — every realm, faction,
> and piece of lore here is invented for this project.

Built with **Next.js 16 (App Router) · React Three Fiber · three.js ·
@react-three/drei · @react-three/postprocessing · Zustand · Tailwind CSS**.

## Getting Started

```bash
pnpm install
pnpm dev
```

Open [http://localhost:3000](http://localhost:3000). Best viewed on desktop with
a GPU (WebGL).

Other scripts:

```bash
pnpm build      # production build
pnpm exec tsc --noEmit   # type-check
```

## Controls

- **Hover** a realm → its boundary glows, the tile lifts and brightens, and a
  floating name label appears.
- **Click** a realm → the camera flies in and a 3D info panel fades in.
- **Back to World Map** (panel button or top-left button) → returns to the
  overview.
- **Drag** to orbit, **scroll** to zoom (constrained so you can't lose the map
  or clip through terrain).

## How the scene is structured

Everything lives on one screen. The page is a thin server component; all 3D work
is client-side.

```
app/
  page.tsx                     # renders <WorldMap />
  layout.tsx, globals.css      # full-screen dark shell + panel animations
components/world-map/
  WorldMap.tsx                 # client root: dynamic(ssr:false) canvas + UI overlay + loader
  WorldMapScene.tsx            # <Canvas>: lights, fog, regions, shadows, effects
  Region.tsx                   # one realm: terrain tile, glow border, landmarks, scatter, hover/click
  HeroStructures.tsx           # bespoke animated centrepiece per realm (keyed by region id)
  Residents.tsx                # instanced inhabitants in each realm's signature uniform
  Landmarks.tsx                # procedural landmark library + instanced detail scatter
  Atmosphere.tsx               # gradient sky, stars, floating sparkles, animated sea
  CameraController.tsx         # OrbitControls + smooth damped fly-to transitions
  RegionInfoPanel.tsx          # 3D floating glass panel + ground selection ring
  Effects.tsx                  # bloom + vignette post-processing
  MapControls.tsx              # HTML overlay: title, instructions, back button
  store.ts                     # Zustand: hovered / selected / transitioning
  terrain-utils.ts             # seeded RNG, footprint + terrain geometry, scatter, damping
data/
  regions.ts                   # the WORLD config — all 7 realms + camera framing
types/
  world-map.ts                 # shared types
```

**Data-driven by design.** Each realm is a `RegionConfig` in
[`data/regions.ts`](data/regions.ts). The components read that config — terrain
footprints are generated deterministically from a `shapeSeed`, landmarks are
composed from a small library of stylized low-poly primitives
([`Landmarks.tsx`](components/world-map/Landmarks.tsx)), and repeated details
(trees, rocks, crystals, lanterns…) are drawn with **instanced meshes** for
performance.

**Interaction flow.** Hover/click handlers on a region update the Zustand store
([`store.ts`](components/world-map/store.ts)). `Region` reacts to
`hovered`/`selected` with damped lift/brighten/glow animations.
`CameraController` watches `selectedRegionId` and smoothly damps the camera eye +
orbit target to that realm's framing (and back to the world view on deselect).

## How to add a new region

Append one object to the `regions` array in
[`data/regions.ts`](data/regions.ts). No component changes are required.

```ts
{
  id: "myrealm",                       // unique
  name: "Stormhaven",
  faction: "The Tempest Wardens",
  theme: "Storm Coast Bastion",        // shown as the panel's small label
  mood: "arcane",
  description: "Two to three sentences of original lore…",
  facts: ["Quick fact one", "Quick fact two", "Quick fact three"],
  position: [18, 0, 6],                // centre on the world plane (x, 0, z)
  shapeSeed: 2025,                     // any number → deterministic landmass shape
  radius: 6.0,                         // footprint size
  palette: {                           // colour identity
    terrain: "#5a7b8c", terrainDeep: "#33505f",
    accent: "#7fd0ff",                 // hover/border glow
    secondary: "#d9e6f2",              // walls/roofs
    emissive: "#9fe6ff",              // glowing details (crystals, lanterns…)
  },
  landmarks: [                         // hand-placed; position is (x, z) from centre
    { type: "tower", position: [0, 0], scale: 1.6 },
    { type: "crystal", position: [2.4, 1.5], scale: 1.2 },
  ],
  scatter: [                           // instanced repeated detail
    { type: "rock", count: 10, scaleRange: [0.5, 1.0], spread: 0.95, innerHole: 0.4 },
  ],
  cameraPosition: [21, 10, 21],        // camera eye when this realm is selected
  cameraTarget: [18, 1.8, 6],          // camera look-at when selected
}
```

Available `type` values for landmarks/scatter are defined by `LandmarkType` in
[`types/world-map.ts`](types/world-map.ts) (e.g. `tower`, `dome`, `fortress`,
`volcano`, `obelisk`, `crystal`, `glowtree`, `tree`, `mountain`, `ruin`,
`observatory`, `deadtree`, `banner`, `lantern`, `rock`, `dune`, `mushroom`).
Pick `position` so the new realm doesn't overlap its neighbours.

Each realm also has a **bespoke animated centrepiece** in
[`HeroStructures.tsx`](components/world-map/HeroStructures.tsx), keyed by
`region.id`. A new realm without a matching hero simply shows its supporting
`landmarks` — add a case to the `HEROES` map to give it a signature structure.

**Residents** ([`Residents.tsx`](components/world-map/Residents.tsx)) populate
every realm with little instanced figures in a signature uniform: a robe in the
realm's `secondary` colour, a glowing emblem in `emissive`, and **mood-based
headgear** in `accent` (militant→helmet, noble→crown, arcane→hat, mercantile→
turban, frozen/haunted→hood, serene→floating spirit-orb). Headgear is driven by
the region's `mood`, so a new realm gets dressed automatically.

## Where camera positions are configured

- **Full world view:** `WORLD.defaultCameraPosition` and
  `WORLD.defaultCameraTarget` in [`data/regions.ts`](data/regions.ts) — the
  "reset" framing the camera returns to.
- **Opening sweep:** `WORLD.introCameraPosition` (same file) is where the camera
  starts on first load before easing to the world view; the sweep itself lives in
  [`CameraController.tsx`](components/world-map/CameraController.tsx).
- **Per-realm close-up:** each region's `cameraPosition` (eye) and
  `cameraTarget` (look-at) in the same file.
- **Transition feel & limits:** [`CameraController.tsx`](components/world-map/CameraController.tsx)
  — the damping `lambda` controls the fly-to speed, and the `OrbitControls`
  props (`minDistance`, `maxDistance`, `minPolarAngle`, `maxPolarAngle`) keep the
  map explorable without losing it or clipping the terrain.

## Tuning visuals

- **Bloom / glow:** [`Effects.tsx`](components/world-map/Effects.tsx) — bright
  emissive materials (lava, crystals, lanterns, borders) use `toneMapped={false}`
  so they cross the bloom threshold.
- **Lighting & fog:** [`WorldMapScene.tsx`](components/world-map/WorldMapScene.tsx).
- **Sky / sea / particles:** [`Atmosphere.tsx`](components/world-map/Atmosphere.tsx).
