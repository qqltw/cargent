"use client";

import { usePathname } from "next/navigation";
import { WindowFrame } from "./ui";

// Карточка «трекинга» для страницы 404: показывает адрес, который не нашёлся
export default function NotFoundRoute() {
  const pathname = usePathname();
  const path = decodeURIComponent(pathname || "/");

  return (
    <WindowFrame title="Трекинг">
      <div className="p-6">
        <div className="flex items-baseline justify-between gap-4 font-mono text-[12px] text-ash">
          <span>Заявка № 404</span>
          <span className="text-crimson">адрес не найден</span>
        </div>

        <div className="mt-8 grid grid-cols-[auto_1fr_auto] items-center gap-3">
          <span className="h-[9px] w-[9px] rounded-full bg-ink" />
          <span className="h-px bg-stone" />
          <span className="h-[9px] w-[9px] rounded-full border border-crimson" />
        </div>
        <div className="mt-3 flex items-start justify-between gap-6 text-[14px]">
          <div>
            <p className="font-mono text-[11px] text-ash">Откуда</p>
            <p className="mt-1 text-ink">cargent.ru</p>
          </div>
          <div className="min-w-0 text-right">
            <p className="font-mono text-[11px] text-ash">Куда</p>
            <p className="mt-1 truncate text-ink" title={path}>
              {path}
            </p>
          </div>
        </div>

        <dl className="mt-8 divide-y divide-ink/[0.06] border-y border-ink/[0.06] text-[13px]">
          {[
            ["Статус", "маршрут не существует"],
            ["Причина", "ссылка устарела или в адресе опечатка"],
            ["Рекомендация", "вернуться на главную"],
          ].map(([k, v]) => (
            <div key={k} className="flex justify-between gap-6 py-2.5">
              <dt className="text-ash">{k}</dt>
              <dd className="text-right text-ink">{v}</dd>
            </div>
          ))}
        </dl>
      </div>
    </WindowFrame>
  );
}
