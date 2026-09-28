"use client";

import Image from "next/image";
import { motion } from "motion/react";
import { PrimaryButton, Section, reveal } from "./ui";

const PAINS = [
  {
    question: "Логист весь день на телефоне, а машину на завтра так и не нашли?",
    text: "Каждому перевозчику одно и то же: маршрут, груз, дата, ставка. Десятки одинаковых звонков на одну заявку, а новые заявки ждут своей очереди.",
    fix: "Поиск машины",
  },
  {
    question: "Утром горит заявка ключевого клиента, а лучшую машину забрали, пока логист шёл по списку?",
    text: "На ATI.SU три десятка подходящих машин. Логист звонит по порядку, и пока доходит до той, что готова ехать по вашей ставке, её уже взяли. Агент набирает 20 перевозчиков одновременно и забирает лучшего.",
    fix: "20 звонков одновременно",
  },
  {
    question: "Машина сломалась, груз опаздывает, клиент кричит, а вы узнаёте об этом последним?",
    text: "Клиент звонит логисту, логист — водителю, и так по каждому рейсу, каждый день. Срыв всплывает, когда менять что-то уже поздно. Дальше штраф, претензия или клиент, который больше не звонит.",
    fix: "Контроль рейса",
  },
  {
    question: "Наняли ещё одного логиста, а через квартал снова не успеваете?",
    text: "Люди весь день на звонках, на клиентов времени не остаётся. Поток растёт, и вместе с ним возвращается потолок.",
    fix: "Масштаб без найма",
  },
  {
    question: "Договорились по телефону, а через неделю никто не помнит ставку?",
    text: "Итоги разговоров живут в блокнотах и мессенджерах. Историю по перевозчику не собрать, спор не решить.",
    fix: "Записи и карточки",
  },
];

export default function Problem() {
  return (
    <Section id="problem">
      <motion.p {...reveal()} className="text-[13px] text-ink/70">
        Узнаёте себя?
      </motion.p>

      <ul className="mt-8 overflow-x-clip md:mt-10">
        {PAINS.map((p) => (
          <motion.li
            key={p.fix}
            initial={{ opacity: 0, y: 32 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-120px" }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            className="grid gap-4 border-t border-stone py-8 md:py-10 lg:grid-cols-[7fr_5fr] lg:gap-16"
          >
            <h3 className="max-w-[640px] text-[clamp(22px,2.2vw,30px)] font-normal leading-[1.3] tracking-[-0.01em] text-ink">
              {p.question}
            </h3>
            <div className="lg:pt-1">
              <p className="text-[16px] leading-[1.5] text-driftwood">{p.text}</p>
              <a
                href="#products"
                className="mt-4 inline-block text-[13px] text-ember underline-offset-4 hover:underline"
              >
                {p.fix}
              </a>
            </div>
          </motion.li>
        ))}
      </ul>

      <motion.div
        {...reveal()}
        className="grid items-center gap-8 border-t border-stone pt-10 md:pt-14 lg:grid-cols-[5fr_7fr] lg:gap-16"
      >
        <div className="relative aspect-[4/3] overflow-hidden rounded-[4px] bg-ink">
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
              sizes="(min-width: 1024px) 480px, 100vw"
              className="object-cover"
            />
          </motion.div>
        </div>
        <div>
          <h2 className="max-w-[520px] text-[clamp(28px,3vw,40px)] font-normal leading-[1.2] tracking-[-0.02em] text-ink">
            Если хоть одно про вас — вы по&nbsp;адресу
          </h2>
          <p className="mt-5 max-w-[480px] text-[18px] leading-[1.5] text-driftwood">
            Заявок хватает, времени у&nbsp;логистов нет. Звонки берут агенты, а&nbsp;у&nbsp;людей появляется время
            на&nbsp;клиентов.
          </p>
          <PrimaryButton href="/demo" className="mt-8">
            Получить демо-доступ
          </PrimaryButton>
        </div>
      </motion.div>
    </Section>
  );
}
