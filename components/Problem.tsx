"use client";

import Image from "next/image";
import { motion } from "motion/react";
import { Section, reveal } from "./ui";

const PAINS = [
  {
    quote: "Логист весь день на телефоне, а машину на завтра так и не нашли",
    text: "Каждому перевозчику одно и то же: маршрут, груз, дата, ставка. Пока идёт девятый звонок, остальная база ждёт, а заявка горит.",
    fix: "Поиск машины",
  },
  {
    quote: "Про поломку в пути я узнаю от клиента, а не от водителя",
    text: "После погрузки контроль держится на звонках «где машина?». Форс-мажор всплывает, когда менять что-то уже поздно.",
    fix: "Контроль рейса",
  },
  {
    quote: "Взяли ещё одного логиста — через квартал снова не успеваем",
    text: "Каждый новый человек на телефоне — плюс 96 000 ₽ в месяц с налогами. А потолок возвращается вместе с ростом потока.",
    fix: "Масштаб без найма",
  },
  {
    quote: "Договорились по телефону, а через неделю никто не помнит, на какую ставку",
    text: "Итоги разговоров живут в блокнотах и мессенджерах. Записей нет, историю по перевозчику не собрать, спор не разрешить.",
    fix: "Записи и карточки",
  },
];

export default function Problem() {
  return (
    <Section id="problem">
      <div className="grid gap-12 lg:grid-cols-[4fr_8fr] lg:gap-16">
        <motion.div {...reveal()} className="lg:sticky lg:top-24 lg:self-start">
          <p className="text-[13px] text-ink/70">Узнаёте себя?</p>
          <h2 className="mt-5 max-w-[420px] text-[clamp(28px,3vw,36px)] font-normal leading-[1.2] tracking-[-0.02em] text-ink">
            Если слышите это у&nbsp;себя в&nbsp;отделе — вы по адресу
          </h2>
          <p className="mt-5 max-w-[400px] text-[18px] leading-[1.5] text-driftwood">
            Так звучит логистика, которая упирается не в&nbsp;спрос, а&nbsp;в&nbsp;телефон логиста.
          </p>
          <div className="relative mt-8 aspect-[4/3] max-w-[420px] overflow-hidden rounded-[4px] bg-ink md:mt-10">
            <motion.div
              initial={{ scale: 1.08, opacity: 0 }}
              whileInView={{ scale: 1, opacity: 1 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
              className="absolute inset-0"
            >
              <Image
                src="/photos/problem-office.jpg"
                alt="Логист говорит по телефону и записывает детали заявки в блокнот"
                fill
                sizes="(min-width: 1024px) 420px, 100vw"
                className="object-cover"
              />
            </motion.div>
          </div>
        </motion.div>

        <ul className="overflow-x-clip">
          {PAINS.map((p, i) => (
            <motion.li
              key={p.fix}
              initial={{ opacity: 0, x: 32 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.8, delay: i * 0.04, ease: [0.16, 1, 0.3, 1] }}
              className="grid gap-4 border-t border-stone py-8 first:border-t-0 first:pt-0 md:grid-cols-[1fr_180px] md:gap-8 md:py-10"
            >
              <div>
                <blockquote className="text-[clamp(22px,2.2vw,28px)] leading-[1.3] text-ink">
                  «{p.quote}»
                </blockquote>
                <p className="mt-4 max-w-[560px] text-[16px] leading-[1.5] text-driftwood">{p.text}</p>
              </div>
              <a
                href="#products"
                className="self-start text-[13px] text-ember underline-offset-4 hover:underline md:pt-2 md:text-right"
              >
                → {p.fix}
              </a>
            </motion.li>
          ))}
        </ul>
      </div>
    </Section>
  );
}
