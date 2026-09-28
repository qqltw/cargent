"use client";

import Image from "next/image";
import { motion } from "motion/react";
import { Section, SectionHead, reveal } from "./ui";

// photo — путь в public/team; пока фото нет, в карточке стоят инициалы
const PEOPLE: { name: string; initials: string; role: string; photo?: string; quote: string }[] = [
  {
    name: "Владислав Чеботарев",
    initials: "ВЧ",
    role: "Основатель · разработка, 5+ лет",
    quote:
      "Технологии должны работать на бизнес, а не создавать ему сложности. Cargent берёт на себя рутинные звонки и переписку, чтобы специалисты занимались задачами, где нужны опыт и профессиональные решения.",
  },
  {
    name: "Александр Китайцев",
    initials: "АК",
    role: "Сооснователь · транспортная логистика, 11+ лет",
    quote:
      "Масштабирование бизнеса начинается не с увеличения нагрузки на людей, а с правильной организации процессов. Рутину нужно делегировать технологиям, а людям оставить то, в чём они незаменимы: опыт, решения и развитие бизнеса.",
  },
];

export default function Team() {
  return (
    <Section id="team">
      <SectionHead
        eyebrow="Команда"
        title="Бизнес ведут люди — мы забираем у них рутину"
        lead="Cargent делают инженер и практик транспортной логистики. Мы сами прошли через бесконечные звонки и таблицы — и автоматизируем ровно то, что мешает отделу расти."
      />

      <div className="mt-10 grid gap-4 md:grid-cols-2">
        {PEOPLE.map((p, i) => (
          <motion.figure
            key={p.name}
            {...reveal(i * 0.08)}
            className="grid gap-6 rounded-[4px] bg-bone p-6 sm:grid-cols-[160px_1fr] md:p-8 lg:grid-cols-[200px_1fr]"
          >
            <div className="relative aspect-[4/5] w-full max-w-[200px] overflow-hidden rounded-[4px] bg-linen">
              {p.photo ? (
                <Image src={p.photo} alt={p.name} fill sizes="200px" className="object-cover" />
              ) : (
                <span
                  aria-hidden="true"
                  className="absolute inset-0 flex items-center justify-center text-[40px] tracking-[-0.02em] text-ink/40"
                >
                  {p.initials}
                </span>
              )}
            </div>
            <div className="flex flex-col">
              <blockquote className="text-[17px] leading-[1.55] text-driftwood">«{p.quote}»</blockquote>
              <figcaption className="mt-auto pt-6">
                <p className="text-[18px] text-ink">{p.name}</p>
                <p className="mt-1 text-[13px] text-ink/70">{p.role}</p>
              </figcaption>
            </div>
          </motion.figure>
        ))}
      </div>
    </Section>
  );
}
