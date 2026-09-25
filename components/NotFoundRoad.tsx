"use client";

import { useId } from "react";
import { motion } from "motion/react";

// Иллюстрация для 404: дорога уходит вдаль и растворяется, маршрут обрывается на полпути
const ROUTE = "M 40 470 C 170 470 120 350 250 335 S 400 250 335 180";
const ROAD = `${ROUTE} S 370 70 520 48`;
const STOP = { x: 335, y: 180 };

const CONTOURS = [
  "M -20 120 C 80 80 160 150 260 110 S 440 40 600 90",
  "M -20 200 C 100 150 190 230 300 185 S 470 120 600 170",
  "M -20 300 C 90 260 210 330 320 290 S 480 230 600 280",
  "M -20 400 C 110 360 220 430 340 395 S 490 340 600 390",
  "M -20 520 C 120 480 230 540 360 505 S 500 460 600 500",
];

const ease = [0.16, 1, 0.3, 1] as const;

export default function NotFoundRoad() {
  // Уникальные id масок: на странице может быть два экземпляра (мобильный и десктопный)
  const uid = useId().replace(/:/g, "");
  const id = (name: string) => `${name}-${uid}`;

  return (
    <svg viewBox="0 0 560 560" className="h-auto w-full" role="img" aria-label="Дорога обрывается: маршрут не найден">
      <defs>
        {/* Дорога растворяется после точки остановки */}
        <linearGradient id={id("road-fade")} gradientUnits="userSpaceOnUse" x1="320" y1="210" x2="470" y2="60">
          <stop offset="0" stopColor="#fff" />
          <stop offset="1" stopColor="#fff" stopOpacity="0" />
        </linearGradient>
        <mask id={id("road-mask")} maskUnits="userSpaceOnUse" x="0" y="0" width="560" height="560">
          <rect width="560" height="560" fill={`url(#${id("road-fade")})`} />
        </mask>
        <radialGradient id={id("contour-fade")} cx="0.5" cy="0.5" r="0.55">
          <stop offset="0.55" stopColor="#fff" />
          <stop offset="1" stopColor="#fff" stopOpacity="0" />
        </radialGradient>
        <mask id={id("contour-mask")} maskUnits="userSpaceOnUse" x="0" y="0" width="560" height="560">
          <rect width="560" height="560" fill={`url(#${id("contour-fade")})`} />
        </mask>
      </defs>

      {/* Рельеф местности */}
      <g mask={`url(#${id("contour-mask")})`} fill="none" stroke="var(--color-stone)" strokeWidth="1">
        {CONTOURS.map((d, i) => (
          <motion.path
            key={d}
            d={d}
            initial={{ opacity: 0 }}
            animate={{ opacity: 0.7 }}
            transition={{ duration: 1.2, delay: i * 0.08 }}
          />
        ))}
      </g>

      {/* Полотно дороги и разметка */}
      <g mask={`url(#${id("road-mask")})`} fill="none" strokeLinecap="round">
        <path d={ROAD} stroke="var(--color-linen)" strokeWidth="30" />
        <path
          d={ROAD}
          stroke="var(--color-parchment)"
          strokeWidth="1.5"
          strokeDasharray="7 11"
          className="animate-[road-dash_2.4s_linear_infinite]"
        />
      </g>

      {/* Маршрут */}
      <motion.path
        d={ROUTE}
        fill="none"
        stroke="var(--color-ink)"
        strokeWidth="2"
        strokeLinecap="round"
        initial={{ pathLength: 0 }}
        animate={{ pathLength: 1 }}
        transition={{ duration: 2.2, delay: 0.3, ease }}
      />

      {/* Старт */}
      <circle cx="40" cy="470" r="6" fill="var(--color-ink)" />
      <circle cx="40" cy="470" r="12" fill="none" stroke="var(--color-ink)" strokeOpacity="0.2" />

      {/* Точка, где маршрут обрывается */}
      <motion.g initial={{ opacity: 0, scale: 0.6 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.5, delay: 2.4, ease }} style={{ transformOrigin: `${STOP.x}px ${STOP.y}px` }}>
        <motion.circle
          cx={STOP.x}
          cy={STOP.y}
          r="10"
          fill="none"
          stroke="var(--color-ember)"
          strokeWidth="1.5"
          animate={{ r: [10, 26], opacity: [0.6, 0] }}
          transition={{ duration: 1.8, delay: 2.9, repeat: Infinity, ease: "easeOut" }}
        />
        <circle cx={STOP.x} cy={STOP.y} r="8" fill="var(--color-parchment)" stroke="var(--color-ember)" strokeWidth="2" />
      </motion.g>
    </svg>
  );
}
