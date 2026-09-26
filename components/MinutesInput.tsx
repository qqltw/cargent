"use client";

import { useState } from "react";
import { MAX_MINUTES, MIN_MINUTES, MINUTES_STEP, clampMinutes, formatNumber } from "@/lib/pricing";

// Число минут в месяц: поле для точного значения и ползунок
export default function MinutesInput({ value, onChange }: { value: number; onChange: (n: number) => void }) {
  // Пока человек печатает, держим его текст как есть, а к шагу и границам приводим при уходе из поля
  const [draft, setDraft] = useState<string | null>(null);
  const fill = ((value - MIN_MINUTES) / (MAX_MINUTES - MIN_MINUTES)) * 100;

  function commit() {
    if (draft === null) return;
    const n = Number(draft.replace(/\D/g, ""));
    if (draft.trim()) onChange(clampMinutes(n));
    setDraft(null);
  }

  return (
    <div className="mt-10">
      <div className="flex items-center justify-between gap-4">
        <label htmlFor="minutes" className="text-[15px] text-driftwood">
          Минут в месяц
        </label>
        <input
          id="minutes"
          inputMode="numeric"
          value={draft ?? formatNumber(value)}
          onChange={(e) => setDraft(e.target.value)}
          onBlur={commit}
          onKeyDown={(e) => e.key === "Enter" && commit()}
          className="h-11 w-[132px] rounded-[4px] border border-ink/10 bg-parchment px-3.5 text-right text-[16px] tabular-nums text-ink outline-none transition-colors focus:border-ink/40"
        />
      </div>
      <input
        type="range"
        aria-label="Минут в месяц"
        min={MIN_MINUTES}
        max={MAX_MINUTES}
        step={MINUTES_STEP}
        value={value}
        onChange={(e) => onChange(Number(e.target.value))}
        style={{ "--fill": `${fill}%` } as React.CSSProperties}
        className="range mt-6 w-full"
      />
      <div className="mt-2 flex justify-between text-[13px] tabular-nums text-ink/70">
        <span>{formatNumber(MIN_MINUTES)}</span>
        <span>{formatNumber(MAX_MINUTES)}</span>
      </div>
    </div>
  );
}
