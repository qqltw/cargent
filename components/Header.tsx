"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useLenis } from "lenis/react";
import Logo from "./Logo";

const NAV = [
  { label: "Продукты", href: "/#products" },
  { label: "Интеграции", href: "/#integrations" },
  { label: "Как работаем", href: "/#process" },
  { label: "Тарифы", href: "/#pricing" },
  { label: "Вопросы", href: "/#faq" },
];

// Полоса над шапкой: видна только вверху страницы, при прокрутке и в открытом меню сворачивается
const ANNOUNCE = {
  text: "Cargent в активном поиске партнёров",
  link: "Обсудить партнёрство",
  href: "https://t.me/vladislav_chebotarev",
};

// Кнопка «Войти» в платформу — временно скрыта, вернуть: true
const SHOW_LOGIN = false;

export default function Header() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  const lenis = useLenis();

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    // Плавная прокрутка тоже должна стоять, пока открыто меню
    if (open) lenis?.stop();
    else lenis?.start();
  }, [open, lenis]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-colors duration-150 ease-standard ${
        scrolled || open ? "bg-parchment/90 backdrop-blur-md" : "bg-transparent"
      }`}
    >
      <div
        className={`grid bg-ink transition-[grid-template-rows] duration-300 ease-out-expo ${
          scrolled || open ? "grid-rows-[0fr]" : "grid-rows-[1fr]"
        }`}
      >
        <div className="overflow-hidden">
          <a
            href={ANNOUNCE.href}
            target="_blank"
            rel="noreferrer"
            tabIndex={scrolled || open ? -1 : undefined}
            className="group flex h-9 items-center justify-center gap-x-3 px-4 text-[13px] text-parchment/70"
          >
            <span className="truncate">{ANNOUNCE.text}</span>
            <span className="shrink-0 text-parchment underline underline-offset-4 transition-colors group-hover:text-parchment/70">
              <span className="sm:hidden">Обсудить</span>
              <span className="hidden sm:inline">{ANNOUNCE.link}</span>
            </span>
          </a>
        </div>
      </div>

      <div className="px-4 md:px-6">
      <div className="relative mx-auto flex h-[52px] max-w-[1300px] items-center justify-between">
        <Link href="/" aria-label="Cargent — на главную" className="text-ink">
          <Logo className="h-[17px] w-auto" />
        </Link>

        <nav className="absolute left-1/2 hidden -translate-x-1/2 items-center gap-7 lg:flex" aria-label="Основное меню">
          {NAV.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="text-[14px] text-ink transition-colors duration-150 ease-standard hover:text-ink/60"
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="hidden items-center gap-5 lg:flex">
          {SHOW_LOGIN && (
            <a href="https://app.cargent.su" className="text-[14px] text-ink/60 transition-colors duration-150 hover:text-ink">
              Войти
            </a>
          )}
          <Link
            href="/demo"
            className="inline-flex min-w-[200px] items-center justify-center rounded-[4px] bg-ink px-[1.2em] py-[0.62em] text-[14px] text-parchment transition-colors duration-150 ease-standard hover:bg-ink/85"
          >
            Получить демо-доступ
          </Link>
        </div>

        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          aria-expanded={open}
          aria-label={open ? "Закрыть меню" : "Открыть меню"}
          className="relative -mr-2 flex h-10 w-10 items-center justify-center lg:hidden"
        >
          <span className={`absolute h-px w-[18px] bg-ink transition-transform duration-300 ${open ? "rotate-45" : "-translate-y-[3.5px]"}`} />
          <span className={`absolute h-px w-[18px] bg-ink transition-transform duration-300 ${open ? "-rotate-45" : "translate-y-[3.5px]"}`} />
        </button>
      </div>
      </div>

      <div
        className={`grid transition-[grid-template-rows] duration-300 ease-out-expo lg:hidden ${
          open ? "grid-rows-[1fr]" : "grid-rows-[0fr]"
        }`}
      >
        <div className="overflow-hidden">
          <nav className="flex h-[calc(100dvh-52px)] flex-col px-4 pb-8" aria-label="Мобильное меню">
            {NAV.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setOpen(false)}
                className="border-b border-ink/10 py-4 text-[26px] tracking-[-0.012em]"
              >
                {item.label}
              </Link>
            ))}
            <div className={`mt-auto grid gap-2 ${SHOW_LOGIN ? "grid-cols-2" : ""}`}>
              {SHOW_LOGIN && (
                <a
                  href="https://app.cargent.su"
                  onClick={() => setOpen(false)}
                  className="flex h-11 items-center justify-center rounded-[4px] bg-linen text-[14px]"
                >
                  Войти
                </a>
              )}
              <Link
                href="/demo"
                onClick={() => setOpen(false)}
                className="flex h-11 items-center justify-center rounded-[4px] bg-ink text-[14px] text-parchment"
              >
                Получить демо-доступ
              </Link>
            </div>
          </nav>
        </div>
      </div>
    </header>
  );
}
