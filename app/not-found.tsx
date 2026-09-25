import type { Metadata } from "next";
import Link from "next/link";
import Footer from "@/components/Footer";
import Header from "@/components/Header";
import NotFoundRoad from "@/components/NotFoundRoad";
import { PrimaryButton, SecondaryButton } from "@/components/ui";

export const metadata: Metadata = {
  title: "Страница не найдена — Cargent",
};

const LINKS = [
  { label: "Продукты", href: "/#products", note: "мультиагентная система для логистики" },
  { label: "Как работаем", href: "/#process", note: "от демо до запуска за неделю" },
  { label: "Тарифы", href: "/#pricing", note: "от 44 900 ₽ в месяц" },
  { label: "Блог", href: "/blog", note: "статьи о логистике и AI" },
];

export default function NotFound() {
  return (
    <>
      <Header />
      <main className="px-4 pb-24 pt-[120px] md:px-6 md:pb-32 md:pt-[160px]">
        <div className="mx-auto grid max-w-[1300px] gap-14 lg:grid-cols-[7fr_5fr] lg:items-start lg:gap-20">
          <div>
            <p className="font-mono text-[12px] text-ash">Ошибка 404</p>
            <p aria-hidden="true" className="mt-4 text-[clamp(96px,16vw,208px)] leading-[0.9] tracking-[-0.05em] text-ink">
              404
            </p>
            <h1 className="mt-8 max-w-[620px] text-[clamp(30px,3.6vw,44px)] font-normal leading-[1.15] tracking-[-0.025em] text-ink">
              Такой страницы нет — <span className="text-ember">но машину мы найдём</span>
            </h1>
            <p className="mt-5 max-w-[520px] text-[18px] leading-[1.5] text-driftwood">
              Возможно, ссылка устарела или в адресе опечатка. Вернитесь на главную или выберите раздел ниже.
            </p>
            <div className="mt-9 flex flex-wrap gap-2">
              <PrimaryButton href="/">На главную</PrimaryButton>
              <SecondaryButton href="/demo">
                Получить демо-доступ <span aria-hidden="true">→</span>
              </SecondaryButton>
            </div>

            <div className="mx-auto mt-12 w-full max-w-[340px] lg:hidden">
              <NotFoundRoad />
            </div>

            <nav aria-label="Разделы сайта" className="mt-12 max-w-[620px] lg:mt-16">
              <p className="font-mono text-[12px] text-ash">Куда можно пойти</p>
              <ul className="mt-3">
                {LINKS.map((l) => (
                  <li key={l.href} className="border-t border-stone last:border-b">
                    <Link
                      href={l.href}
                      className="group flex items-baseline justify-between gap-6 py-4 transition-colors duration-150"
                    >
                      <span className="text-[18px] tracking-[-0.005em] text-ink group-hover:text-ember">{l.label}</span>
                      <span className="text-right text-[14px] text-ash">
                        {l.note} <span aria-hidden="true">→</span>
                      </span>
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          </div>

          <div className="hidden lg:block lg:pt-[40px]">
            <NotFoundRoad />
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
