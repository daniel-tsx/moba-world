import type { RegionConfig, WorldConfig } from "@/types/world-map";

/**
 * The Realms of Eldemora — an original fantasy continent.
 *
 * All names, lore, factions and geography here are invented for this project.
 * Add a new realm by appending a RegionConfig to `regions` (see README).
 */

const regions: RegionConfig[] = [
  {
    id: "lumengarde",
    name: "Lumengarde",
    faction: "The Radiant Accord",
    theme: "Noble Marble Kingdom",
    mood: "noble",
    description:
      "Lumengarde is the bright heart of the continent, a kingdom of white marble spires and banner-lined avenues. Its knights swear oaths beneath the Sunlit Keep, and its green terraces feed half the realms of Eldemora.",
    facts: [
      "Capital of the Radiant Accord",
      "Home to the Order of the Dawnshield",
      "Famed for sunstone masonry",
      "Holds the continent's grand council",
    ],
    position: [0, 0, -2],
    shapeSeed: 1207,
    radius: 6.2,
    palette: {
      terrain: "#6fae5b",
      terrainDeep: "#4d7a45",
      accent: "#ffd877",
      secondary: "#f3ead2",
      emissive: "#ffe9a8",
    },
    landmarks: [
      { type: "tower", position: [0, 0], scale: 1.7 },
      { type: "dome", position: [2.6, 1.6], scale: 1.0 },
      { type: "tower", position: [-2.7, 1.9], scale: 0.9 },
      { type: "tower", position: [-1.6, -2.7], scale: 0.85 },
      { type: "banner", position: [1.4, -2.3], scale: 1.0 },
      { type: "banner", position: [-2.6, -0.6], scale: 1.0 },
    ],
    scatter: [
      { type: "tree", count: 12, scaleRange: [0.7, 1.2], spread: 0.95, innerHole: 0.45 },
      { type: "rock", count: 7, scaleRange: [0.5, 1.0], spread: 0.95, innerHole: 0.4 },
    ],
    cameraPosition: [3, 10, 13],
    cameraTarget: [0, 1.8, -2],
  },
  {
    id: "emberhold",
    name: "Emberhold Dominion",
    faction: "Volcanic War-Empire",
    theme: "Volcanic Fortress Empire",
    mood: "militant",
    description:
      "Carved from cooled magma and black basalt, Emberhold is a militarised dominion where forge-fires never sleep. Lava veins thread its war-fortresses, and its legions march to the drumbeat of the great caldera, Mount Vhar.",
    facts: [
      "Ruled by the Iron Caldera Council",
      "Forges the realm's finest war-steel",
      "Built atop the living volcano Vhar",
      "Never lost a siege in nine centuries",
    ],
    position: [12, 0, 4],
    shapeSeed: 7741,
    radius: 6.6,
    palette: {
      terrain: "#3b2f33",
      terrainDeep: "#241a1e",
      accent: "#ff5a2c",
      secondary: "#5a3b35",
      emissive: "#ff7a18",
    },
    landmarks: [
      { type: "volcano", position: [0, 0.5], scale: 1.5 },
      { type: "fortress", position: [-2.7, -1.9], scale: 1.1 },
      { type: "fortress", position: [2.9, -1.5], scale: 0.95 },
      { type: "obelisk", position: [1.7, 2.5], scale: 1.0 },
      { type: "obelisk", position: [-1.9, 2.7], scale: 0.9 },
    ],
    scatter: [
      { type: "rock", count: 14, scaleRange: [0.5, 1.2], spread: 0.95, innerHole: 0.35 },
      { type: "crystal", count: 6, scaleRange: [0.5, 0.9], spread: 0.9, innerHole: 0.5 },
    ],
    cameraPosition: [15, 11, 19],
    cameraTarget: [12, 2, 4],
  },
  {
    id: "sylvaren",
    name: "Sylvaren Isle",
    faction: "The Whispering Covenant",
    theme: "Spirit Sanctuary",
    mood: "serene",
    description:
      "Adrift off the eastern coast, Sylvaren is a hushed island of luminous groves and drifting lanterns. The Whispering Covenant tends its glowing heart-trees, where the spirits of the departed are said to gather at dusk.",
    facts: [
      "Sacred to the Whispering Covenant",
      "Lit by self-glowing heart-trees",
      "Floating lanterns mark spirit-paths",
      "No weapon may touch its soil",
    ],
    position: [13, 0, -10],
    shapeSeed: 3390,
    radius: 4.8,
    palette: {
      terrain: "#4f9e86",
      terrainDeep: "#2f6b5b",
      accent: "#6dffd0",
      secondary: "#bff7e6",
      emissive: "#8affe0",
    },
    landmarks: [
      { type: "glowtree", position: [0, 0], scale: 1.7 },
      { type: "glowtree", position: [2.0, 1.3], scale: 1.1 },
      { type: "glowtree", position: [-2.0, 1.1], scale: 1.2 },
      { type: "lantern", position: [1.1, -1.7], scale: 1.3 },
    ],
    scatter: [
      { type: "glowtree", count: 6, scaleRange: [0.6, 1.0], spread: 0.95, innerHole: 0.4 },
      { type: "lantern", count: 12, scaleRange: [0.7, 1.2], spread: 1.0, innerHole: 0.2 },
      { type: "mushroom", count: 7, scaleRange: [0.6, 1.1], spread: 0.95, innerHole: 0.3 },
    ],
    cameraPosition: [16, 9, 6],
    cameraTarget: [13, 1.6, -10],
  },
  {
    id: "frostmere",
    name: "Frostmere Expanse",
    faction: "The Hollow Wardens",
    theme: "Frozen Frontier",
    mood: "frozen",
    description:
      "Beyond the northern wind lies the Frostmere Expanse, a white wilderness of glacier-peaks and buried ruins. The Hollow Wardens keep watch over the ice, guarding what the old world left frozen beneath it.",
    facts: [
      "Patrolled by the Hollow Wardens",
      "Conceals ruins of a lost age",
      "Storms never fully subside",
      "Coldest realm in all Eldemora",
    ],
    position: [-3, 0, -14],
    shapeSeed: 5128,
    radius: 6.4,
    palette: {
      terrain: "#dfeef7",
      terrainDeep: "#9fc2d6",
      accent: "#9fe3ff",
      secondary: "#cfe6f2",
      emissive: "#bff0ff",
    },
    landmarks: [
      { type: "mountain", position: [0, -0.5], scale: 1.7 },
      { type: "mountain", position: [-2.7, 1.7], scale: 1.1 },
      { type: "ruin", position: [2.3, 1.9], scale: 1.0 },
      { type: "obelisk", position: [1.5, -2.3], scale: 0.9 },
    ],
    scatter: [
      { type: "mountain", count: 6, scaleRange: [0.4, 0.8], spread: 0.95, innerHole: 0.45 },
      { type: "crystal", count: 9, scaleRange: [0.5, 1.0], spread: 0.95, innerHole: 0.3 },
      { type: "rock", count: 6, scaleRange: [0.5, 0.9], spread: 0.95, innerHole: 0.4 },
    ],
    cameraPosition: [0, 11, 2],
    cameraTarget: [-3, 2, -14],
  },
  {
    id: "zafrah",
    name: "Zafrah Bazaar",
    faction: "The Gilded Caravans",
    theme: "Desert Trade City",
    mood: "mercantile",
    description:
      "Where the golden dunes meet the trade roads, Zafrah rises in domes of amber sandstone. The Gilded Caravans broker every commodity in Eldemora here, beneath sun-bleached banners and the endless song of the market.",
    facts: [
      "Trade hub of the Gilded Caravans",
      "Built from sun-fired amber clay",
      "Sits on the Nine Roads crossing",
      "Markets that never truly close",
    ],
    position: [-10, 0, 8],
    shapeSeed: 9012,
    radius: 6.3,
    palette: {
      terrain: "#e7c887",
      terrainDeep: "#b8924f",
      accent: "#ffb43d",
      secondary: "#d9a85a",
      emissive: "#ffd27a",
    },
    landmarks: [
      { type: "dome", position: [0, 0], scale: 1.5 },
      { type: "dome", position: [2.5, 1.6], scale: 0.95 },
      { type: "dome", position: [-2.3, 1.2], scale: 0.85 },
      { type: "obelisk", position: [-1.7, -2.3], scale: 1.1 },
      { type: "banner", position: [1.7, -2.1], scale: 0.95 },
    ],
    scatter: [
      { type: "dune", count: 8, scaleRange: [0.8, 1.4], spread: 0.95, innerHole: 0.4 },
      { type: "rock", count: 6, scaleRange: [0.5, 1.0], spread: 0.95, innerHole: 0.4 },
      { type: "crystal", count: 3, scaleRange: [0.5, 0.8], spread: 0.9, innerHole: 0.5 },
    ],
    cameraPosition: [-7, 10, 22],
    cameraTarget: [-10, 1.8, 8],
  },
  {
    id: "tidecrest",
    name: "Tidecrest Conclave",
    faction: "The Azure Scholars",
    theme: "Arcane Coastal Academy",
    mood: "arcane",
    description:
      "On the western cliffs the Tidecrest Conclave studies the tides of magic itself. Blue crystals power its observatories, and its scholars chart the stars and the sea from towers that hum with arcane light.",
    facts: [
      "Seat of the Azure Scholars",
      "Powered by resonant tide-crystals",
      "Largest observatory in the realms",
      "Maps both the stars and the deep",
    ],
    position: [-13, 0, -3],
    shapeSeed: 4455,
    radius: 6.0,
    palette: {
      terrain: "#6c8aa6",
      terrainDeep: "#3f5870",
      accent: "#4aa8ff",
      secondary: "#d9e6f2",
      emissive: "#5ec8ff",
    },
    landmarks: [
      { type: "observatory", position: [0, 0], scale: 1.5 },
      { type: "tower", position: [2.6, 1.4], scale: 1.0 },
      { type: "tower", position: [-2.4, 1.6], scale: 0.9 },
      { type: "crystal", position: [-1.8, -2.2], scale: 1.5 },
    ],
    scatter: [
      { type: "crystal", count: 11, scaleRange: [0.5, 1.1], spread: 0.95, innerHole: 0.3 },
      { type: "rock", count: 7, scaleRange: [0.5, 1.0], spread: 0.95, innerHole: 0.4 },
      { type: "tree", count: 4, scaleRange: [0.6, 0.9], spread: 0.9, innerHole: 0.5 },
    ],
    cameraPosition: [-10, 10, 12],
    cameraTarget: [-13, 1.8, -3],
  },
  {
    id: "gloamfen",
    name: "Gloamfen Mire",
    faction: "The Drowned Court",
    theme: "Haunted Swamp",
    mood: "haunted",
    description:
      "Gloamfen is a sunken mire of black water and broken towers, where violet wisp-lights drift between the reeds. The Drowned Court is said to rule from beneath the fen, and few who wander in by night ever wander out.",
    facts: [
      "Domain of the Drowned Court",
      "Lit only by violet wisp-fire",
      "Built over a sunken old city",
      "Cartographers leave it blank",
    ],
    position: [2, 0, 12],
    shapeSeed: 6603,
    radius: 6.1,
    palette: {
      terrain: "#3f4a47",
      terrainDeep: "#283330",
      accent: "#b06bff",
      secondary: "#4a3f5e",
      emissive: "#a64dff",
    },
    landmarks: [
      { type: "ruin", position: [0, 0], scale: 1.5 },
      { type: "tower", position: [2.5, 1.5], scale: 1.0, rotation: 0.18 },
      { type: "deadtree", position: [-2.3, -1.4], scale: 1.3 },
      { type: "deadtree", position: [1.9, -2.5], scale: 1.0 },
      { type: "lantern", position: [-1.2, 2.0], scale: 1.1 },
    ],
    scatter: [
      { type: "deadtree", count: 7, scaleRange: [0.6, 1.1], spread: 0.95, innerHole: 0.35 },
      { type: "mushroom", count: 11, scaleRange: [0.6, 1.2], spread: 0.95, innerHole: 0.25 },
      { type: "lantern", count: 7, scaleRange: [0.6, 1.0], spread: 1.0, innerHole: 0.2 },
    ],
    cameraPosition: [5, 9, 26],
    cameraTarget: [2, 1.5, 12],
  },
];

export const WORLD: WorldConfig = {
  name: "Eldemora",
  tagline: "Seven realms. One fractured continent. Choose where to begin.",
  defaultCameraPosition: [2, 30, 34],
  defaultCameraTarget: [-1, 0, -2],
  regions,
};

export function getRegionById(id: string | null): RegionConfig | undefined {
  if (!id) return undefined;
  return regions.find((r) => r.id === id);
}
