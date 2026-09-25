"use client";

import { motion } from "motion/react";
import type { ReactNode } from "react";
import { PrimaryButton, SecondaryButton } from "./ui";

const rise = (delay: number) => ({
  initial: { opacity: 0, y: 12 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.8, delay, ease: [0.16, 1, 0.3, 1] as const },
});

const TRUST = [
  { value: "20+", label: "звонков одновременно — предел задаёт только ваша телефония" },
  { value: "24/7", label: "ночью, в выходные и праздники, без смен и переработок" },
  { value: "7 дней", label: "от демо до запуска на ваших заявках и базе перевозчиков" },
  { value: "11+ лет", label: "опыта в логистике у команды — знаем процесс изнутри" },
];

export default function Hero({ shot }: { shot: ReactNode }) {
  return (
    <section className="px-4 pb-16 pt-[120px] md:px-6 md:pb-24 md:pt-[148px]">
      <div className="mx-auto max-w-[1300px]">
        <div className="max-w-[900px]">
          <motion.p {...rise(0)} className="font-mono text-[12px] text-ash">
            Cargent · AI-агенты для грузоперевозок
          </motion.p>

          <motion.h1
            {...rise(0.06)}
            className="mt-5 text-[clamp(38px,5.6vw,72px)] font-normal leading-[1.08] tracking-[-0.03em] text-ink"
          >
            Агент находит машину, торгуется и&nbsp;ведёт рейс —{" "}
            <span className="text-ember">логист только принимает решение</span>
          </motion.h1>

          <motion.p
            {...rise(0.12)}
            className="mt-6 max-w-[600px] text-[18px] leading-[1.5] text-driftwood md:text-[20px]"
          >
            Голосовой агент обзванивает вашу базу и&nbsp;перевозчиков с&nbsp;ATI.SU, договаривается
            строго в&nbsp;пределах вашей ставки и&nbsp;созванивается с&nbsp;водителем до выгрузки.
            Каждый разговор, ставка и&nbsp;запись — в&nbsp;одной системе.
          </motion.p>

          <motion.div {...rise(0.18)} className="mt-9 flex flex-wrap items-center gap-2">
            <PrimaryButton href="#contact">Получить демо-доступ</PrimaryButton>
            <SecondaryButton href="#product">
              Послушать звонок агента <span aria-hidden="true">→</span>
            </SecondaryButton>
          </motion.div>

          <motion.a
            {...rise(0.22)}
            href="#integrations"
            className="mt-6 inline-flex flex-wrap items-center gap-x-3 gap-y-1 font-mono text-[12px] text-ash transition-colors hover:text-ink"
          >
            <span>Интеграции:</span>
            <span className="text-ink">ATI.SU</span>
            <span aria-hidden="true">·</span>
            <span className="text-ink">Битрикс24</span>
            <span aria-hidden="true">·</span>
            <span className="text-ink">1С</span>
            <span>→</span>
          </motion.a>
        </div>

        <motion.dl
          {...rise(0.24)}
          className="mt-14 grid grid-cols-2 gap-x-6 gap-y-8 md:mt-20 md:grid-cols-4 md:gap-x-8"
        >
          {TRUST.map((t) => (
            <div key={t.value} className="border-t border-stone pt-4">
              <dt className="text-[clamp(26px,2.6vw,36px)] leading-none tracking-[-0.02em] text-ink">{t.value}</dt>
              <dd className="mt-3 max-w-[260px] text-[14px] leading-[1.45] text-ash">{t.label}</dd>
            </div>
          ))}
        </motion.dl>

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
          className="mt-14 scroll-mt-20 md:mt-20"
          id="product"
        >
          {shot}
        </motion.div>
      </div>
    </section>
  );
}
