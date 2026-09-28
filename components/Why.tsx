"use client";

import { motion } from "motion/react";
import { Section, SectionHead, reveal } from "./ui";
import { useScrolledX } from "@/lib/useScrolledX";

// С чем на самом деле сравнивает логист: нанять ещё человека, поставить робота-обзвонщика или отдать диспетчерам
const VERSUS = [
  {
    vs: "Вместо нового найма",
    title: "Команда растёт вместе с потоком, а не упирается в телефон",
    points: [
      "От 44 900 ₽ в месяц — меньше, чем ещё одна ставка в штате",
      "20+ разговоров одновременно, а не один звонок за другим",
      "Запуск за 7 дней, без поиска и месяца обучения",
      "База перевозчиков и история ставок остаются у компании",
    ],
  },
  {
    vs: "Против голосового робота",
    title: "Торгуется, а не зачитывает скрипт",
    points: [
      "Понимает кузов, тоннаж, даты погрузки и догруз, а не только «да» и «нет»",
      "Ведёт торг о ставке в коридоре, который задали вы",
      "Сам заносит итог в карточку перевозчика и в ATI.SU, Битрикс24 или 1С",
      "Не бросает рейс после брони: созванивается с водителем до выгрузки",
    ],
  },
  {
    vs: "Против аутсорса диспетчеров",
    title: "Контроль и данные остаются у вас",
    points: [
      "Каждый разговор записан: слушаете, как ведут переговоры от вашего имени",
      "Границы ставки задаёте вы, агент за них не выходит",
      "Платите за минуты разговоров, а не за смены и чужую наценку",
      "Ночи и выходные без доплаты",
    ],
  },
];

const COLS = ["Cargent", "Новый сотрудник", "Голосовой робот", "Аутсорс диспетчеров"];

// true — да, false — нет, string — оговорка
const ROWS: [string, ...(boolean | string)[]][] = [
  ["Стоимость в месяц", "от 44 900 ₽", "≈ 96 000 ₽", "дешевле, но только обзвон", "смены + наценка"],
  ["Разговоров одновременно", "20+", "1", "много", "1 на диспетчера"],
  ["Торгуется о ставке в заданном коридоре", true, true, false, true],
  ["Понимает логистику: заявка, груз, кузов, даты", true, true, false, true],
  ["Ведёт рейс до выгрузки", true, true, false, true],
  ["Работает ночью и в выходные", true, false, true, "за доплату"],
  ["Все записи и итоги — в вашей системе", true, false, "частично", false],
  ["База перевозчиков остаётся при уходе сотрудника", true, false, true, false],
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
    text: "Основатель — 5+ лет в разработке и 20+ внедрений AI в бизнес. Сооснователь — 11+ лет в экспедиторских компаниях.",
  },
  {
    title: "Интеграция под ваш процесс",
    text: "ATI.SU, Битрикс24 и 1С уже работают, ещё 20 в разработке. Нужна другая система — сделаем.",
  },
];

function Mark({ v, ours }: { v: boolean | string; ours?: boolean }) {
  if (v === true) return <span className="text-parchment">Да</span>;
  if (v === false) return <span className="text-parchment/30">—</span>;
  return <span className={ours ? "whitespace-nowrap text-parchment" : "text-[14px] text-parchment/60"}>{v}</span>;
}

export default function Why() {
  const [tableRef, scrolled] = useScrolledX<HTMLDivElement>();
  // Разделитель у закреплённого столбца, пока таблица прокручена
  const pin = `sticky left-0 z-10 bg-ink ${scrolled ? "shadow-[1px_0_0_rgba(247,247,244,0.15)]" : ""}`;

  return (
    <Section id="why" className="bg-ink pt-8 text-parchment md:pt-12">
      <SectionHead
        dark
        eyebrow="Почему Cargent"
        title="Не голосовой робот и не ещё одна пара рук"
        lead="Робот обзванивает по скрипту, но не торгуется. Человек торгуется, но не масштабируется. Агент Cargent делает и то и другое."
      />

      <div className="mt-10 grid gap-10 md:grid-cols-3 md:gap-8">
        {VERSUS.map((v, i) => (
          <motion.div key={v.vs} {...reveal(i * 0.05)} className="border-t border-parchment/40 pt-5">
            <p className="text-[13px] text-parchment/60">{v.vs}</p>
            <h3 className="mt-3 text-[22px] leading-[1.25] tracking-[-0.01em] text-parchment">{v.title}</h3>
            <ul className="mt-5 space-y-3">
              {v.points.map((p) => (
                <li key={p} className="grid grid-cols-[14px_1fr] gap-2 text-[15px] leading-[1.5] text-parchment/70">
                  <span aria-hidden="true" className="text-ember">
                    —
                  </span>
                  {p}
                </li>
              ))}
            </ul>
          </motion.div>
        ))}
      </div>

      <motion.div ref={tableRef} {...reveal()} className="mt-12 overflow-x-auto md:mt-16">
        <table className="w-full min-w-[720px] border-separate border-spacing-0 text-left text-[15px]">
          <thead>
            <tr className="text-[13px] text-parchment/60">
              {/* Первый столбец закреплён: при прокрутке таблицы на телефоне названия строк остаются на месте */}
              <th className={`${pin} w-[150px] pb-3 font-normal md:w-[36%]`} />
              {COLS.map((c, i) => (
                <th
                  key={c}
                  className={`px-4 pb-3 font-normal ${i === 0 ? "rounded-t-[4px] bg-forest pt-3 text-parchment" : ""}`}
                >
                  {c}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {ROWS.map(([label, ...vals]) => (
              <tr key={label}>
                <td className={`${pin} border-t border-parchment/15 py-4 pr-4 text-parchment md:pr-6`}>
                  {label}
                </td>
                {vals.map((v, i) => (
                  <td key={i} className={`border-t border-parchment/15 px-4 py-4 ${i === 0 ? "bg-forest/25" : ""}`}>
                    <Mark v={v} ours={i === 0} />
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </motion.div>

      <div className="mt-12 grid gap-10 md:mt-16 md:grid-cols-2 md:gap-x-8 md:gap-y-12 lg:grid-cols-4">
        {APPROACH.map((a, i) => (
          <motion.div key={a.title} {...reveal(i * 0.05)} className="border-t border-parchment/15 pt-5">
            <span className="text-[13px] text-parchment/60">0{i + 1}</span>
            <h3 className="mt-3 text-[20px] leading-[1.3] tracking-[-0.005em] text-parchment">{a.title}</h3>
            <p className="mt-3 text-[15px] leading-[1.5] text-parchment/70">{a.text}</p>
          </motion.div>
        ))}
      </div>
    </Section>
  );
}
