"use client";

import { motion } from "motion/react";
import type { CaseStudy, ClientLogo } from "@/lib/content";
import LogoImage from "./LogoImage";
import { Section, SectionHead, reveal } from "./ui";

export default function Cases({ cases, logos }: { cases: CaseStudy[]; logos: ClientLogo[] }) {
  return (
    <Section id="cases" className="bg-bone">
      <SectionHead
        eyebrow="Кейсы"
        title="Что меняется, когда телефон берёт агент"
        lead="Проблема клиента, что мы сделали и что получилось — в цифрах."
      />

      <div className="mt-14 space-y-2">
        {cases.map((c, i) => (
          <motion.article
            key={c.id}
            {...reveal(i * 0.05)}
            className="grid gap-8 rounded-[4px] border border-ink/[0.06] bg-parchment p-6 md:p-8 lg:grid-cols-[3fr_6fr_3fr] lg:gap-10"
          >
            <div>
              {c.isExample && <span className="font-mono text-[11px] text-mist">пример кейса</span>}
              <h3 className="mt-2 text-[22px] leading-[1.3] tracking-[-0.005em] text-ink">{c.company}</h3>
              {c.meta && <p className="mt-2 font-mono text-[12px] leading-[1.6] text-ash">{c.meta}</p>}
            </div>

            <div className="grid gap-6 sm:grid-cols-2">
              <div>
                <p className="font-mono text-[12px] text-ash">Проблема</p>
                <p className="mt-2 text-[15px] leading-[1.5] text-driftwood">{c.problem}</p>
              </div>
              <div>
                <p className="font-mono text-[12px] text-ash">Что сделали</p>
                <p className="mt-2 text-[15px] leading-[1.5] text-ink">{c.solution}</p>
              </div>
            </div>

            <dl className="grid grid-cols-2 gap-6 border-t border-ink/[0.06] pt-6 lg:grid-cols-1 lg:border-l lg:border-t-0 lg:pl-10 lg:pt-0">
              {c.results.map((r) => (
                <div key={r.label}>
                  <dt className="text-[clamp(24px,2.4vw,32px)] leading-none tracking-[-0.02em] text-ink">{r.value}</dt>
                  <dd className="mt-2 text-[14px] leading-[1.4] text-ash">{r.label}</dd>
                </div>
              ))}
            </dl>
          </motion.article>
        ))}
      </div>

      <motion.div {...reveal()} className="mt-20">
        <p className="font-mono text-[12px] text-ash">Нам уже доверяют</p>
        <ul className="mt-5 grid grid-cols-2 gap-2 sm:grid-cols-3 lg:grid-cols-6">
          {logos.length
            ? logos.map((l) => (
                <li key={l.id} className="flex h-20 items-center justify-center rounded-[4px] bg-linen px-5">
                  {l.logo && <LogoImage logo={l.logo} alt={l.name} height={32} />}
                </li>
              ))
            : Array.from({ length: 6 }, (_, i) => (
                <li
                  key={i}
                  className="flex h-20 items-center justify-center rounded-[4px] bg-linen font-mono text-[12px] text-ink/40"
                >
                  логотип
                </li>
              ))}
        </ul>
      </motion.div>
    </Section>
  );
}
