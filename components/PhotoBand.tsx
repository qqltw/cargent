"use client";

import { useRef } from "react";
import Image from "next/image";
import {
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
} from "motion/react";
import { reveal } from "./ui";

// Широкое фото перед тёмным блоком Why: снизу уходит в ink, поэтому блоки сливаются
export default function PhotoBand() {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });
  const y = useTransform(
    scrollYProgress,
    [0, 1],
    reduce ? ["0%", "0%"] : ["-8%", "8%"],
  );

  return (
    <div
      ref={ref}
      className="relative h-[420px] overflow-hidden bg-ink md:h-[560px]"
    >
      <motion.div style={{ y }} className="absolute -inset-y-[10%] inset-x-0">
        <Image
          src="/photos/highway.jpg"
          alt="Тягач на трассе на рассвете"
          fill
          sizes="100vw"
          className="object-cover"
        />
      </motion.div>
      <div className="absolute inset-0 bg-gradient-to-b from-ink/10 via-ink/20 to-ink" />
      <div className="absolute inset-x-0 bottom-0 px-4 pb-10 md:px-6 md:pb-14">
        <motion.p
          {...reveal()}
          className="mx-auto max-w-[1300px] text-[clamp(24px,2.6vw,34px)] leading-[1.25] tracking-[-0.015em] text-parchment"
        >
          <span className="block max-w-[640px]">
            Пока машина в пути, агенты на связи с водителем, клиентом и
            логистом.
          </span>
        </motion.p>
      </div>
    </div>
  );
}
