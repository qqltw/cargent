"use client";

import { motion } from "motion/react";
import { Section, SectionHead, reveal } from "./ui";

const COLS = ["Cargent", "Ещё логист", "Голосовой робот", "Аутсорс диспетчеров"];

// true — да, false — нет, string — оговорка
const ROWS: [string, ...(boolean | string)[]][] = [
  ["Торгуется о ставке в заданном коридоре", true, true, false, true],
  ["Понимает логистику: заявка, груз, кузов, даты", true, true, false, true],
  ["Ведёт рейс до выгрузки", true, true, false, true],
  ["20+ разговоров одновременно", true, false, true, false],
  ["Работает ночью и в выходные", true, false, true, "за доплату"],
  ["Все записи и итоги — в вашей системе", true, false, "частично", false],
  ["Стоимость не растёт с каждым новым человеком", true, false, true, false],
];

const APPROACH = [
  {
    title: "Решение остаётся за человеком",
    text: "Агент не выходит за коридор ставки и не бронирует сверх правил. Он собирает варианты — выбирает логист.",
  },
  {
    title: "Ваши данные — ваши",
    text: "Все записи разговоров хранятся на платформе. Слушайте, скачивайте и используйте как угодно.",
  },
  {
    title: "Логистика и AI в одной команде",
    text: "Основатель — 20+ внедрений AI в бизнес. Сооснователь — 11+ лет в экспедиторских компаниях.",
  },
  {
    title: "Интеграция под ваш процесс",
    text: "ATI.SU, Битрикс24 и 1С уже работают, ещё 20 в разработке. Нужна другая система — сделаем.",
  },
];

function Mark({ v }: { v: boolean | string }) {
  if (v === true) return <span className="text-ink">Да</span>;
  if (v === false) return <span className="text-mist">—</span>;
  return <span className="font-mono text-[12px] text-ash">{v}</span>;
}

export default function Why() {
  return (
    <Section id="why">
      <SectionHead
        eyebrow="Почему Cargent"
        title="Не голосовой робот и не ещё одна пара рук"
        lead="Робот обзванивает по скрипту, но не торгуется. Человек торгуется, но не масштабируется. Агент Cargent делает и то и другое."
      />

      <motion.div {...reveal()} className="mt-14 overflow-x-auto">
        <table className="w-full min-w-[720px] border-collapse text-left text-[15px]">
          <thead>
            <tr className="font-mono text-[12px] text-ash">
              <th className="w-[36%] pb-3 font-normal" />
              {COLS.map((c, i) => (
                <th key={c} className={`px-4 pb-3 font-normal ${i === 0 ? "text-ember" : ""}`}>
                  {c}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {ROWS.map(([label, ...vals]) => (
              <tr key={label} className="border-t border-stone">
                <td className="py-4 pr-6 text-ink">{label}</td>
                {vals.map((v, i) => (
                  <td key={i} className={`px-4 py-4 ${i === 0 ? "bg-bone" : ""}`}>
                    <Mark v={v} />
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </motion.div>

      <div className="mt-20 grid gap-10 md:mt-28 md:grid-cols-2 md:gap-x-8 md:gap-y-12 lg:grid-cols-4">
        {APPROACH.map((a, i) => (
          <motion.div key={a.title} {...reveal(i * 0.05)} className="border-t border-stone pt-5">
            <span className="font-mono text-[12px] text-ash">0{i + 1}</span>
            <h3 className="mt-3 text-[20px] leading-[1.3] tracking-[-0.005em] text-ink">{a.title}</h3>
            <p className="mt-3 text-[15px] leading-[1.5] text-driftwood">{a.text}</p>
          </motion.div>
        ))}
      </div>
    </Section>
  );
}
