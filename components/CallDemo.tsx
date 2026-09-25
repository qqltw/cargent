"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "motion/react";

type Line = { t: number; who: "agent" | "carrier"; text: string };

const SCRIPT: Line[] = [
  { t: 2, who: "agent", text: "Добрый день! Каргент, по заявке Москва → Казань: 20 т, тент, погрузка завтра в 9:00. Машина свободна?" },
  { t: 9, who: "carrier", text: "Есть машина. Какая ставка?" },
  { t: 12, who: "agent", text: "78 000 ₽, оплата через 5 банковских дней." },
  { t: 17, who: "carrier", text: "Давайте 86, там платная трасса." },
  { t: 21, who: "agent", text: "Могу 82 000 ₽ с учётом платных дорог. Бронируем?" },
  { t: 26, who: "carrier", text: "Договорились." },
];

const STEP_MS = 1900;
const BARS = 28;

export default function CallDemo() {
  const [step, setStep] = useState(0);
  const listRef = useRef<HTMLDivElement>(null);
  const done = step > SCRIPT.length;

  useEffect(() => {
    const id = setTimeout(
      () => setStep((s) => (s > SCRIPT.length ? 0 : s + 1)),
      done ? 5200 : step === 0 ? 900 : STEP_MS,
    );
    return () => clearTimeout(id);
  }, [step, done]);

  useEffect(() => {
    const el = listRef.current;
    if (el) el.scrollTo({ top: el.scrollHeight, behavior: "smooth" });
  }, [step]);

  const visible = SCRIPT.slice(0, step);
  const last = visible[visible.length - 1];
  const seconds = done ? 29 : last?.t ?? 0;
  const speaking = !done && step > 0 ? last?.who : undefined;

  return (
    <div className="relative w-full overflow-hidden rounded-2xl border border-hull/10 bg-[#0b1f31] text-hull shadow-[0_40px_120px_-40px_rgba(0,0,0,0.8)]">
      {/* call header */}
      <div className="flex items-center justify-between border-b border-hull/10 px-5 py-4">
        <div className="flex items-center gap-3">
          <span className="relative flex h-2 w-2">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-deck opacity-60" />
            <span className="relative inline-flex h-2 w-2 rounded-full bg-deck" />
          </span>
          <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-hull/60">
            Исходящий · Агент №07
          </span>
        </div>
        <span className="font-mono text-[12px] tabular-nums text-hull/60">
          00:{String(seconds).padStart(2, "0")}
        </span>
      </div>

      {/* route */}
      <div className="grid grid-cols-[1fr_auto_1fr] items-center gap-3 px-5 pt-5 font-mono text-[11px] uppercase tracking-[0.12em] text-hull/45">
        <div>
          <div className="text-hull/40">Откуда</div>
          <div className="mt-1 text-[13px] tracking-[0.04em] text-hull">Москва</div>
        </div>
        <div className="flex items-center gap-1 text-rust">
          <span className="h-px w-8 bg-rust/60" />
          <span>820 км</span>
          <span className="h-px w-8 bg-rust/60" />
        </div>
        <div className="text-right">
          <div className="text-hull/40">Куда</div>
          <div className="mt-1 text-[13px] tracking-[0.04em] text-hull">Казань</div>
        </div>
      </div>

      {/* waveform */}
      <div className="flex h-12 items-center gap-[3px] px-5 pt-4" aria-hidden="true">
        {Array.from({ length: BARS }).map((_, i) => (
          <span
            key={i}
            className={`h-full flex-1 origin-center rounded-full transition-colors duration-500 ${
              speaking === "agent" ? "bg-buoy" : speaking === "carrier" ? "bg-hull/50" : "bg-hull/15"
            }`}
            style={{
              animation: speaking ? `wave ${0.7 + ((i * 37) % 9) / 10}s ease-in-out ${(i % 7) * -0.13}s infinite` : "none",
              transform: speaking ? undefined : "scaleY(0.12)",
            }}
          />
        ))}
      </div>

      {/* transcript */}
      <div
        ref={listRef}
        className="relative h-[248px] space-y-3 overflow-hidden px-5 py-4 [mask-image:linear-gradient(to_bottom,transparent,black_18%,black)]"
        aria-live="polite"
      >
        <AnimatePresence initial={false}>
          {visible.map((line) => (
            <motion.div
              key={line.t}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
              className="grid grid-cols-[44px_1fr] gap-3"
            >
              <span className="pt-[3px] font-mono text-[11px] tabular-nums text-hull/35">
                00:{String(line.t).padStart(2, "0")}
              </span>
              <p className="text-[14.5px] leading-[1.45]">
                <span className={`mr-2 font-mono text-[10.5px] uppercase tracking-[0.12em] ${line.who === "agent" ? "text-buoy" : "text-hull/50"}`}>
                  {line.who === "agent" ? "Агент" : "Перевозчик"}
                </span>
                <span className={line.who === "agent" ? "text-hull" : "text-hull/70"}>{line.text}</span>
              </p>
            </motion.div>
          ))}
        </AnimatePresence>
      </div>

      {/* result */}
      <div className="border-t border-hull/10 p-3">
        <AnimatePresence mode="wait">
          {done ? (
            <motion.div
              key="done"
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
              className="flex items-center justify-between gap-3 rounded-xl bg-deck px-4 py-3 text-anchor"
            >
              <div>
                <div className="text-[14px] font-semibold">Машина забронирована</div>
                <div className="font-mono text-[11px] text-anchor/70">А 123 ВС 116 · заявка ушла в TMS</div>
              </div>
              <div className="shrink-0 whitespace-nowrap text-right font-mono text-[15px] font-medium tabular-nums">82 000 ₽</div>
            </motion.div>
          ) : (
            <motion.div
              key="pending"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="flex items-center justify-between rounded-xl bg-hull/5 px-4 py-3"
            >
              <div className="font-mono text-[11px] uppercase tracking-[0.12em] text-hull/50">
                Согласование ставки<span className="ml-0.5 animate-[blink_1s_steps(1)_infinite]">_</span>
              </div>
              <div className="font-mono text-[12px] tabular-nums text-hull/40">цель ≤ 84 000 ₽</div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
