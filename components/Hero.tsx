"use client";

import { motion } from "motion/react";
import CallDemo from "./CallDemo";

const CAPABILITIES = [
  "Звонки перевозчикам",
  "Торг по ставке",
  "Бронирование машин",
  "Трекинг и статусы",
  "Документы и акты",
];

const rise = (delay: number) => ({
  initial: { opacity: 0, y: 24 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.9, delay, ease: [0.16, 1, 0.3, 1] as const },
});

export default function Hero() {
  return (
    <section className="relative isolate overflow-hidden bg-anchor text-hull">
      {/* backdrop: ocean glow + yard grid */}
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10 bg-[radial-gradient(120%_80%_at_85%_110%,#112b42_0%,rgba(17,43,66,0.35)_45%,transparent_70%)]"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10 opacity-[0.07] [background-image:linear-gradient(to_right,#fcfcfc_1px,transparent_1px),linear-gradient(to_bottom,#fcfcfc_1px,transparent_1px)] [background-size:88px_88px] [mask-image:radial-gradient(90%_70%_at_50%_40%,black,transparent)]"
      />

      <div className="mx-auto grid max-w-[1320px] items-center gap-14 px-5 pb-16 pt-32 md:px-8 lg:min-h-[100svh] lg:grid-cols-12 lg:gap-8 lg:pb-24 lg:pt-36">
        <div className="lg:col-span-7">
          <motion.div
            {...rise(0)}
            className="inline-flex items-center gap-2 rounded-full border border-hull/15 py-1.5 pl-2 pr-3.5 font-mono text-[11px] uppercase tracking-[0.14em] text-hull/70"
          >
            <span className="rounded-full bg-rust px-2 py-0.5 text-anchor">Новое</span>
            Голосовые агенты на русском
          </motion.div>

          <motion.h1
            {...rise(0.08)}
            className="mt-7 text-[clamp(44px,7.2vw,104px)] font-medium leading-[0.94] tracking-[-0.045em]"
          >
            <span className="text-hull/40">AI-сотрудники</span>
            <br />
            для реальной логистики
          </motion.h1>

          <motion.p
            {...rise(0.18)}
            className="mt-7 max-w-[540px] text-[18px] leading-[1.5] text-hull/65 md:text-[20px]"
          >
            Агенты Каргента звонят перевозчикам, торгуются по ставке, бронируют машины
            и отвечают на «где мой груз» круглосуточно. Прямо в вашей TMS.
          </motion.p>

          <motion.div {...rise(0.28)} className="mt-10 flex flex-wrap items-center gap-3">
            <a
              href="#demo"
              className="group inline-flex h-13 items-center gap-2.5 rounded-full bg-buoy pl-7 pr-6 text-[16px] font-medium text-anchor transition-colors hover:bg-hull"
            >
              Запросить демо
              <svg width="14" height="14" viewBox="0 0 14 14" aria-hidden="true" className="transition-transform duration-300 group-hover:translate-x-0.5">
                <path d="M1 7h11M8 3l4 4-4 4" fill="none" stroke="currentColor" strokeWidth="1.5" />
              </svg>
            </a>
            <a
              href="#product"
              className="inline-flex h-13 items-center gap-2.5 rounded-full border border-hull/20 px-6 text-[16px] text-hull transition-colors hover:border-hull/50"
            >
              <svg width="10" height="12" viewBox="0 0 10 12" aria-hidden="true">
                <path d="M0 0l10 6-10 6z" fill="currentColor" />
              </svg>
              Послушать звонок
            </a>
          </motion.div>
        </div>

        <motion.div {...rise(0.35)} className="lg:col-span-5">
          <CallDemo />
        </motion.div>
      </div>

      {/* capability rail */}
      <div className="border-t border-hull/10">
        <ul className="mx-auto flex max-w-[1320px] overflow-x-auto px-5 font-mono text-[11px] uppercase tracking-[0.14em] text-hull/50 [scrollbar-width:none] md:px-8">
          {CAPABILITIES.map((c, i) => (
            <li
              key={c}
              className="flex shrink-0 items-center gap-3 border-r border-hull/10 py-5 pr-6 pl-6 first:pl-0 last:border-r-0 lg:flex-1"
            >
              <span className="text-rust">{String(i + 1).padStart(2, "0")}</span>
              {c}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
