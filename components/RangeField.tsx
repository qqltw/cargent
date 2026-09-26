"use client";

import { useState, type CSSProperties } from "react";
import { formatNumber } from "@/lib/pricing";

type Props = {
  id: string;
  label: string;
  value: number;
  min: number;
  max: number;
  step: number;
  onChange: (n: number) => void;
};

// Число с полем для точного значения и ползунком
export default function RangeField({ id, label, value, min, max, step, onChange }: Props) {
  // Пока человек печатает, держим его текст как есть, а к шагу и границам приводим при уходе из поля
  const [draft, setDraft] = useState<string | null>(null);
  const fill = ((value - min) / (max - min)) * 100;

  function commit() {
    if (draft === null) return;
    if (draft.trim()) onChange(Number(draft.replace(/\D/g, "")));
    setDraft(null);
  }

  return (
    <div>
      <div className="flex items-center justify-between gap-4">
        <label htmlFor={id} className="text-[15px] text-driftwood">
          {label}
        </label>
        <input
          id={id}
          inputMode="numeric"
          value={draft ?? formatNumber(value)}
          onChange={(e) => setDraft(e.target.value)}
          onBlur={commit}
          onKeyDown={(e) => e.key === "Enter" && commit()}
          className="h-11 w-[120px] rounded-[4px] border border-ink/10 bg-parchment px-3.5 text-right text-[16px] tabular-nums text-ink outline-none transition-colors focus:border-ink/40"
        />
      </div>
      <input
        type="range"
        aria-label={label}
        min={min}
        max={max}
        step={step}
        value={value}
        onChange={(e) => onChange(Number(e.target.value))}
        style={{ "--fill": `${fill}%` } as CSSProperties}
        className="range mt-5 w-full"
      />
    </div>
  );
}
