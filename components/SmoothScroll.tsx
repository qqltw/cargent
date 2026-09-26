"use client";

import { usePathname } from "next/navigation";
import { ReactLenis } from "lenis/react";
import "lenis/dist/lenis.css";

// Инерционная прокрутка колесом. На тач-экранах остаётся родная прокрутка,
// при «уменьшить движение» Lenis сам отключается. В Sanity Studio не включаем: там свои скролл-контейнеры
export default function SmoothScroll() {
  const pathname = usePathname();
  if (pathname.startsWith("/studio")) return null;
  return (
    <ReactLenis
      root
      options={{ lerp: 0.1, anchors: true, allowNestedScroll: true }}
    />
  );
}
