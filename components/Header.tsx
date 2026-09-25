"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import Logo from "./Logo";

const NAV = [
  { label: "Продукт", href: "#product" },
  { label: "Решения", href: "#solutions" },
  { label: "Кейсы", href: "#cases" },
  { label: "Компания", href: "#company" },
];

export default function Header() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
  }, [open]);

  return (
    <header className="fixed inset-x-0 top-0 z-50 px-3 pt-3 md:px-6 md:pt-5">
      <div className="mx-auto max-w-[1200px] rounded-[15px] bg-anchor text-hull">
        <div className="flex h-14 items-center justify-between pl-5 pr-2 md:h-[60px] md:pl-6">
          <Link href="/" aria-label="Каргент — на главную">
            <Logo />
          </Link>

          <nav className="hidden items-center gap-8 md:flex" aria-label="Основное меню">
            {NAV.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="text-[15px] tracking-[-0.005em] text-hull/60 transition-colors hover:text-hull"
              >
                {item.label}
              </a>
            ))}
          </nav>

          <div className="hidden items-center gap-5 md:flex">
            <a href="#login" className="text-[15px] text-hull/60 transition-colors hover:text-hull">
              Войти
            </a>
            <a
              href="#demo"
              className="inline-flex h-11 items-center gap-2 rounded-full bg-buoy px-5 text-[15px] font-bold tracking-[-0.009em] text-anchor transition-opacity hover:opacity-90"
            >
              Запросить демо
              <Chevron />
            </a>
          </div>

          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
            aria-label={open ? "Закрыть меню" : "Открыть меню"}
            className="relative flex h-10 w-10 items-center justify-center md:hidden"
          >
            <span className={`absolute h-[1.5px] w-5 bg-hull transition-transform duration-300 ${open ? "rotate-45" : "-translate-y-[4px]"}`} />
            <span className={`absolute h-[1.5px] w-5 bg-hull transition-transform duration-300 ${open ? "-rotate-45" : "translate-y-[4px]"}`} />
          </button>
        </div>

        <div
          className={`grid transition-[grid-template-rows] duration-400 ease-out-expo md:hidden ${
            open ? "grid-rows-[1fr]" : "grid-rows-[0fr]"
          }`}
        >
          <div className="overflow-hidden">
            <nav className="flex flex-col px-5 pb-5" aria-label="Мобильное меню">
              {NAV.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={() => setOpen(false)}
                  className="border-t border-hull/10 py-4 text-[22px] tracking-[-0.012em]"
                >
                  {item.label}
                </a>
              ))}
              <a
                href="#demo"
                onClick={() => setOpen(false)}
                className="mt-3 flex h-12 items-center justify-center gap-2 rounded-full bg-buoy font-bold text-anchor"
              >
                Запросить демо
                <Chevron />
              </a>
            </nav>
          </div>
        </div>
      </div>
    </header>
  );
}

function Chevron() {
  return (
    <svg width="8" height="12" viewBox="0 0 8 12" aria-hidden="true">
      <path d="M1.5 1l5 5-5 5" fill="none" stroke="currentColor" strokeWidth="1.6" />
    </svg>
  );
}
