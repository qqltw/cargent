"use client";

import { motion } from "motion/react";
import Topography from "./Topography";
import { PrimaryButton, reveal } from "./ui";

// Маршрут в правой части блока: от старта через рельеф к точке назначения
const ROUTE = "M 70 430 C 200 430 160 320 290 305 S 450 240 380 170 S 420 100 530 92";
const START = { x: 70, y: 430 };
const END = { x: 530, y: 92 };
const ease = [0.16, 1, 0.3, 1] as const;

// Финальный призыв перед подвалом — одинаковый на главной и внутренних страницах
export default function CtaBanner() {
  return (
    <section id="contact" className="scroll-mt-16 px-4 pb-16 md:px-6 md:pb-20 print:hidden">
      <motion.div
        {...reveal()}
        className="relative mx-auto flex min-h-[420px] max-w-[1300px] items-center overflow-hidden rounded-[4px] bg-bone md:min-h-[520px]"
      >
        <Topography className="[mask-image:linear-gradient(to_right,transparent_30%,black_75%)]" />

        <svg
          aria-hidden="true"
          viewBox="0 0 600 520"
          className="pointer-events-none absolute inset-y-0 right-0 hidden h-full w-[55%] md:block"
        >
          <motion.path
            d={ROUTE}
            fill="none"
            stroke="var(--color-ink)"
            strokeWidth="2"
            strokeLinecap="round"
            initial={{ pathLength: 0 }}
            whileInView={{ pathLength: 1 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 2.2, delay: 0.2, ease }}
          />
          <circle cx={START.x} cy={START.y} r="5" fill="var(--color-ink)" />
          <circle cx={START.x} cy={START.y} r="11" fill="none" stroke="var(--color-ink)" strokeOpacity="0.2" />
          <motion.g
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.5, delay: 2.2 }}
          >
            <motion.circle
              cx={END.x}
              cy={END.y}
              r="9"
              fill="none"
              stroke="var(--color-ember)"
              strokeWidth="1.5"
              animate={{ r: [9, 24], opacity: [0.6, 0] }}
              transition={{ duration: 1.8, delay: 2.7, repeat: Infinity, ease: "easeOut" }}
            />
            <circle cx={END.x} cy={END.y} r="7" fill="var(--color-parchment)" stroke="var(--color-ember)" strokeWidth="2" />
          </motion.g>
        </svg>

        <div className="relative px-6 py-16 sm:px-10 md:px-20">
          <h2 className="max-w-[680px] text-[clamp(34px,4.2vw,58px)] font-normal leading-[1.08] tracking-[-0.03em] text-ink">
            Усильте отдел логистики командой <span className="whitespace-nowrap">AI-агентов</span>
          </h2>
          <div className="mt-10">
            <PrimaryButton href="/demo">Получить демо-доступ</PrimaryButton>
          </div>
        </div>
      </motion.div>
    </section>
  );
}
