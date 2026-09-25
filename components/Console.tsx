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

const QUEUE = [
  { name: "ТрансЛайн", route: "Москва → Казань", status: "в разговоре", tone: "text-verdant", active: true },
  { name: "ИП Гарипов", route: "Москва → Казань", status: "нет машины", tone: "text-ash" },
  { name: "СК «Вектор»", route: "Москва → Казань", status: "перезвонить 14:30", tone: "text-amber" },
  { name: "Магистраль", route: "Самара → Уфа", status: "забронирован", tone: "text-verdant" },
  { name: "Северный путь", route: "СПб → Тверь", status: "в очереди", tone: "text-mist" },
  { name: "Логос-Авто", route: "Екб → Пермь", status: "в очереди", tone: "text-mist" },
];

const TABS = ["Звонки", "Заявки", "Перевозчики", "Отчёты"];
const STEP_MS = 1900;
const BARS = 36;

export default function Console() {
  const [step, setStep] = useState(0);
  const listRef = useRef<HTMLDivElement>(null);
  const done = step > SCRIPT.length;

  useEffect(() => {
    const id = setTimeout(
      () => setStep((s) => (s > SCRIPT.length ? 0 : s + 1)),
      done ? 5200 : step === 0 ? 1200 : STEP_MS,
    );
    return () => clearTimeout(id);
  }, [step, done]);

  useEffect(() => {
    const el = listRef.current;
    if (el) el.scrollTo({ top: el.scrollHeight, behavior: "smooth" });
  }, [step]);

  const visible = SCRIPT.slice(0, step);
  const last = visible[visible.length - 1];
  const seconds = done ? 29 : (last?.t ?? 0);
  const speaking = !done && step > 0 ? last?.who : undefined;

  return (
    <div className="overflow-hidden rounded-[4px] bg-bone shadow-xl">
      {/* window chrome */}
      <div className="relative flex h-10 items-center border-b border-ink/[0.06] px-4">
        <div className="flex gap-2" aria-hidden="true">
          <span className="h-[11px] w-[11px] rounded-full bg-stone" />
          <span className="h-[11px] w-[11px] rounded-full bg-stone" />
          <span className="h-[11px] w-[11px] rounded-full bg-stone" />
        </div>
        <span className="absolute left-1/2 hidden -translate-x-1/2 whitespace-nowrap [font-family:system-ui] sm:block text-[13px] text-ash">
          Каргент — Диспетчерская
        </span>
        <span className="ml-auto hidden font-mono text-[12px] text-ash sm:block">12 агентов на линии</span>
      </div>

      {/* tabs */}
      <div className="flex gap-6 overflow-x-auto border-b border-ink/[0.06] px-4 font-mono text-[12px]">
        {TABS.map((tab, i) => (
          <span
            key={tab}
            className={`-mb-px border-b py-2.5 whitespace-nowrap ${
              i === 0 ? "border-ink text-ink" : "border-transparent text-ash"
            }`}
          >
            {tab}
          </span>
        ))}
      </div>

      <div className="grid md:grid-cols-[1fr_300px] lg:grid-cols-[250px_1fr_300px]">
        {/* queue */}
        <aside className="hidden border-r border-ink/[0.06] lg:block">
          <div className="flex items-center justify-between px-4 pb-2 pt-4 font-mono text-[12px] text-ash">
            <span>Очередь обзвона</span>
            <span>6</span>
          </div>
          <ul>
            {QUEUE.map((q) => (
              <li
                key={q.name}
                className={`border-l-2 px-4 py-2.5 ${q.active ? "border-ink bg-parchment" : "border-transparent"}`}
              >
                <div className="flex items-baseline justify-between gap-2">
                  <span className="truncate text-[13px] text-ink">{q.name}</span>
                  <span className={`shrink-0 font-mono text-[11px] ${q.tone}`}>{q.status}</span>
                </div>
                <div className="mt-0.5 text-[12px] text-ash">{q.route}</div>
              </li>
            ))}
          </ul>
        </aside>

        {/* live call */}
        <div className="flex min-w-0 flex-col bg-parchment">
          <div className="flex items-center justify-between gap-4 border-b border-ink/[0.06] px-5 py-3.5">
            <div className="min-w-0">
              <div className="truncate text-[14px] text-ink">ТрансЛайн · Ирина К.</div>
              <div className="font-mono text-[12px] text-ash">исходящий · агент №07</div>
            </div>
            <div className="flex items-center gap-2 font-mono text-[12px] tabular-nums text-ink">
              <span className={`h-1.5 w-1.5 rounded-full ${done ? "bg-stone" : "bg-verdant"}`} />
              00:{String(seconds).padStart(2, "0")}
            </div>
          </div>

          <div className="flex h-10 items-center gap-[3px] px-5 pt-3" aria-hidden="true">
            {Array.from({ length: BARS }).map((_, i) => (
              <span
                key={i}
                className={`h-full flex-1 origin-center rounded-[1px] transition-colors duration-500 ${
                  speaking === "agent" ? "bg-ink" : speaking === "carrier" ? "bg-driftwood" : "bg-stone"
                }`}
                style={{
                  animation: speaking ? `wave ${0.7 + ((i * 37) % 9) / 10}s ease-in-out ${(i % 7) * -0.13}s infinite` : "none",
                  transform: speaking ? undefined : "scaleY(0.12)",
                }}
              />
            ))}
          </div>

          <div
            ref={listRef}
            className="h-[300px] space-y-3.5 overflow-hidden px-5 py-5 [mask-image:linear-gradient(to_bottom,transparent,black_16%,black)]"
            aria-live="polite"
          >
            <AnimatePresence initial={false}>
              {visible.map((line) => (
                <motion.div
                  key={line.t}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
                  className="grid grid-cols-[40px_1fr] gap-3"
                >
                  <span className="pt-[3px] font-mono text-[11px] tabular-nums text-mist">
                    00:{String(line.t).padStart(2, "0")}
                  </span>
                  <p className="text-[14px] leading-[1.5]">
                    <span className={`mr-2 font-mono text-[11px] ${line.who === "agent" ? "text-verdant" : "text-ash"}`}>
                      {line.who === "agent" ? "агент" : "перевозчик"}
                    </span>
                    <span className={line.who === "agent" ? "text-ink" : "text-driftwood"}>{line.text}</span>
                  </p>
                </motion.div>
              ))}
            </AnimatePresence>
          </div>
        </div>

        {/* load card */}
        <div className="border-t border-ink/[0.06] p-4 md:border-l md:border-t-0">
          <div className="flex items-baseline justify-between font-mono text-[12px] text-ash">
            <span>Заявка № 4821</span>
            <span>TMS</span>
          </div>
          <div className="mt-3 text-[22px] leading-[1.3] tracking-[-0.005em] text-ink">Москва → Казань</div>

          <dl className="mt-4 divide-y divide-ink/[0.06] border-y border-ink/[0.06] text-[13px]">
            {[
              ["Расстояние", "820 км"],
              ["Кузов", "тент, 20 т"],
              ["Погрузка", "завтра, 9:00"],
              ["Лимит ставки", "84 000 ₽"],
            ].map(([k, v]) => (
              <div key={k} className="flex justify-between py-2">
                <dt className="text-ash">{k}</dt>
                <dd className="tabular-nums text-ink">{v}</dd>
              </div>
            ))}
          </dl>

          <div className="mt-4 rounded-[4px] border border-ink/[0.08] bg-parchment p-3">
            <AnimatePresence mode="wait">
              {done ? (
                <motion.div
                  key="done"
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
                >
                  <div className="flex items-baseline justify-between">
                    <span className="font-mono text-[12px] text-verdant">согласовано</span>
                    <span className="text-[18px] tabular-nums text-ink">82 000 ₽</span>
                  </div>
                  <div className="mt-1 font-mono text-[11px] text-ash">экономия 4 000 ₽ к запросу</div>
                  <span className="mt-3 flex items-center justify-center rounded-[4px] border border-forest bg-forest px-3 py-1.5 text-[13px] text-parchment">
                    Бронь отправлена в TMS
                  </span>
                </motion.div>
              ) : (
                <motion.div
                  key="pending"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                >
                  <div className="flex items-baseline justify-between">
                    <span className="font-mono text-[12px] text-amber">
                      торг<span className="ml-0.5 animate-[blink_1s_steps(1)_infinite]">_</span>
                    </span>
                    <span className="text-[18px] tabular-nums text-mist">— ₽</span>
                  </div>
                  <div className="mt-1 font-mono text-[11px] text-ash">цель ≤ 84 000 ₽</div>
                  <span className="mt-3 flex items-center justify-center rounded-[4px] bg-amber px-3 py-1.5 text-[13px] text-parchment">
                    Агент ведёт переговоры
                  </span>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>
    </div>
  );
}
