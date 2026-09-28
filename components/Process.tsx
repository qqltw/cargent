"use client";

import { motion } from "motion/react";
import { PrimaryButton, Section, SectionHead, reveal } from "./ui";
import { useState } from "react";
import Link from "next/link";
import RangeField from "./RangeField";
import {
  BASE_MINUTES,
  BASE_PRICE,
  ENTERPRISE,
  EXTRA_MINUTE,
  MINUTES,
  VOLUME_RATES,
  TRIPS,
  clampMinutes,
  clampTrips,
  formatNumber,
  formatRate,
  minutesForTrips,
  quote,
  tripsForMinutes,
  type Plan,
} from "@/lib/pricing";

const STEPS = [
  {
    n: "01",
    when: "20 минут",
    title: "Демо-доступ",
    we: "Открываем платформу с настроенным агентом — без настройки и обязательств.",
    you: "Звоните агенту как перевозчик, пробуете поторговаться и смотрите, как он заносит карточку.",
  },
  {
    n: "02",
    when: "1 встреча",
    title: "Разбор процесса",
    we: "Вместе разбираем структуру отдела, роли, заявки и точки, где теряется время.",
    you: "Карту процесса и расчёт минут и тарифа под ваш поток рейсов.",
  },
  {
    n: "03",
    when: "2–3 дня",
    title: "Сценарии и ТЗ",
    we: "Фиксируем сценарии разговоров, коридоры ставок, интеграции и данные для передачи.",
    you: "Согласованный сценарий и договор, где записаны все условия.",
  },
  {
    n: "04",
    when: "до 7 дней",
    title: "Настройка и запуск",
    we: "Сами подключаем базу перевозчиков, ATI.SU, Битрикс24 или 1С и вашу телефонию.",
    you: "Агентов, которые работают на ваших реальных заявках.",
  },
  {
    n: "05",
    when: "постоянно",
    title: "Сопровождение",
    we: "Слушаем записи, донастраиваем сценарии и формулировки — без доплат.",
    you: "Записи всех разговоров, статусы и выгрузки для анализа.",
  },
];

const PLANS: { plan: Plan; name: string; note: string; items: string[]; cta: string }[] = [
  {
    plan: "base",
    name: "Базовый",
    note: `${formatNumber(BASE_MINUTES)} минут разговоров в пакете, дальше ${EXTRA_MINUTE}\u00a0₽ за минуту. От ${formatNumber(VOLUME_RATES[0].from)} минут в месяц — все минуты по ${formatRate(VOLUME_RATES[0].rate)}\u00a0₽.`,
    items: [
      "Мультиагентная система целиком",
      "Интеграции ATI.SU, Битрикс24, 1С",
      "Записи разговоров и аналитика",
      "Внедрение и настройка сценариев без доплат",
      "Запуск до 7 дней, оплата по счёту",
    ],
    cta: "Оставить заявку",
  },
  {
    plan: "enterprise",
    name: "Enterprise",
    note: `От ${formatNumber(ENTERPRISE.from)} минут в месяц — ${formatRate(ENTERPRISE.rate)}\u00a0₽ за минуту. Для большого потока рейсов, нескольких отделов или филиалов.`,
    items: [
      "Интеграции с вашими системами и телефонией",
      "Сценарии под каждое направление",
      "Несколько отделов и филиалов",
      "Условия и договор под ваши требования",
    ],
    cta: "Обсудить условия",
  },
];

