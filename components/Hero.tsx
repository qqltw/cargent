"use client";

import { motion } from "motion/react";
import ShaderBackground from "./ShaderBackground";

const TRUST = ["Интеграция с вашей TMS", "Русская речь", "Работает 24/7"];

const rise = (delay: number) => ({
  initial: { opacity: 0, y: 16 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.9, delay, ease: [0.16, 1, 0.3, 1] as const },
});

export default function Hero() {
  return (
    <section className="relative isolate flex min-h-[100svh] items-center justify-center overflow-hidden px-5 pb-20 pt-32 text-anchor">
      <ShaderBackground />

      <div className="mx-auto flex max-w-[980px] flex-col items-center text-center">
        <motion.p
          {...rise(0)}
          className="font-mono text-[11px] uppercase tracking-[0.16em] text-anchor/60 md:text-[13px]"
        >
          AI-агенты для грузоперевозок
        </motion.p>

        <motion.h1
          {...rise(0.08)}
          className="mt-6 text-[clamp(40px,6.4vw,80px)] font-normal leading-[1.02] tracking-[-0.04em]"
        >
          Логисты заняты делом.
          <br className="hidden sm:block" /> Звонки берёт Каргент.
        </motion.h1>

        <motion.p
          {...rise(0.16)}
          className="mt-6 max-w-[520px] text-[17px] leading-[1.45] tracking-[-0.009em] text-anchor/70 md:text-[19px]"
        >
          Голосовые агенты звонят перевозчикам, согласуют ставку, бронируют машины
          и отвечают на «где мой груз» — сами, без очереди на линии.
        </motion.p>

        <motion.div {...rise(0.24)} className="mt-9 flex flex-col items-center gap-5">
          <div className="flex flex-wrap items-center justify-center gap-3">
            <a
              href="#demo"
              className="inline-flex h-[52px] items-center gap-2.5 rounded-full bg-anchor px-7 text-[16px] font-bold tracking-[-0.009em] text-hull transition-opacity hover:opacity-85"
            >
              Запросить демо
              <svg width="8" height="12" viewBox="0 0 8 12" aria-hidden="true">
                <path d="M1.5 1l5 5-5 5" fill="none" stroke="currentColor" strokeWidth="1.6" />
              </svg>
            </a>
            <a
              href="#product"
              className="inline-flex h-[52px] items-center px-4 text-[16px] tracking-[-0.009em] underline-offset-4 hover:underline"
            >
              Послушать звонок агента
            </a>
          </div>

          <ul className="flex flex-wrap items-center justify-center gap-x-5 gap-y-2 text-[13px] text-anchor/60">
            {TRUST.map((t) => (
              <li key={t} className="flex items-center gap-1.5">
                <svg width="12" height="12" viewBox="0 0 12 12" aria-hidden="true">
                  <path d="M2 6.5l2.5 2.5L10 3.5" fill="none" stroke="currentColor" strokeWidth="1.5" className="text-anchor" />
                </svg>
                {t}
              </li>
            ))}
          </ul>
        </motion.div>
      </div>
    </section>
  );
}
