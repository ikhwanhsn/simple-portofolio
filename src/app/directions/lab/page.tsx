"use client";
import { useEffect, useRef } from "react";
import { runStage } from "@/lib/gl/stage";

export default function Lab() {
  const ref = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const name = new URLSearchParams(location.search).get("s");
    const load = name === "strand"
      ? import("@/lib/gl/strand").then((m) => m.strand)
      : import("@/lib/gl/semeru").then((m) => m.semeru);
    load.then((scene) => runStage(ref.current!, scene)).catch((e) => console.error(String(e)));
  }, []);
  return <canvas ref={ref} style={{ position: "fixed", inset: 0, width: "100vw", height: "100vh", zIndex: 99 }} />;
}
