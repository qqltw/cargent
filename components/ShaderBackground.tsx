"use client";

import { MeshGradient } from "@paper-design/shaders-react";

// mesh-citrus — палитра собрана из брендовых Buoy / Rust / Deck / Khaki
const CITRUS = ["#ffda6c", "#d59566", "#a9c59d", "#f3f1e6", "#ffc14d"];

export default function ShaderBackground({ className = "" }: { className?: string }) {
  return (
    <div aria-hidden="true" className={`pointer-events-none absolute inset-0 -z-10 ${className}`}>
      {/* статичная подложка, пока грузится WebGL или если он недоступен */}
      <div className="absolute inset-0 bg-[radial-gradient(60%_60%_at_20%_30%,#ffda6c,transparent),radial-gradient(50%_60%_at_85%_70%,#d59566,transparent),radial-gradient(50%_50%_at_60%_10%,#a9c59d,transparent),#f3f1e6]" />
      <MeshGradient
        className="absolute inset-0"
        width="100%"
        height="100%"
        colors={CITRUS}
        distortion={0.85}
        swirl={0.45}
        grainMixer={0.12}
        grainOverlay={0.08}
        speed={0.35}
      />
    </div>
  );
}
