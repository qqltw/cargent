"use client";

import { motion } from "motion/react";
import { Section, SectionHead, reveal } from "./ui";

// TODO: заменить на реальные кейсы и цифры клиентов, убрать метку «пример кейса»
const CASES = [
  {
    who: "Экспедиторская компания",
    meta: "Москва · 6 логистов · 60+ заявок в день",
    problem: "Логисты не успевали обзвонить базу, часть заявок уходила конкурентам ещё до того, как находилась машина.",
    did: "Подключили агента поиска на базу из 1 200 перевозчиков и ATI.SU, задали коридоры ставок по ключевым направлениям.",
    results: [
      { value: "3 ч → 40 мин", label: "среднее время поиска машины" },
      { value: "+35%", label: "закрытых заявок без найма" },
    ],
  },
  {
    who: "Производство стройматериалов",
    meta: "Центральный ФО · 2 склада · регулярные рейсы",
    problem: "Клиенты звонили с вопросом «где груз?», а о срывах выгрузки узнавали постфактум.",
    did: "Запустили контроль перевозки с тремя звонками на рейс и входящую линию для получателей.",
    results: [
      { value: "−70%", label: "звонков «где груз?» логистам" },
      { value: "за 2–3 ч", label: "до выгрузки видно риск срыва" },
    ],
  },
  {
    who: "Транспортная компания",
    meta: "Юг России · собственный парк 40 машин",
    problem: "Ночью и в выходные обращения водителей и клиентов терялись, утро начиналось с разбора пропущенных.",
    did: "Подключили входящую линию 24/7 с передачей карточек обращений в Битрикс24.",
    results: [
      { value: "0", label: "потерянных обращений" },
      { value: "18%", label: "обращений приходят вне рабочего времени" },
    ],
  },
];

const LOGOS = Array.from({ length: 6 });

export default function Cases() {
  return (
    <Section id="cases" className="bg-bone">
      <SectionHead
        eyebrow="Кейсы"
        title="Что меняется, когда телефон берёт агент"
        lead="Проблема клиента, что мы сделали и что получилось — в цифрах."
      />

      <div className="mt-14 space-y-2">
        {CASES.map((c, i) => (
          <motion.article
            key={c.who}
            {...reveal(i * 0.05)}
            className="grid gap-8 rounded-[4px] border border-ink/[0.06] bg-parchment p-6 md:p-8 lg:grid-cols-[3fr_6fr_3fr] lg:gap-10"
          >
            <div>
              <span className="font-mono text-[11px] text-mist">пример кейса</span>
              <h3 className="mt-2 text-[22px] leading-[1.3] tracking-[-0.005em] text-ink">{c.who}</h3>
              <p className="mt-2 font-mono text-[12px] leading-[1.6] text-ash">{c.meta}</p>
            </div>

            <div className="grid gap-6 sm:grid-cols-2">
              <div>
                <p className="font-mono text-[12px] text-ash">Проблема</p>
                <p className="mt-2 text-[15px] leading-[1.5] text-driftwood">{c.problem}</p>
              </div>
              <div>
                <p className="font-mono text-[12px] text-ash">Что сделали</p>
                <p className="mt-2 text-[15px] leading-[1.5] text-ink">{c.did}</p>
              </div>
            </div>

            <dl className="grid grid-cols-2 gap-6 border-t border-ink/[0.06] pt-6 lg:grid-cols-1 lg:border-l lg:border-t-0 lg:pl-10 lg:pt-0">
              {c.results.map((r) => (
                <div key={r.label}>
                  <dt className="text-[clamp(24px,2.4vw,32px)] leading-none tracking-[-0.02em] text-ink">{r.value}</dt>
                  <dd className="mt-2 text-[14px] leading-[1.4] text-ash">{r.label}</dd>
                </div>
              ))}
            </dl>
          </motion.article>
        ))}
      </div>

      <motion.div {...reveal()} className="mt-20">
        <p className="font-mono text-[12px] text-ash">Нам уже доверяют</p>
        <ul className="mt-5 grid grid-cols-2 gap-2 sm:grid-cols-3 lg:grid-cols-6">
          {LOGOS.map((_, i) => (
            <li
              key={i}
              className="flex h-16 items-center justify-center rounded-[4px] bg-linen font-mono text-[12px] text-ink/40"
            >
              логотип
            </li>
          ))}
        </ul>
      </motion.div>
    </Section>
  );
}
