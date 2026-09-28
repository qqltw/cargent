"use client";

import { motion, useReducedMotion, useScroll, useTransform } from "motion/react";
import { useRef, type ReactNode } from "react";
import { CountUp, PrimaryButton, reveal } from "./ui";

const rise = (delay: number) => ({
  initial: { opacity: 0, y: 12 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.8, delay, ease: [0.16, 1, 0.3, 1] as const },
});

const AGENTS = ["Поиск машины", "Контроль перевозки", "Входящая линия 24/7", "Документы и оплаты"];

const TRUST = [
  { value: "20+", count: 20, rest: "+", label: "звонков одновременно — предел задаёт только ваша телефония" },
  { value: "24/7", label: "ночью, в выходные и праздники, без смен и переработок" },
  { value: "7 дней", count: 7, rest: " дней", label: "от демо до запуска на ваших заявках и базе перевозчиков" },
  { value: "11+ лет", count: 11, rest: "+ лет", label: "опыта в логистике у команды — знаем процесс изнутри" },
];

export default function Hero({ shot }: { shot: ReactNode }) {
  // Витрина платформы «доезжает» до места, пока её прокручивают в экран
  const shotRef = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: shotRef, offset: ["start end", "center center"] });
  const shotScale = useTransform(scrollYProgress, [0, 1], reduce ? [1, 1] : [0.94, 1]);
  const shotY = useTransform(scrollYProgress, [0, 1], reduce ? [0, 0] : [40, 0]);

  return (
    <section className="px-4 pb-12 pt-[140px] md:px-6 md:pb-16 md:pt-[164px]">
      <div className="mx-auto max-w-[1300px]">
        <div className="grid gap-6 lg:grid-cols-[7fr_5fr] lg:items-end lg:gap-16">
          <div>
            <motion.p {...rise(0)} className="text-[13px] text-ink/70">
              Для перевозчиков, экспедиторов, грузовладельцев и 3PL
            </motion.p>

            <motion.h1
              {...rise(0.06)}
              className="mt-5 text-[clamp(36px,4.4vw,60px)] font-normal leading-[1.08] tracking-[-0.03em] text-ink"
            >
              Платформа, в&nbsp;которой работают AI-агенты,{" "}
              <span className="text-ember">обученные специально для логистики</span>
            </motion.h1>

            <motion.ul {...rise(0.1)} className="mt-6 flex flex-wrap gap-2">
              {AGENTS.map((a) => (
                <li key={a}>
                  <a
                    href="#products"
                    className="inline-flex rounded-[4px] border border-stone px-3 py-1.5 text-[14px] text-ink transition-colors hover:bg-bone"
                  >
                    {a}
                  </a>
                </li>
              ))}
            </motion.ul>
          </div>

          <div className="lg:pb-2">
            <motion.p {...rise(0.12)} className="text-[17px] leading-[1.5] text-driftwood md:text-[18px]">
              Агенты ищут машины, ведут рейсы, принимают входящие звонки и&nbsp;возвращают документы
              с&nbsp;оплатами. Звонят, пишут и&nbsp;торгуются строго в&nbsp;пределах вашей ставки,
              а&nbsp;итоги сами попадают в&nbsp;ATI.SU, Битрикс24 и&nbsp;1С.
            </motion.p>

            <motion.div {...rise(0.18)} className="mt-7 flex flex-wrap items-center gap-2">
              <PrimaryButton href="/demo" className="w-full justify-center sm:w-auto sm:min-w-[280px]">
                Получить демо-доступ
              </PrimaryButton>
            </motion.div>
          </div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
          className="mt-10 scroll-mt-28 md:mt-14"
          id="product"
          ref={shotRef}
        >
          <motion.div style={{ scale: shotScale, y: shotY }} className="origin-top">
            {shot}
          </motion.div>
        </motion.div>

        <motion.a
          {...rise(0.22)}
          href="#integrations"
          className="mt-6 inline-flex flex-wrap items-center gap-x-3 gap-y-1 text-[13px] text-ink/70 transition-colors hover:text-ink"
        >
          <span>Интеграции:</span>
          <span className="text-ink">ATI.SU</span>
          <span aria-hidden="true">·</span>
          <span className="text-ink">Битрикс24</span>
          <span aria-hidden="true">·</span>
          <span className="text-ink">1С</span>
        </motion.a>

        <motion.dl
          {...reveal()}
          className="mt-12 grid grid-cols-2 gap-x-6 gap-y-8 md:mt-14 md:grid-cols-4 md:gap-x-8"
        >
          {TRUST.map((t) => (
            <div key={t.value} className="border-t border-stone pt-4">
              <dt className="text-[clamp(26px,2.6vw,36px)] leading-none tracking-[-0.02em] text-ink">
                {t.count !== undefined ? (
                  <>
                    <CountUp to={t.count} />
                    {t.rest}
                  </>
                ) : (
                  t.value
                )}
              </dt>
              <dd className="mt-3 max-w-[260px] text-[14px] leading-[1.45] text-ash">{t.label}</dd>
            </div>
          ))}
        </motion.dl>
      </div>
    </section>
  );
}
