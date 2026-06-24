"use client";

import dynamic from "next/dynamic";
import { MapControls } from "./MapControls";

// The R3F canvas is client-only; skip SSR to avoid hydration of WebGL state.
const WorldMapScene = dynamic(() => import("./WorldMapScene"), {
  ssr: false,
  loading: () => <LoadingScreen />,
});

function LoadingScreen() {
  return (
    <div className="absolute inset-0 flex flex-col items-center justify-center gap-5 bg-[#05060f]">
      <div className="h-10 w-10 animate-spin rounded-full border-2 border-white/15 border-t-amber-200" />
      <p className="text-sm tracking-[0.3em] text-white/50 uppercase">Summoning Eldemora</p>
    </div>
  );
}

export function WorldMap() {
  return (
    <main className="relative h-screen w-screen overflow-hidden bg-[#05060f]">
      <WorldMapScene />
      <MapControls />
    </main>
  );
}
