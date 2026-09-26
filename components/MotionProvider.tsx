"use client";

import type { ReactNode } from "react";
import { MotionConfig } from "motion/react";

// При системной настройке «уменьшить движение» motion отключает сдвиги и масштаб, оставляя только прозрачность
export default function MotionProvider({ children }: { children: ReactNode }) {
  return <MotionConfig reducedMotion="user">{children}</MotionConfig>;
}
