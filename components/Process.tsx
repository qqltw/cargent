"use client";

import { motion } from "motion/react";
import { PrimaryButton, Section, SectionHead, reveal } from "./ui";
import { useState } from "react";
import Link from "next/link";
import MinutesInput from "./MinutesInput";
import {
  BASE_MINUTES,
  BASE_PRICE,
  EXTRA_MINUTE,
  formatNumber,
  monthlyPrice,
  tripsFor,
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

// Что входит в Базовый тариф
const INCLUDED = [
  "Мультиагентная система целиком",
  "Интеграции ATI.SU, Битрикс24, 1С",
  "Записи разговоров и аналитика",
  "Внедрение и настройка сценариев без доплат",
  "Запуск до 7 дней, оплата по счёту",
];

export default function Process() {
  const [minutes, setMinutes] = useState(BASE_MINUTES);
  const request = `/request?minutes=${minutes}`;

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

      <div id="pricing" className="mt-16 scroll-mt-20 md:mt-20">
        <motion.div {...reveal()} className="max-w-[720px]">
          <p className="text-[13px] text-ink/70">Стоимость</p>
          <h3 className="mt-4 text-[clamp(24px,2.4vw,30px)] leading-[1.25] tracking-[-0.015em] text-ink">
            Платите за минуты разговоров — дешевле половины логиста
          </h3>
          <p className="mt-4 text-[16px] leading-[1.5] text-driftwood">
            Один тариф: в подписку входит всё, что описано на сайте. Отдельно ничего докупать не нужно — меняется только
            число минут под ваш поток рейсов.
          </p>
        </motion.div>

        <div className="mt-8 grid gap-4 lg:grid-cols-[7fr_5fr]">
          <motion.div {...reveal(0.04)} className="flex flex-col rounded-[4px] bg-bone p-6 md:p-10">
            <p className="text-[13px] text-ink/70">Ваш объём</p>
            <p className="mt-4 text-[clamp(26px,2.8vw,36px)] leading-[1.2] tracking-[-0.02em] text-ink">
              <span className="tabular-nums">{formatNumber(minutes)}</span> минут разговоров в&nbsp;месяц
            </p>
            <p className="mt-3 text-[16px] text-driftwood">
              ≈ <span className="tabular-nums">{formatNumber(tripsFor(minutes))}</span> рейсов в месяц*
            </p>

            <MinutesInput value={minutes} onChange={setMinutes} />

            <p className="mt-6 text-[13px] leading-[1.6] text-ink/70">
              * ≈ 35 минут на рейс: около 20 коротких звонков на поиск машины и 3–4 контрольных в пути. Точная оценка
              зависит от направления и базы.
            </p>
            <div className="mt-auto pt-8">
              <PrimaryButton href={request} className="w-full justify-center py-[0.95em] text-[15px]">
                Обсудить этот объём
              </PrimaryButton>
            </div>
          </motion.div>

          <motion.div {...reveal(0.08)} className="flex flex-col rounded-[4px] bg-bone p-6 md:p-10">
            <p className="text-[16px] text-ink">Базовый</p>
            <p className="mt-4 flex items-baseline gap-2 text-ink">
              <span className="text-[clamp(36px,3.6vw,48px)] leading-none tracking-[-0.025em] tabular-nums">
                {formatNumber(monthlyPrice(minutes))}&nbsp;₽
              </span>
              <span className="text-[15px] text-driftwood">/мес</span>
            </p>
            <p className="mt-4 text-[15px] leading-[1.5] text-driftwood">
              {formatNumber(BASE_PRICE)}&nbsp;₽ за пакет из {formatNumber(BASE_MINUTES)} минут, дальше{" "}
              {EXTRA_MINUTE}&nbsp;₽ за минуту. Логист в штате — <span className="text-ember">96&nbsp;000&nbsp;₽</span>.
            </p>
            <ul className="mt-6 border-b border-ink/[0.08] text-[15px] text-ink">
              {INCLUDED.map((item) => (
                <li key={item} className="border-t border-ink/[0.08] py-3">
                  {item}
                </li>
              ))}
            </ul>
            <div className="mt-auto pt-8">
              <Link
                href={request}
                className="flex w-full justify-center rounded-[4px] bg-parchment px-[1.35em] py-[0.95em] text-[15px] text-ink transition-colors duration-150 ease-standard hover:bg-linen"
              >
                Оставить заявку
              </Link>
            </div>
          </motion.div>
        </div>
      </div>
    </Section>
  );
}
