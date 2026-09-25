"use client";

import { motion } from "motion/react";

const reveal = (delay = 0) => ({
  initial: { opacity: 0, y: 14 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: "-80px" },
  transition: { duration: 0.8, delay, ease: [0.16, 1, 0.3, 1] as const },
});

type Call = { time: string; who: string; topic: string; dur: string; result: string; tone?: string };

const LOG: Call[] = [
  { time: "09:04", who: "ТрансЛайн", topic: "поиск · #3894", dur: "2:10", result: "нет машины" },
  { time: "09:07", who: "ИП Гарипов", topic: "поиск · #3894", dur: "3:45", result: "дорого" },
  { time: "09:12", who: "СК «Вектор»", topic: "поиск · #3894", dur: "1:20", result: "перезвонить", tone: "text-amber" },
  { time: "09:15", who: "Клиент", topic: "где груз · #3871", dur: "0:50", result: "уточню" },
  { time: "09:16", who: "Водитель", topic: "статус · #3871", dur: "1:30", result: "в пути" },
  { time: "09:19", who: "Клиент", topic: "где груз · #3871", dur: "0:40", result: "передал" },
  { time: "09:23", who: "Магистраль", topic: "поиск · #3894", dur: "4:05", result: "нет машины" },
  { time: "09:31", who: "Логос-Авто", topic: "поиск · #3894", dur: "5:20", result: "договорились", tone: "text-verdant" },
];

const PAINS = [
  {
    n: "01",
    title: "Поиск машины",
    text: "Каждому перевозчику одни и те же параметры: маршрут, груз, дата, ставка. Пока идёт девятый звонок, остальная база ждёт.",
    meta: "≈ 20 звонков на заявку",
  },
  {
    n: "02",
    title: "Контроль рейса",
    text: "После погрузки всё сначала: где машина, всё ли по графику. Клиент звонит логисту, логист водителю, и обратно.",
    meta: "3–4 звонка на каждый рейс",
  },
  {
    n: "03",
    title: "Итоги разговоров",
    text: "Договорённости остаются в блокноте и мессенджерах. О форс-мажоре часто узнают от клиента, а не от перевозчика.",
    meta: "0 записей в системе",
  },
];

export default function Problem() {
  return (
    <section id="problem" className="px-4 py-24 md:px-6 md:py-32">
      <div className="mx-auto max-w-[1300px]">
        <div className="grid gap-12 lg:grid-cols-[5fr_7fr] lg:gap-16">
          <motion.div {...reveal()} className="lg:pt-6">
            <p className="font-mono text-[12px] text-ash">Где теряется время</p>
            <h2 className="mt-5 max-w-[520px] text-[clamp(28px,3vw,36px)] font-normal leading-[1.2] tracking-[-0.02em] text-ink">
              Рост упирается не в&nbsp;спрос, а&nbsp;в&nbsp;телефон логиста
            </h2>
            <p className="mt-6 max-w-[480px] font-serif text-[19px] leading-[1.45] text-driftwood">
              Заявка — это десятки одинаковых разговоров, а после погрузки ещё столько же. Чтобы
              вывезти больше рейсов, компания нанимает новых людей на&nbsp;телефон и через квартал
              снова упирается в&nbsp;потолок.
            </p>
            <a
              href="#solution"
              className="mt-7 inline-block text-[16px] text-ember underline-offset-4 transition-colors duration-150 ease-standard hover:underline"
            >
              Как это снимает Каргент →
            </a>
          </motion.div>

          <motion.div {...reveal(0.1)}>
            <CallLog />
          </motion.div>
        </div>

        <div className="mt-20 grid gap-10 md:mt-28 md:grid-cols-3 md:gap-8">
          {PAINS.map((p, i) => (
            <motion.article key={p.n} {...reveal(i * 0.06)} className="border-t border-stone pt-5">
              <span className="font-mono text-[12px] text-ash">{p.n}</span>
              <h3 className="mt-3 text-[22px] leading-[1.3] tracking-[-0.005em] text-ink">{p.title}</h3>
              <p className="mt-3 text-[16px] leading-[1.5] text-driftwood">{p.text}</p>
              <p className="mt-5 font-mono text-[12px] text-ink">{p.meta}</p>
            </motion.article>
          ))}
        </div>

        <motion.figure {...reveal()} className="mt-20 max-w-[820px] md:mt-28">
          <blockquote className="font-serif text-[clamp(24px,2.6vw,32px)] leading-[1.3] text-ink">
            Ещё один логист в штате — это <span className="text-ember">+96&nbsp;000&nbsp;₽ в месяц</span>.
            Навсегда. А потолок возвращается вместе с ростом потока.
          </blockquote>
          <figcaption className="mt-4 font-mono text-[12px] text-ash">
            медиана зарплаты логиста 70–74 тыс. ₽ по РФ + страховые взносы
          </figcaption>
        </motion.figure>
      </div>
    </section>
  );
}

function CallLog() {
  return (
    <div className="overflow-hidden rounded-[4px] bg-bone shadow-xl">
      <div className="relative flex h-10 items-center border-b border-ink/[0.06] px-4">
        <div className="flex gap-2" aria-hidden="true">
          <span className="h-[11px] w-[11px] rounded-full bg-stone" />
          <span className="h-[11px] w-[11px] rounded-full bg-stone" />
          <span className="h-[11px] w-[11px] rounded-full bg-stone" />
        </div>
        <span className="absolute left-1/2 -translate-x-1/2 whitespace-nowrap [font-family:system-ui] text-[13px] text-ash">
          Журнал звонков
        </span>
      </div>

      <div className="flex items-center justify-between px-5 pb-2 pt-4 font-mono text-[12px] text-ash">
        <span>логист · вторник</span>
        <span>до обеда</span>
      </div>

      <table className="w-full border-collapse font-mono text-[12px]">
        <thead className="sr-only">
          <tr>
            <th>Время</th>
            <th>Контакт</th>
            <th>Тема</th>
            <th>Длительность</th>
            <th>Итог</th>
          </tr>
        </thead>
        <tbody>
          {LOG.map((c) => (
            <tr key={c.time} className="border-t border-ink/[0.06]">
              <td className="w-[64px] py-2.5 pl-5 tabular-nums text-mist">{c.time}</td>
              <td className="py-2.5 pr-3 font-sans text-[13px] text-ink">{c.who}</td>
              <td className="hidden py-2.5 pr-3 text-ash sm:table-cell">{c.topic}</td>
              <td className="hidden py-2.5 pr-3 tabular-nums text-ash sm:table-cell">{c.dur}</td>
              <td className={`py-2.5 pr-5 text-right ${c.tone ?? "text-ash"}`}>{c.result}</td>
            </tr>
          ))}
          <tr className="border-t border-ink/[0.06]">
            <td colSpan={5} className="py-2.5 pl-5 text-mist">
              … ещё 39 звонков до конца дня
            </td>
          </tr>
        </tbody>
      </table>

      <div className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1 border-t border-ink/[0.08] bg-parchment px-5 py-4">
        <span className="font-mono text-[12px] text-ash">47 звонков · 3 ч 52 мин на линии</span>
        <span className="text-[14px] text-ink">
          Машин найдено: <span className="tabular-nums">1</span>
        </span>
      </div>
    </div>
  );
}
