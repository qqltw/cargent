"use client";

import { useState } from "react";
import { motion } from "motion/react";
import { PrimaryButton, Section, SectionHead, reveal } from "./ui";

const FAQ = [
  {
    q: "Перевозчики поймут, что говорят с роботом?",
    a: "Лучше проверить самому: в демо-доступе вы звоните агенту как перевозчик и слышите, как он звучит, отвечает на вопросы и торгуется.",
  },
  {
    q: "Что, если перевозчик просит больше коридора?",
    a: "Агент не выходит за границы ставки, которые задала компания. Он фиксирует запрос перевозчика и возвращает логисту — решение остаётся за человеком.",
  },
  {
    q: "У нас нестандартные грузы и свои правила. Справится?",
    a: "Сценарий разговора настраиваем под ваш процесс: типы кузова, негабарит, температурный режим, документы. Донастройка сценариев входит в тариф.",
  },
  {
    q: "С какими системами работает?",
    a: "ATI.SU, Битрикс24 и 1С — уже работают. Ещё 20 интеграций в разработке. Если нужна другая система, разработаем интеграцию под вас.",
  },
  {
    q: "Нужна ли своя телефония?",
    a: "Агент звонит через вашу телефонию. Число одновременных разговоров ограничено только её возможностями — обычно 20+ звонков сразу.",
  },
  {
    q: "Где хранятся записи разговоров?",
    a: "Все записи и итоги звонков — на платформе. Их можно слушать, скачивать и выгружать для анализа.",
  },
  {
    q: "Сколько стоит запуск?",
    a: "Внедрение бесплатно. Вся мультиагентная система и интеграции входят в подписку — вы платите только за минуты разговоров, от 44 900 ₽ в месяц. Условия фиксируются в договоре.",
  },
];

export default function Faq() {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <Section id="faq" className="bg-bone">
      <div className="grid gap-12 lg:grid-cols-[5fr_7fr] lg:gap-16">
        <div className="lg:sticky lg:top-24 lg:self-start">
          <SectionHead
            eyebrow="Вопросы"
            title="Если ваша ситуация нестандартная"
            lead="Короткие ответы на то, что спрашивают чаще всего перед запуском."
          />

          <motion.div {...reveal(0.1)} className="mt-10 rounded-[4px] border border-ink/[0.06] bg-parchment p-6">
            <p className="text-[13px] text-ember">Бесплатно</p>
            <h3 className="mt-3 text-[22px] leading-[1.3] tracking-[-0.005em] text-ink">
              Демо-доступ и разбор вашего процесса
            </h3>
            <p className="mt-3 text-[15px] leading-[1.5] text-driftwood">
              20 минут на платформе: позвоните агенту как перевозчик и поторгуйтесь. Затем разберём ваш
              процесс и посчитаем, сколько минут и какой тариф нужны под ваш поток.
            </p>
            <div className="mt-6">
              <PrimaryButton href="/demo">Попробовать бесплатно</PrimaryButton>
            </div>
          </motion.div>
        </div>

        <motion.ul {...reveal(0.05)}>
          {FAQ.map((f, i) => {
            const isOpen = open === i;
            return (
              <li key={f.q} className="border-t border-stone last:border-b">
                <button
                  type="button"
                  aria-expanded={isOpen}
                  onClick={() => setOpen(isOpen ? null : i)}
                  className="flex w-full items-center justify-between gap-6 py-5 text-left text-[18px] leading-[1.35] tracking-[-0.005em] text-ink"
                >
                  {f.q}
                  <span
                    aria-hidden="true"
                    className={`shrink-0 text-[16px] text-ink/70 transition-transform duration-200 ${isOpen ? "rotate-45" : ""}`}
                  >
                    +
                  </span>
                </button>
                <div
                  className={`grid transition-[grid-template-rows] duration-300 ease-out-expo ${
                    isOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]"
                  }`}
                >
                  <div className="overflow-hidden">
                    <p className="max-w-[620px] pb-6 text-[18px] leading-[1.45] text-driftwood">{f.a}</p>
                  </div>
                </div>
              </li>
            );
          })}
        </motion.ul>
      </div>
    </Section>
  );
}
