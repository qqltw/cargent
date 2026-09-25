"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "motion/react";
import { onOpenCookieSettings, saveConsent } from "@/lib/consent";
import { useConsent } from "@/lib/useConsent";

// Баннер согласия на cookie. Показывается, пока человек не сделал выбор; повторно — из футера.
export default function CookieConsent() {
  const consent = useConsent();
  const pathname = usePathname();
  const [reopened, setReopened] = useState(false);
  const [details, setDetails] = useState(false);
  const [analytics, setAnalytics] = useState(false);

  useEffect(
    () =>
      onOpenCookieSettings(() => {
        setAnalytics(Boolean(consent?.analytics));
        setDetails(true);
        setReopened(true);
      }),
    [consent],
  );

  const visible = consent !== undefined && (consent === null || reopened) && !pathname.startsWith("/studio");

  function choose(value: boolean) {
    saveConsent(value);
    setReopened(false);
    setDetails(false);
  }

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          role="dialog"
          aria-live="polite"
          aria-label="Настройки cookie"
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 12 }}
          transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
          className="fixed inset-x-3 bottom-3 z-[60] print:hidden rounded-[4px] bg-bone p-5 shadow-xl sm:inset-x-auto sm:bottom-5 sm:left-5 sm:w-[440px] md:p-6"
        >
          <p className="font-mono text-[12px] text-ash">Файлы cookie</p>
          <p className="mt-3 text-[14px] leading-[1.55] text-ink">
            Мы используем необходимые cookie для работы сайта. С вашего согласия — ещё и аналитические
            (Яндекс.Метрика), чтобы понимать, какие разделы полезны. Подробнее — в{" "}
            <Link href="/cookies" className="underline underline-offset-2 hover:text-ember">
              Политике cookie
            </Link>
            .
          </p>

          {details && (
            <div className="mt-4 divide-y divide-ink/[0.08] border-y border-ink/[0.08]">
              <Toggle
                title="Необходимые"
                text="Работа сайта и форм, запоминание вашего выбора. Всегда включены."
                checked
                disabled
              />
              <Toggle
                title="Аналитические"
                text="Яндекс.Метрика: посещения, источники переходов, запись действий на сайте."
                checked={analytics}
                onChange={setAnalytics}
              />
            </div>
          )}

          <div className="mt-5 flex flex-wrap gap-2">
            {details ? (
              <button type="button" onClick={() => choose(analytics)} className={primary}>
                Сохранить выбор
              </button>
            ) : (
              <button type="button" onClick={() => choose(true)} className={primary}>
                Принять все
              </button>
            )}
            <button type="button" onClick={() => choose(false)} className={secondary}>
              Только необходимые
            </button>
            {!details && (
              <button
                type="button"
                onClick={() => setDetails(true)}
                className="px-2 py-[0.7em] text-[14px] text-ash underline-offset-4 transition-colors hover:text-ink hover:underline"
              >
                Настроить
              </button>
            )}
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

const primary =
  "rounded-[4px] bg-ink px-[1.2em] py-[0.7em] text-[14px] text-parchment transition-colors duration-150 hover:bg-ink/85";
const secondary =
  "rounded-[4px] bg-linen px-[1.2em] py-[0.7em] text-[14px] text-ink transition-colors duration-150 hover:bg-stone/70";

function Toggle({
  title,
  text,
  checked,
  disabled,
  onChange,
}: {
  title: string;
  text: string;
  checked: boolean;
  disabled?: boolean;
  onChange?: (v: boolean) => void;
}) {
  return (
    <label className={`flex items-start justify-between gap-4 py-3 ${disabled ? "" : "cursor-pointer"}`}>
      <span>
        <span className="block text-[14px] text-ink">{title}</span>
        <span className="mt-0.5 block text-[13px] leading-[1.45] text-ash">{text}</span>
      </span>
      <span className="relative mt-0.5 shrink-0">
        <input
          type="checkbox"
          className="peer sr-only"
          checked={checked}
          disabled={disabled}
          onChange={(e) => onChange?.(e.target.checked)}
        />
        <span
          aria-hidden="true"
          className="block h-5 w-9 rounded-full bg-stone transition-colors peer-checked:bg-ink peer-disabled:opacity-50 peer-focus-visible:ring-2 peer-focus-visible:ring-ink/30"
        />
        <span
          aria-hidden="true"
          className="absolute left-0.5 top-0.5 h-4 w-4 rounded-full bg-parchment transition-transform peer-checked:translate-x-4"
        />
      </span>
    </label>
  );
}
