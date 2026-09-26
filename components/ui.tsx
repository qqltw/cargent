"use client";

import { useEffect, useRef, type ReactNode } from "react";
import Link from "next/link";
import { animate, motion, useInView, useReducedMotion } from "motion/react";

export const reveal = (delay = 0) => ({
  initial: { opacity: 0, y: 14 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: "-80px" },
  transition: { duration: 0.8, delay, ease: [0.16, 1, 0.3, 1] as const },
});

// Число досчитывается от нуля, когда попадает в экран. На сервере и без JS сразу стоит итоговое значение.
export function CountUp({ to, duration = 1.4 }: { to: number; duration?: number }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "-40px" });
  const reduce = useReducedMotion();

  useEffect(() => {
    const el = ref.current;
    if (!el || !inView || reduce) return;
    const controls = animate(0, to, {
      duration,
      ease: [0.16, 1, 0.3, 1],
      onUpdate: (v) => {
        el.textContent = String(Math.round(v));
      },
    });
    return () => controls.stop();
  }, [inView, reduce, to, duration]);

  return (
    <span ref={ref} className="tabular-nums">
      {to}
    </span>
  );
}

export function Section({
  id,
  className = "",
  children,
}: {
  id?: string;
  className?: string;
  children: ReactNode;
}) {
  return (
    <section id={id} className={`scroll-mt-24 px-4 py-16 md:px-6 md:py-20 ${className}`}>
      <div className="mx-auto max-w-[1300px]">{children}</div>
    </section>
  );
}

export function SectionHead({
  eyebrow,
  title,
  lead,
  aside,
  dark = false,
}: {
  eyebrow: string;
  title: ReactNode;
  lead?: ReactNode;
  aside?: ReactNode;
  dark?: boolean;
}) {
  return (
    <motion.div {...reveal()} className="grid gap-6 md:grid-cols-[1fr_auto] md:items-end">
      <div>
        <p className={`text-[13px] ${dark ? "text-parchment/60" : "text-ink/70"}`}>{eyebrow}</p>
        <h2
          className={`mt-5 max-w-[760px] text-[clamp(28px,3vw,36px)] font-normal leading-[1.2] tracking-[-0.02em] ${
            dark ? "text-parchment" : "text-ink"
          }`}
        >
          {title}
        </h2>
        {lead && (
          <p className={`mt-5 max-w-[560px] text-[18px] leading-[1.5] ${dark ? "text-parchment/60" : "text-driftwood"}`}>
            {lead}
          </p>
        )}
      </div>
      {aside}
    </motion.div>
  );
}

export function WindowFrame({
  title,
  children,
  className = "",
}: {
  title: string;
  children: ReactNode;
  className?: string;
}) {
  return (
    <div className={`overflow-hidden rounded-[4px] bg-bone shadow-xl ${className}`}>
      <div className="relative flex h-10 items-center border-b border-ink/[0.06] px-4">
        <div className="flex gap-2" aria-hidden="true">
          <span className="h-[11px] w-[11px] rounded-full bg-stone" />
          <span className="h-[11px] w-[11px] rounded-full bg-stone" />
          <span className="h-[11px] w-[11px] rounded-full bg-stone" />
        </div>
        <span className="absolute left-1/2 -translate-x-1/2 whitespace-nowrap [font-family:system-ui] text-[13px] text-ash">
          {title}
        </span>
      </div>
      {children}
    </div>
  );
}

export function PrimaryButton({
  href,
  children,
  className = "",
}: {
  href: string;
  children: ReactNode;
  className?: string;
}) {
  return (
    <Link
      href={href}
      className={`${className} inline-flex items-center rounded-[4px] bg-ink px-[1.35em] py-[0.8em] text-[14px] text-parchment transition-colors duration-150 ease-standard hover:bg-ink/85`}
    >
      {children}
    </Link>
  );
}

export function SecondaryButton({ href, children }: { href: string; children: ReactNode }) {
  return (
    <Link
      href={href}
      className="inline-flex items-center gap-2 rounded-[4px] bg-linen px-[1.35em] py-[0.8em] text-[14px] text-ink transition-colors duration-150 ease-standard hover:bg-stone/70"
    >
      {children}
    </Link>
  );
}
