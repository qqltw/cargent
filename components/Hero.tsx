"use client";

import { motion } from "motion/react";
import type { ReactNode } from "react";
import { PrimaryButton, SecondaryButton, reveal } from "./ui";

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
    <section className="px-4 pb-16 pt-[104px] md:px-6 md:pb-24 md:pt-[128px]">
      <div className="mx-auto max-w-[1300px]">
        <div className="grid gap-6 lg:grid-cols-[7fr_5fr] lg:items-end lg:gap-16">
          <div>
            <motion.p {...rise(0)} className="font-mono text-[12px] text-ash">
              Cargent · AI-агенты для грузоперевозок
            </motion.p>

            <motion.h1
              {...rise(0.06)}
              className="mt-5 text-[clamp(36px,4.4vw,60px)] font-normal leading-[1.08] tracking-[-0.03em] text-ink"
            >
              Агент находит машину, торгуется и&nbsp;ведёт рейс —{" "}
              <span className="text-ember">логист только принимает решение</span>
            </motion.h1>
          </div>

          <div className="lg:pb-2">
            <motion.p {...rise(0.12)} className="text-[17px] leading-[1.5] text-driftwood md:text-[18px]">
              Голосовой агент обзванивает вашу базу и&nbsp;перевозчиков с&nbsp;ATI.SU, договаривается
              строго в&nbsp;пределах вашей ставки и&nbsp;созванивается с&nbsp;водителем до выгрузки.
              Каждый разговор, ставка и&nbsp;запись — в&nbsp;одной системе.
            </motion.p>

            <motion.div {...rise(0.18)} className="mt-7 flex flex-wrap items-center gap-2">
              <PrimaryButton href="/demo">Получить демо-доступ</PrimaryButton>
              <SecondaryButton href="#product">
                Послушать звонок агента <span aria-hidden="true">→</span>
              </SecondaryButton>
            </motion.div>
          </div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
          className="mt-10 scroll-mt-20 md:mt-14"
          id="product"
        >
          {shot}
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

        <motion.dl
          {...reveal()}
          className="mt-14 grid grid-cols-2 gap-x-6 gap-y-8 md:mt-20 md:grid-cols-4 md:gap-x-8"
        >
          {TRUST.map((t) => (
            <div key={t.value} className="border-t border-stone pt-4">
              <dt className="text-[clamp(26px,2.6vw,36px)] leading-none tracking-[-0.02em] text-ink">{t.value}</dt>
              <dd className="mt-3 max-w-[260px] text-[14px] leading-[1.45] text-ash">{t.label}</dd>
            </div>
          ))}
        </motion.dl>
      </div>
    </section>
  );
}
