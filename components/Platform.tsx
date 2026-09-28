"use client";

import { motion } from "motion/react";
import { PrimaryButton, Section, reveal } from "./ui";

const LAYERS = [
  {
    title: "Агенты работают по вашим правилам",
    text: "Коридор ставки, сценарий разговора и порядок действий задаёте вы. Агент не выходит за эти границы, а спорные случаи передаёт логисту.",
  },
  {
    title: "Помнят каждый разговор",
    text: "Записи, договорённости и ставки по каждому перевозчику копятся в одной базе. Следующий звонок агент начинает с учётом истории.",
  },
  {
    title: "Люди видят всё в одном окне",
    text: "Дашборд, заявки и карточки перевозчиков. Логист подключается, когда нужно его решение.",
  },
  {
    title: "Работают внутри ваших систем",
    text: "ATI.SU, Битрикс24 и 1С уже подключены. Заявки приходят сами, итоги звонков уходят в карточки.",
  },
];

// Плитки схемы по углам; текст прижат к внешнему углу, центр закрывает карточка агентов
const TILES = [
  { title: "Правила", items: ["Коридор ставки", "Сценарий разговора", "Передача логисту"], pos: "left-0 top-0", align: "", tone: "bg-linen" },
  { title: "Интерфейсы", items: ["Дашборд", "Заявки", "Карточки перевозчиков"], pos: "right-0 top-0", align: "text-right", tone: "bg-linen" },
  { title: "Интеграции", items: ["ATI.SU", "Битрикс24", "1С"], pos: "left-0 bottom-0", align: "justify-end", tone: "border border-stone bg-parchment" },
  { title: "Память", items: ["Записи разговоров", "История ставок", "База перевозчиков"], pos: "right-0 bottom-0", align: "justify-end text-right", tone: "bg-linen" },
];

const AGENTS = ["Поиск машины", "Контроль перевозки", "Входящая линия", "Документы и оплаты"];

function Scheme() {
  return (
    <div className="relative mx-auto aspect-square w-full max-w-[520px]">
      {TILES.map((t, i) => (
        <motion.div
          key={t.title}
          initial={{ opacity: 0, scale: 0.96 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.8, delay: 0.1 + i * 0.1, ease: [0.16, 1, 0.3, 1] }}
          className={`absolute flex h-[47%] w-[47%] flex-col rounded-[4px] p-3 sm:p-4 ${t.pos} ${t.tone} ${t.align}`}
        >
          <p className="text-[13px] text-ink sm:text-[15px]">{t.title}</p>
          <ul className="mt-1.5 space-y-0.5 text-[11px] leading-[1.4] text-ink/70 sm:mt-2 sm:text-[13px]">
            {t.items.map((it) => (
              <li key={it}>{it}</li>
            ))}
          </ul>
        </motion.div>
      ))}

      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true, margin: "-80px" }}
        transition={{ duration: 1, delay: 0.5, ease: [0.16, 1, 0.3, 1] }}
        className="absolute left-1/2 top-1/2 flex h-[42%] w-[42%] -translate-x-1/2 -translate-y-1/2 flex-col items-center justify-center rounded-[4px] border border-stone bg-parchment p-2 text-center shadow-[0_12px_40px_-12px_rgba(38,37,30,0.18)]"
      >
        <span className="grid aspect-square w-[30%] place-items-center rounded-[4px] bg-ink">
          <svg viewBox="0 0 80 80" fill="currentColor" aria-hidden="true" className="w-[56%] text-parchment">
            <path d="M43 0H80C80 20.44 63.44 37 43 37ZM37 80H0C0 59.56 16.56 43 37 43ZM0 37V0C20.44 0 37 16.56 37 37ZM80 43V80C59.56 80 43 63.44 43 43Z" />
          </svg>
        </span>
        <p className="mt-2 text-[13px] text-ink sm:mt-3 sm:text-[15px]">AI-агенты</p>
        <ul className="mt-1 hidden text-[12px] leading-[1.4] text-ink/70 sm:block">
          {AGENTS.map((a) => (
            <li key={a}>{a}</li>
          ))}
        </ul>
      </motion.div>
    </div>
  );
}

export default function Platform() {
  return (
    <Section id="platform">
      <div className="grid gap-12 lg:grid-cols-[6fr_5fr] lg:gap-x-16">
        <motion.div {...reveal()} className="lg:col-start-1 lg:row-start-1">
          <p className="text-[13px] text-ink/70">Платформа</p>
          <h2 className="mt-5 max-w-[560px] text-[clamp(32px,4vw,52px)] font-normal leading-[1.1] tracking-[-0.03em] text-ink">
            Одна платформа для&nbsp;<span className="text-ember">AI-агентов в&nbsp;логистике</span>
          </h2>
          <p className="mt-5 max-w-[520px] text-[18px] leading-[1.5] text-driftwood">
            Платформа задаёт агентам правила, хранит историю разговоров и&nbsp;связывает их с&nbsp;ATI.SU, Битрикс24
            и&nbsp;1С. Всё это работает с&nbsp;первого дня.
          </p>
          <PrimaryButton href="#products" className="mt-8">
            Смотреть агентов
          </PrimaryButton>
        </motion.div>

        <div className="lg:sticky lg:top-28 lg:col-start-2 lg:row-span-2 lg:row-start-1 lg:self-start">
          <Scheme />
        </div>

        <ul className="lg:col-start-1 lg:row-start-2 lg:-mt-6">
          {LAYERS.map((l, i) => (
            <motion.li
              key={l.title}
              {...reveal(i * 0.05)}
              className="border-t border-stone py-6 last:border-b"
            >
              <h3 className="text-[19px] leading-[1.3] tracking-[-0.005em] text-ink">{l.title}</h3>
              <p className="mt-2 max-w-[520px] text-[16px] leading-[1.5] text-driftwood">{l.text}</p>
            </motion.li>
          ))}
        </ul>
      </div>
    </Section>
  );
}
