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
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
  }, [open]);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 text-hull transition-colors duration-300 ${
        scrolled || open
          ? "border-b border-hull/10 bg-anchor/85 backdrop-blur-md"
          : "border-b border-transparent"
      }`}
    >
      <div className="mx-auto flex h-16 max-w-[1320px] items-center justify-between px-5 md:px-8">
        <Link href="/" aria-label="Каргент — на главную" className="text-hull">
          <Logo />
        </Link>

        <nav className="hidden items-center gap-1 md:flex" aria-label="Основное меню">
          {NAV.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="rounded-full px-4 py-2 text-[15px] text-hull/70 transition-colors hover:text-hull"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="hidden items-center gap-2 md:flex">
          <a href="#login" className="px-3 py-2 text-[15px] text-hull/70 transition-colors hover:text-hull">
            Войти
          </a>
          <a
            href="#demo"
            className="group inline-flex h-10 items-center gap-2 rounded-full bg-buoy pl-5 pr-4 text-[15px] font-medium text-anchor transition-colors hover:bg-hull"
          >
            Запросить демо
            <Arrow />
          </a>
        </div>

        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          aria-expanded={open}
          aria-label={open ? "Закрыть меню" : "Открыть меню"}
          className="relative -mr-2 flex h-10 w-10 items-center justify-center md:hidden"
        >
          <span
            className={`absolute h-[1.5px] w-5 bg-hull transition-transform duration-300 ${
              open ? "rotate-45" : "-translate-y-[4px]"
            }`}
          />
          <span
            className={`absolute h-[1.5px] w-5 bg-hull transition-transform duration-300 ${
              open ? "-rotate-45" : "translate-y-[4px]"
            }`}
          />
        </button>
      </div>

      <div
        className={`fixed inset-x-0 bottom-0 top-16 bg-anchor px-5 pb-8 pt-6 transition-opacity duration-300 md:hidden ${
          open ? "opacity-100" : "pointer-events-none opacity-0"
        }`}
      >
        <nav className="flex flex-col" aria-label="Мобильное меню">
          {NAV.map((item) => (
            <a
              key={item.href}
              href={item.href}
              onClick={() => setOpen(false)}
              className="border-b border-hull/10 py-5 text-3xl font-medium tracking-[-0.03em]"
            >
              {item.label}
            </a>
          ))}
        </nav>
        <div className="mt-8 flex flex-col gap-3">
          <a
            href="#demo"
            onClick={() => setOpen(false)}
            className="flex h-12 items-center justify-center rounded-full bg-buoy font-medium text-anchor"
          >
            Запросить демо
          </a>
          <a href="#login" className="flex h-12 items-center justify-center rounded-full border border-hull/20">
            Войти
          </a>
        </div>
      </div>
    </header>
  );
}

function Arrow() {
  return (
    <svg
      width="14"
      height="14"
      viewBox="0 0 14 14"
      aria-hidden="true"
      className="transition-transform duration-300 ease-out-expo group-hover:translate-x-0.5"
    >
      <path d="M1 7h11M8 3l4 4-4 4" fill="none" stroke="currentColor" strokeWidth="1.5" />
    </svg>
  );
}
