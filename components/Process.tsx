"use client";

import { motion } from "motion/react";
import { PrimaryButton, Section, SectionHead, reveal } from "./ui";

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
  ["Все три агента", "в тарифе"],
  ["Минуты сверх пакета", "15 ₽"],
  ["Запуск", "до 7 дней"],
  ["Оплата", "ежемесячно, по счёту"],
];

export default function Process() {
  return (
    <Section id="process">
      <SectionHead
        eyebrow="Как работаем"
        title="От первого звонка агенту до запуска — за неделю"
        lead="На каждом этапе понятно, что делаем мы и что остаётся у вас на руках."
      />

      <ol className="mt-14">
        <li className="hidden grid-cols-[220px_1fr_1fr] gap-8 pb-3 font-mono text-[12px] text-ash md:grid">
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
              <span className="font-mono text-[12px] text-ash">
                {s.n} · {s.when}
              </span>
              <h3 className="mt-2 text-[22px] leading-[1.3] tracking-[-0.005em] text-ink">{s.title}</h3>
            </div>
            <p className="text-[16px] leading-[1.5] text-driftwood">{s.we}</p>
            <p className="text-[16px] leading-[1.5] text-ink">
              <span className="font-mono text-[12px] text-ash md:hidden">получаете: </span>
              {s.you}
            </p>
          </motion.li>
        ))}
      </ol>

      <div id="pricing" className="mt-24 grid scroll-mt-20 gap-10 md:mt-32 lg:grid-cols-[8fr_4fr] lg:gap-16">
        <motion.div {...reveal()} className="min-w-0">
          <p className="font-mono text-[12px] text-ash">Стоимость</p>
          <h3 className="mt-4 text-[clamp(24px,2.4vw,30px)] leading-[1.25] tracking-[-0.015em] text-ink">
            Платите за минуты разговоров — дешевле половины логиста
          </h3>

          <div className="mt-8 overflow-x-auto rounded-[4px] border border-ink/[0.06] bg-bone">
            <table className="w-full min-w-[560px] border-collapse text-left">
              <thead className="font-mono text-[12px] text-ash">
                <tr>
                  <th className="px-5 py-3 font-normal">Тариф</th>
                  <th className="px-3 py-3 font-normal">Минут / мес</th>
                  <th className="px-3 py-3 font-normal">Рейсов*</th>
                  <th className="px-3 py-3 font-normal">В месяц</th>
                  <th className="px-5 py-3 text-right font-normal">Минута</th>
                </tr>
              </thead>
              <tbody className="text-[15px] text-ink">
                {PLANS.map((p) => (
                  <tr key={p.name} className={`border-t border-ink/[0.06] ${p.popular ? "bg-parchment" : ""}`}>
                    <td className="px-5 py-4">
                      {p.name}
                      {p.popular && <span className="ml-2 font-mono text-[11px] text-ember">популярный</span>}
                    </td>
                    <td className="px-3 py-4 tabular-nums text-driftwood">{p.minutes}</td>
                    <td className="px-3 py-4 tabular-nums text-driftwood">{p.trips}</td>
                    <td className="px-3 py-4 tabular-nums">{p.price}</td>
                    <td className="px-5 py-4 text-right tabular-nums text-driftwood">{p.perMin}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="mt-4 max-w-[680px] font-mono text-[12px] leading-[1.6] text-ash">
            * ≈ 35 минут на рейс: около 20 коротких звонков на поиск машины и 3–4 контрольных в пути.
            Точная оценка зависит от направления и базы.
          </p>
        </motion.div>

        <motion.aside {...reveal(0.08)} className="lg:pt-[92px]">
          <p className="font-mono text-[12px] text-ash">Условия</p>
          <dl className="mt-3">
            {TERMS.map(([k, v]) => (
              <div key={k} className="flex items-baseline justify-between gap-4 border-t border-stone py-3 text-[15px]">
                <dt className="text-driftwood">{k}</dt>
                <dd className="text-right text-ink">{v}</dd>
              </div>
            ))}
          </dl>
          <p className="mt-6 font-serif text-[19px] leading-[1.4] text-ink">
            Базовый тариф — 44 900 ₽ против <span className="text-ember">96 000 ₽</span> за логиста в штате.
          </p>
          <div className="mt-6">
            <PrimaryButton href="#contact">Рассчитать под мой поток</PrimaryButton>
          </div>
        </motion.aside>
      </div>
    </Section>
  );
}
