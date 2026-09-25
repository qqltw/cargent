"use client";

import { motion } from "motion/react";

const reveal = (delay = 0) => ({
  initial: { opacity: 0, y: 16 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: "-80px" },
  transition: { duration: 0.8, delay, ease: [0.16, 1, 0.3, 1] as const },
});

const DIALED = [
  { name: "Магистраль", note: "нет машины" },
  { name: "ИП Гарипов", note: "дорого, 96 000 ₽" },
  { name: "СК «Вектор»", note: "перезвонить завтра" },
];

const LOOP = ["Клиент", "Логист", "Водитель", "Логист", "Клиент"];

export default function Problem() {
  return (
    <section id="problem" className="bg-ink px-4 py-20 text-white md:px-6 md:py-32">
      <div className="mx-auto max-w-[1300px]">
        <div className="grid gap-6 md:grid-cols-[1fr_minmax(0,420px)] md:items-end">
          <motion.div {...reveal()}>
            <p className="font-mono text-[12px] text-mist">Проблема</p>
            <h2 className="mt-5 max-w-[720px] text-[clamp(32px,4.2vw,56px)] font-normal leading-[1.1] tracking-[-0.025em]">
              Объём упирается в&nbsp;телефон логиста
            </h2>
          </motion.div>
          <motion.p {...reveal(0.08)} className="font-serif text-[19px] leading-[1.45] text-mist md:text-[20px]">
            Каждая заявка превращается в десятки одинаковых звонков. Поток растёт,
            и компания упирается не в спрос, а в людей на телефоне.
          </motion.p>
        </div>

        <div className="mt-12 grid gap-2 md:mt-16 md:grid-cols-12">
          {/* Поиск машины */}
          <motion.article {...reveal(0)} className="flex flex-col rounded-[4px] bg-night p-6 md:col-span-7 md:p-8">
            <CardHead index="01" label="Поиск машины" />
            <div className="mt-8 rounded-[4px] bg-surface p-5 text-ink">
              <div className="flex flex-col items-start gap-2 sm:flex-row sm:items-baseline sm:justify-between sm:gap-3">
                <span className="text-[15px]">Заявка #3894 · Самара → Уфа</span>
                <span className="shrink-0 rounded-[4px] bg-sky px-2 py-0.5 font-mono text-[11px] text-blue">
                  ищем машину — 2-й день
                </span>
              </div>
              <div className="mt-5 flex items-center justify-between font-mono text-[11px] text-ash">
                <span>обзвонено 9 из 48</span>
                <span>39 ждут</span>
              </div>
              <div className="mt-2 h-1 overflow-hidden rounded-full bg-canvas">
                <motion.div
                  className="h-full bg-blue"
                  initial={{ width: 0 }}
                  whileInView={{ width: `${(9 / 48) * 100}%` }}
                  viewport={{ once: true }}
                  transition={{ duration: 1.2, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
                />
              </div>
              <ul className="mt-4 divide-y divide-line text-[13px]">
                {DIALED.map((c) => (
                  <li key={c.name} className="flex justify-between py-2">
                    <span>{c.name}</span>
                    <span className="text-ash">{c.note}</span>
                  </li>
                ))}
              </ul>
            </div>
            <p className="mt-6 max-w-[520px] text-[16px] leading-[1.5] text-mist">
              <span className="text-white">Каждому перевозчику одно и то же:</span> маршрут, груз,
              дата, ставка. Пока логист на девятом звонке, остальные сорок ждут.
            </p>
          </motion.article>

          {/* Цена роста */}
          <motion.article
            {...reveal(0.08)}
            className="flex flex-col justify-between rounded-[4px] bg-blue p-6 md:col-span-5 md:p-8"
          >
            <p className="font-mono text-[12px] text-white/70">Цена ещё одной пары рук</p>
            <div className="mt-16">
              <div className="text-[clamp(48px,6vw,80px)] leading-none tracking-[-0.03em]">96&nbsp;000&nbsp;₽</div>
              <p className="mt-4 max-w-[340px] text-[16px] leading-[1.5]">
                в месяц стоит новый логист в&nbsp;штате, когда растёт поток.
              </p>
              <p className="mt-6 font-mono text-[11px] leading-[1.6] text-white/60">
                Медиана 70–74 000 ₽ по РФ + страховые взносы
              </p>
            </div>
          </motion.article>

          {/* Где груз */}
          <motion.article {...reveal(0)} className="flex flex-col rounded-[4px] bg-night p-6 md:col-span-5 md:p-8">
            <CardHead index="02" label="Контроль рейса" />
            <div className="mt-10 text-[clamp(30px,3vw,40px)] leading-[1.1] tracking-[-0.02em]">«Где груз?»</div>
            <ol className="mt-8 flex flex-wrap items-center gap-x-2 gap-y-2 font-mono text-[12px]">
              {LOOP.map((who, i) => (
                <li key={i} className="flex items-center gap-2">
                  <span className="rounded-[4px] border border-white/15 px-2 py-1 text-white/80">{who}</span>
                  {i < LOOP.length - 1 && <span className="text-mist">→</span>}
                </li>
              ))}
            </ol>
            <p className="mt-auto pt-8 text-[16px] leading-[1.5] text-mist">
              После погрузки всё сначала: <span className="text-white">где машина, всё ли по графику.</span> И так
              по каждому рейсу, каждый день.
            </p>
          </motion.article>

          {/* Форс-мажоры */}
          <motion.article {...reveal(0.08)} className="flex flex-col rounded-[4px] bg-night p-6 md:col-span-7 md:p-8">
            <CardHead index="03" label="Форс-мажоры" />
            <div className="mt-8 space-y-2 font-mono text-[12px]">
              <Note time="14:02" who="водитель → логист" text="Встал на М-7 под Владимиром, пробило колесо" />
              <Note time="14:05" who="логист" text="записал в блокнот, звонок по другой заявке" muted />
              <Note time="17:40" who="клиент → логист" text="Почему машины до сих пор нет на выгрузке?" alert />
            </div>
            <p className="mt-6 max-w-[520px] text-[16px] leading-[1.5] text-mist">
              <span className="text-white">О проблеме узнают последними</span>, а итоги разговоров
              остаются в блокнотах и мессенджерах. Истории по перевозчику нет.
            </p>
          </motion.article>
        </div>

        <motion.a
          {...reveal(0.1)}
          href="#solution"
          className="group mt-10 flex items-center justify-between gap-6 border-t border-white/10 pt-6 md:mt-14"
        >
          <span className="text-[clamp(20px,2vw,26px)] tracking-[-0.012em]">
            Cargent снимает потолок, а&nbsp;не&nbsp;логиста
          </span>
          <span className="shrink-0 font-mono text-[12px] text-mist transition-colors group-hover:text-white">
            Как это работает →
          </span>
        </motion.a>
      </div>
    </section>
  );
}

function CardHead({ index, label }: { index: string; label: string }) {
  return (
    <div className="flex items-center justify-between font-mono text-[12px] text-mist">
      <span>{label}</span>
      <span>{index}</span>
    </div>
  );
}

function Note({
  time,
  who,
  text,
  muted,
  alert,
}: {
  time: string;
  who: string;
  text: string;
  muted?: boolean;
  alert?: boolean;
}) {
  return (
    <div
      className={`grid grid-cols-[44px_1fr] gap-3 rounded-[4px] px-3 py-2.5 ${
        alert ? "bg-white/[0.06] ring-1 ring-white/15" : "bg-white/[0.03]"
      }`}
    >
      <span className="tabular-nums text-mist">{time}</span>
      <span className={muted ? "text-mist" : "text-white/85"}>
        <span className="text-mist">{who}: </span>
        {text}
      </span>
    </div>
  );
}
