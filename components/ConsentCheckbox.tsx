"use client";

import Link from "next/link";

// Отдельное согласие на обработку персональных данных (152-ФЗ): не отмечено по умолчанию
export default function ConsentCheckbox({
  checked,
  onChange,
  error,
}: {
  checked: boolean;
  onChange: (v: boolean) => void;
  error?: string;
}) {
  return (
    <div>
      <label className="flex cursor-pointer items-start gap-3">
        <span className="relative mt-[2px] shrink-0">
          <input
            type="checkbox"
            name="consent"
            checked={checked}
            onChange={(e) => onChange(e.target.checked)}
            aria-invalid={!!error}
            className="peer sr-only"
          />
          <span
            aria-hidden="true"
            className={`flex h-[18px] w-[18px] items-center justify-center rounded-[4px] border transition-colors peer-checked:border-ink peer-checked:bg-ink peer-focus-visible:ring-2 peer-focus-visible:ring-ink/30 ${
              error ? "border-crimson" : "border-ink/30"
            }`}
          />
          <svg
            aria-hidden="true"
            viewBox="0 0 12 12"
            className="pointer-events-none absolute left-[3px] top-[3px] h-3 w-3 text-parchment opacity-0 peer-checked:opacity-100"
          >
            <path d="M2 6.5l2.5 2.5L10 3.5" fill="none" stroke="currentColor" strokeWidth="1.6" />
          </svg>
        </span>
        <span className="text-[13px] leading-[1.5] text-ash">
          Я даю{" "}
          <Link href="/consent" target="_blank" className="text-ink underline underline-offset-2 hover:text-ember">
            согласие на обработку персональных данных
          </Link>{" "}
          и ознакомлен(а) с{" "}
          <Link href="/privacy" target="_blank" className="text-ink underline underline-offset-2 hover:text-ember">
            Политикой конфиденциальности
          </Link>
        </span>
      </label>
      {error && <p className="mt-1.5 pl-[30px] text-[13px] text-crimson">{error}</p>}
    </div>
  );
}
