"use client";

import { motion } from "motion/react";
import Console from "./Console";

const rise = (delay: number) => ({
  initial: { opacity: 0, y: 12 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.8, delay, ease: [0.16, 1, 0.3, 1] as const },
});

export default function Hero() {
  return (
    <section className="px-4 pb-16 pt-[120px] md:px-6 md:pb-24 md:pt-[148px]">
      <div className="mx-auto max-w-[1300px]">
        <div className="max-w-[860px]">
          <motion.p {...rise(0)} className="font-mono text-[12px] text-ash">
            AI-агенты для грузоперевозок
          </motion.p>

          <motion.h1
            {...rise(0.06)}
            className="mt-5 text-[clamp(38px,5.6vw,72px)] font-normal leading-[1.08] tracking-[-0.03em] text-ink"
          >
            Звонки перевозчикам, ставки и&nbsp;трекинг —{" "}
            <span className="text-ember">на&nbsp;агентах Каргента</span>
          </motion.h1>

          <motion.p
            {...rise(0.12)}
            className="mt-6 max-w-[560px] font-serif text-[19px] leading-[1.45] text-driftwood md:text-[21px]"
          >
            Голосовой агент сам обзванивает базу, торгуется в&nbsp;пределах вашей
            ставки, бронирует машину и&nbsp;отвечает клиенту, где груз. Логисту
            остаётся только решение.
          </motion.p>

          <motion.div {...rise(0.18)} className="mt-9 flex flex-wrap items-center gap-2">
            <a
              href="#demo"
              className="inline-flex items-center rounded-[4px] bg-ink px-[1.35em] py-[0.8em] text-[14px] text-parchment transition-colors duration-150 ease-standard hover:bg-ink/85"
            >
              Запросить демо
            </a>
            <a
              href="#product"
              className="inline-flex items-center gap-2 rounded-[4px] bg-linen px-[1.35em] py-[0.8em] text-[14px] text-ink transition-colors duration-150 ease-standard hover:bg-stone/70"
            >
              Послушать звонок агента <span aria-hidden="true">→</span>
            </a>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
          className="mt-14 md:mt-20"
          id="product"
        >
          <Console />
        </motion.div>

        <p className="mt-5 font-mono text-[12px] text-ash">
          Демонстрация: исходящий звонок по заявке Москва → Казань. Имена и номера условные.
        </p>
      </div>
    </section>
  );
}
