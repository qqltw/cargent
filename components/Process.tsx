"use client";

import { motion } from "motion/react";
import { PrimaryButton, Section, SectionHead, reveal } from "./ui";
import { useScrolledX } from "@/lib/useScrolledX";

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

const PLANS = [
  { name: "Базовый", minutes: "3 000", trips: "≈ 85", price: "44 900 ₽", perMin: "15 ₽" },
  { name: "Бизнес", minutes: "5 000", trips: "≈ 140", price: "69 900 ₽", perMin: "14 ₽", popular: true },
  { name: "Про", minutes: "10 000", trips: "≈ 285", price: "129 900 ₽", perMin: "13 ₽" },
  { name: "Корпоративный", minutes: "20 000", trips: "≈ 570", price: "249 900 ₽", perMin: "12,5 ₽" },
];

const TERMS = [
  ["Внедрение", "бесплатно"],
  ["Настройка сценариев", "без доплат"],
  ["Мультиагентная система целиком", "в тарифе"],
  ["Интеграции ATI.SU, Битрикс24, 1С", "в тарифе"],
  ["Минуты сверх пакета", "15 ₽"],
  ["Запуск", "до 7 дней"],
  ["Оплата", "ежемесячно, по счёту"],
];

export default function Process() {
  const [tableRef, scrolled] = useScrolledX<HTMLDivElement>();
  // Разделитель у закреплённого столбца, пока таблица прокручена
  const pin = `sticky left-0 z-10 ${scrolled ? "shadow-[1px_0_0_rgba(38,37,30,0.1)]" : ""}`;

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

      <div id="pricing" className="mt-16 grid scroll-mt-20 gap-10 md:mt-20 lg:grid-cols-[8fr_4fr] lg:gap-16">
        <motion.div {...reveal()} className="min-w-0">
          <p className="text-[13px] text-ink/70">Стоимость</p>
          <h3 className="mt-4 text-[clamp(24px,2.4vw,30px)] leading-[1.25] tracking-[-0.015em] text-ink">
            Платите за минуты разговоров — дешевле половины логиста
          </h3>
          <p className="mt-4 max-w-[620px] text-[16px] leading-[1.5] text-driftwood">
            В подписку входит всё, что описано на сайте: мультиагентная система целиком, интеграции,
            записи разговоров и аналитика. Отдельно ничего докупать не нужно.
          </p>

          <div ref={tableRef} className="mt-8 overflow-x-auto rounded-[4px] border border-ink/[0.06] bg-bone">
            <table className="w-full min-w-[560px] border-separate border-spacing-0 text-left">
              <thead className="text-[13px] text-ink/70">
                <tr>
                  {/* Первый столбец закреплён: при прокрутке на телефоне название тарифа остаётся на месте */}
                  <th className={`${pin} bg-bone px-5 py-3 font-normal`}>Тариф</th>
                  <th className="px-3 py-3 font-normal">Минут / мес</th>
                  <th className="px-3 py-3 font-normal">Рейсов*</th>
                  <th className="px-3 py-3 font-normal">В месяц</th>
                  <th className="px-5 py-3 text-right font-normal">Минута</th>
                </tr>
              </thead>
              <tbody className="text-[15px] text-ink">
                {PLANS.map((p) => {
                  const muted = p.popular ? "text-parchment/60" : "text-driftwood";
                  return (
                  <tr
                    key={p.name}
                    className={p.popular ? "bg-ink text-parchment" : "[&>td]:border-t [&>td]:border-ink/[0.06]"}
                  >
                    <td className={`${pin} px-5 py-4 ${p.popular ? "bg-ink" : "bg-bone"}`}>
                      {p.name}
                      {p.popular && (
                        <span className="ml-2 rounded-[4px] bg-forest px-1.5 py-0.5 text-[12px] text-parchment">
                          Рекомендуем
                        </span>
                      )}
                    </td>
                    <td className={`px-3 py-4 tabular-nums ${muted}`}>{p.minutes}</td>
                    <td className={`px-3 py-4 tabular-nums ${muted}`}>{p.trips}</td>
                    <td className="px-3 py-4 tabular-nums">{p.price}</td>
                    <td className={`px-5 py-4 text-right tabular-nums ${muted}`}>{p.perMin}</td>
                  </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
          <p className="mt-4 max-w-[680px] text-[13px] leading-[1.6] text-ink/70">
            * ≈ 35 минут на рейс: около 20 коротких звонков на поиск машины и 3–4 контрольных в пути.
            Точная оценка зависит от направления и базы.
          </p>
        </motion.div>

        <motion.aside {...reveal(0.08)} className="lg:pt-[92px]">
          <p className="text-[13px] text-ink/70">Условия</p>
          <dl className="mt-3">
            {TERMS.map(([k, v]) => (
              <div key={k} className="flex items-baseline justify-between gap-4 border-t border-stone py-3 text-[15px]">
                <dt className="text-driftwood">{k}</dt>
                <dd className="text-right text-ink">{v}</dd>
              </div>
            ))}
          </dl>
          <p className="mt-6 text-[18px] leading-[1.45] text-ink">
            Базовый тариф — 44 900 ₽ против <span className="text-ember">96 000 ₽</span> за логиста в штате.
          </p>
          <div className="mt-6">
            <PrimaryButton href="/demo">Рассчитать под мой поток</PrimaryButton>
          </div>
        </motion.aside>
      </div>
    </Section>
  );
}