export default function Process() {
  // Ползунки связаны: рейсы пересчитываются в минуты и обратно, ≈ 35 минут на рейс
  const [trips, setTrips] = useState(TRIPS.initial);
  const [minutes, setMinutes] = useState(minutesForTrips(TRIPS.initial));
  const q = quote(minutes);
  const volume = `trips=${trips}&minutes=${minutes}`;

  function changeTrips(n: number) {
    const t = clampTrips(n);
    setTrips(t);
    setMinutes(minutesForTrips(t));
  }

  function changeMinutes(n: number) {
    const m = clampMinutes(n);
    setMinutes(m);
    setTrips(tripsForMinutes(m));
  }

  return (
    <Section id="process">
      <SectionHead
        eyebrow="Как работаем"
        title="От первого звонка агенту до запуска — за неделю"
        lead="На каждом этапе понятно, что делаем мы и что остаётся у вас на руках."
      />

      <ol className="mt-10">
        <li className="hidden grid-cols-[220px_1fr_1fr] gap-8 pb-3 text-[13px] text-ink/70 md:grid">
          <span>Этап</span>
          <span>Что делаем</span>
          <span>Что получаете</span>
        </li>
        {STEPS.map((s, i) => (
          <motion.li
            key={s.n}
            {...reveal(i * 0.04)}
            className="grid gap-3 border-t border-stone py-6 md:grid-cols-[220px_1fr_1fr] md:gap-8"
          >
            <div>
              <span className="text-[13px] text-ink/70">
                {s.n} · {s.when}
              </span>
              <h3 className="mt-2 text-[22px] leading-[1.3] tracking-[-0.005em] text-ink">{s.title}</h3>
            </div>
            <p className="text-[16px] leading-[1.5] text-driftwood">{s.we}</p>
            <p className="text-[16px] leading-[1.5] text-ink">
              <span className="text-[13px] text-ink/70 md:hidden">получаете: </span>
              {s.you}
            </p>
          </motion.li>
        ))}
      </ol>

      <div id="pricing" className="mt-16 scroll-mt-28 md:mt-20">
        <motion.div {...reveal()} className="max-w-[720px]">
          <p className="text-[13px] text-ink/70">Стоимость</p>
          <h3 className="mt-4 text-[clamp(24px,2.4vw,30px)] leading-[1.25] tracking-[-0.015em] text-ink">
            Платите за минуты разговоров, а не за смены
          </h3>
          <p className="mt-4 text-[16px] leading-[1.5] text-driftwood">
            В подписку входит всё, что описано на сайте, отдельно ничего докупать не нужно. Укажите, сколько рейсов
            в месяц у вашей компании, — посчитаем минуты и подберём условия.
          </p>
        </motion.div>

        <div className="mt-8 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          <motion.div
            {...reveal(0.04)}
            className="flex flex-col rounded-[4px] bg-bone p-6 md:col-span-2 md:p-8 lg:col-span-1"
          >
            <p className="text-[13px] text-ink/70">Ваш объём</p>
            <p className="mt-4 text-[clamp(26px,2.4vw,32px)] leading-[1.2] tracking-[-0.02em] text-ink">
              <span className="tabular-nums">{formatNumber(trips)}</span> рейсов в&nbsp;месяц
            </p>
            <p className="mt-2 text-[16px] text-driftwood">
              ≈ <span className="tabular-nums">{formatNumber(minutes)}</span> минут разговоров*
            </p>

            <div className="mt-6 border-t border-ink/[0.08] pt-5">
              <p className="flex flex-wrap items-baseline gap-x-2 text-ink">
                <span className="text-[clamp(26px,2.4vw,32px)] leading-[1.2] tracking-[-0.02em] tabular-nums">
                  ≈ {formatNumber(q.price)}&nbsp;₽
                </span>
                <span className="text-[15px] text-driftwood">/мес</span>
              </p>
              <p className="mt-2 text-[15px] leading-[1.5] text-driftwood">
                <span className="text-ember">≈ {formatRate(q.rate)}&nbsp;₽ за минуту</span>
                {q.plan === "enterprise" ? " · тариф Enterprise" : ""}
                <br />
                <span className="tabular-nums">{q.note}</span>
              </p>
            </div>

            <div className="mt-8 flex flex-col gap-7">
              <RangeField id="trips" label="Рейсов в месяц" {...TRIPS} value={trips} onChange={changeTrips} />
              <RangeField id="minutes" label="Минут в месяц" {...MINUTES} value={minutes} onChange={changeMinutes} />
            </div>

            <p className="mt-6 text-[13px] leading-[1.6] text-ink/70">
              * ≈ 35 минут на рейс: около 20 коротких звонков на поиск машины и 3–4 контрольных в пути. Точная оценка
              зависит от направления и базы.
            </p>
            <div className="mt-auto pt-8">
              <PrimaryButton href={`/request?plan=${q.plan}&${volume}`} className="w-full justify-center py-[0.95em] text-[15px]">
                Обсудить этот объём
              </PrimaryButton>
            </div>
          </motion.div>

          {PLANS.map((p, i) => (
            <motion.div key={p.plan} {...reveal(0.08 + i * 0.04)} className="flex flex-col rounded-[4px] bg-bone p-6 md:p-8">
              <p className="text-[16px] text-ink">{p.name}</p>
              {p.plan === "base" ? (
                <p className="mt-4 flex items-baseline gap-2 text-ink">
                  <span className="text-[clamp(36px,3.4vw,44px)] leading-none tracking-[-0.025em] tabular-nums">
                    {formatNumber(BASE_PRICE)}&nbsp;₽
                  </span>
                  <span className="text-[15px] text-driftwood">/мес</span>
                </p>
              ) : (
                <p className="mt-4 text-[clamp(26px,2.4vw,32px)] leading-[1.2] tracking-[-0.02em] text-ink">
                  Просчитаем под вас всё
                </p>
              )}
              <p className="mt-4 text-[15px] leading-[1.5] text-driftwood">{p.note}</p>
              <ul className="mt-6 border-b border-ink/[0.08] text-[15px] text-ink">
                {p.items.map((item) => (
                  <li key={item} className="border-t border-ink/[0.08] py-3">
                    {item}
                  </li>
                ))}
              </ul>
              <div className="mt-auto pt-8">
                <Link
                  href={`/request?plan=${p.plan}&${volume}`}
                  className="flex w-full justify-center rounded-[4px] bg-parchment px-[1.35em] py-[0.95em] text-[15px] text-ink transition-colors duration-150 ease-standard hover:bg-linen"
                >
                  {p.cta}
                </Link>
              </div>
            </motion.div>
          ))}
        </div>

        <p className="mt-6 max-w-[720px] text-[16px] leading-[1.5] text-driftwood">
          Базовый тариф — {formatNumber(BASE_PRICE)}&nbsp;₽ в месяц: меньше, чем ещё одна ставка в штате, и&nbsp;без найма. Люди остаются с&nbsp;клиентами, звонки берут агенты.
        </p>
      </div>
    </Section>
  );
}
