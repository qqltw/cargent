"use client";

import { motion, useInView } from "motion/react";
import { useRef } from "react";
import { Section, SectionHead, reveal } from "./ui";

const TIMELINE = [
  {
    stage: "Было",
    title: "Голосовой обзвон",
    text: "Агент звонит перевозчикам по заявке и торгуется в коридоре ставки.",
    status: "работает",
  },
  {
    stage: "Сейчас",
    title: "Весь рейс на агентах",
    text: "Поиск машины, контроль перевозки до выгрузки и входящая линия 24/7 в одной системе.",
    status: "работает",
  },
  {
    stage: "Сейчас",
    title: "Связка с вашими системами",
    text: "ATI.SU, Битрикс24 и 1С: заявки приходят сами, итоги звонков уходят в карточки.",
    status: "работает",
  },
  {
    stage: "Дальше",
    title: "Экосистема для логистики",
    text: "От заявки до закрывающих документов: 20 интеграций, аналитика по перевозчикам и направлениям.",
    status: "в разработке",
  },
];

export default function Vision() {
  // Линия нулевой ширины до анимации, поэтому следим за видимостью всего списка
  const listRef = useRef<HTMLOListElement>(null);
  const inView = useInView(listRef, { once: true, margin: "-80px" });

  return (
    <Section id="vision">
      <SectionHead
        eyebrow="Куда мы движемся"
        title={
          <>
            От&nbsp;звонков перевозчикам к&nbsp;<span className="text-ember">экосистеме для логистики</span>
          </>
        }
        lead="Мы начали со звонков перевозчикам. Цель — чтобы вся телефонная и учётная рутина рейса жила в одной системе, а логист занимался клиентами и решениями."
      />

      <ol ref={listRef} className="relative mt-10 grid gap-10 md:grid-cols-4 md:gap-8">
        <motion.div
          aria-hidden="true"
          initial={{ scaleX: 0 }}
          animate={{ scaleX: inView ? 1 : 0 }}
          transition={{ duration: 1.4, ease: [0.16, 1, 0.3, 1] }}
          className="absolute left-0 right-0 top-[5px] hidden h-px origin-left bg-stone md:block"
        />
        {TIMELINE.map((t, i) => (
          <motion.li key={t.title} {...reveal(0.2 + i * 0.15)} className="relative">
            <span
              aria-hidden="true"
              className={`relative block h-[11px] w-[11px] rounded-full border-2 ${
                t.status === "работает" ? "border-forest bg-forest" : "border-amber bg-parchment"
              }`}
            />
            <p className="mt-5 text-[13px] text-ink/70">{t.stage}</p>
            <h3 className="mt-3 text-[20px] leading-[1.3] tracking-[-0.005em] text-ink">{t.title}</h3>
            <p className="mt-3 text-[15px] leading-[1.5] text-driftwood">{t.text}</p>
          </motion.li>
        ))}
      </ol>
    </Section>
  );
}
