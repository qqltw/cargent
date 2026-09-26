import Link from "next/link";
import CookieSettingsButton from "./CookieSettingsButton";
import Logo from "./Logo";

type FooterLink = { label: string; href: string; external?: boolean };

const COLUMNS: { title: string; links: FooterLink[] }[] = [
  {
    title: "Навигация",
    links: [
      { label: "Продукты", href: "/#products" },
      { label: "Интеграции", href: "/#integrations" },
      { label: "Как работаем", href: "/#process" },
      { label: "Тарифы", href: "/#pricing" },
      { label: "Вопросы", href: "/#faq" },
    ],
  },
  {
    title: "Компания",
    links: [
      { label: "О компании", href: "/about" },
      { label: "Блог", href: "/blog" },
      { label: "Вакансии", href: "/careers" },
    ],
  },
  {
    title: "Связаться",
    links: [
      { label: "Заказать демо", href: "/demo" },
      { label: "+7 (988) 943-27-07", href: "tel:+79889432707" },
      { label: "qqltw1@yandex.ru", href: "mailto:qqltw1@yandex.ru" },
      { label: "Написать в Telegram", href: "https://t.me/vladislav_chebotarev", external: true },
      { label: "WhatsApp", href: "https://wa.me/79889432707", external: true },
      { label: "Telegram-канал", href: "https://t.me/cargent_io", external: true },
      { label: "Instagram*", href: "https://www.instagram.com/cargent.io/", external: true },
    ],
  },
];

const LEGAL: FooterLink[] = [
  { label: "Политика конфиденциальности", href: "/privacy" },
  { label: "Публичная оферта", href: "/offer" },
  { label: "Согласие на обработку данных", href: "/consent" },
  { label: "Политика cookie", href: "/cookies" },
];

function FooterAnchor({ link, className }: { link: FooterLink; className: string }) {
  if (/^(tel|mailto):/.test(link.href)) {
    return (
      <a href={link.href} className={className}>
        {link.label}
      </a>
    );
  }
  if (link.external) {
    return (
      <a href={link.href} target="_blank" rel="noreferrer" className={className}>
        {link.label}
      </a>
    );
  }
  return (
    <Link href={link.href} className={className}>
      {link.label}
    </Link>
  );
}

export default function Footer() {
  return (
    <footer className="border-t border-stone bg-bone">
      <div className="mx-auto grid max-w-[1300px] grid-cols-1 md:grid-cols-2 lg:grid-cols-[3fr_2fr_2fr_2fr_3fr]">
        <div className="flex justify-center px-4 py-14 md:col-span-2 md:justify-start md:px-6 md:py-10 lg:col-span-1 lg:items-center lg:justify-center lg:py-14">
          <Link href="/" aria-label="Cargent — на главную" className="text-ink">
            <Logo className="h-[46px] w-auto md:h-8 lg:h-[42px]" />
          </Link>
        </div>

        {COLUMNS.map((col) => (
          <nav
            key={col.title}
            aria-label={col.title}
            className="mx-4 border-t border-stone px-5 py-8 md:mx-0 md:px-6 lg:border-l lg:border-t-0 lg:py-10"
          >
            <p className="text-[13px] text-ink/70">{col.title}</p>
            <ul className="mt-5 space-y-4 md:mt-4 md:space-y-3">
              {col.links.map((l) => (
                <li key={l.label}>
                  <FooterAnchor
                    link={l}
                    className="text-[17px] text-ink transition-colors duration-150 hover:text-ash md:text-[14px]"
                  />
                </li>
              ))}
            </ul>
          </nav>
        ))}

        <div className="mx-4 flex flex-col border-t border-stone md:col-span-2 md:mx-0 lg:col-span-1 lg:border-l lg:border-t-0">
          <div className="px-5 py-8 md:px-6 lg:py-10">
            <span aria-hidden="true" className="block h-1.5 w-1.5 bg-ember" />
            <p className="mt-4 max-w-[260px] text-[14px] leading-[1.4] text-ink">AI-агенты для грузоперевозок.</p>
            <p className="mt-1 max-w-[260px] text-[14px] leading-[1.5] text-ash">
              Поиск машины, контроль рейса и входящая линия 24/7 — в одной системе.
            </p>
          </div>
          <nav aria-label="Документы" className="border-t border-stone px-5 py-8 md:px-6 lg:py-10">
            <p className="text-[13px] text-ink/70">Документы</p>
            <ul className="mt-5 space-y-4 md:mt-4 md:space-y-3">
              {LEGAL.map((l) => (
                <li key={l.href}>
                  <FooterAnchor link={l} className="text-[17px] text-ash transition-colors duration-150 hover:text-ink md:text-[14px]" />
                </li>
              ))}
              <li>
                <CookieSettingsButton className="text-[17px] text-ash transition-colors duration-150 hover:text-ink md:text-[14px]" />
              </li>
            </ul>
          </nav>
        </div>
      </div>

      <div className="mx-4 border-t border-stone md:mx-0">
        <div className="mx-auto flex max-w-[1300px] flex-col gap-3 px-5 py-6 md:px-6 text-[12px] leading-[1.6] text-ink/70 md:px-6 lg:flex-row lg:items-center lg:justify-between">
          <span>
            © {new Date().getFullYear()} Cargent · ИП Чеботарев Владислав Иванович · ИНН 614006921167 · ОГРНИП 326619600107928
          </span>
          <span className="max-w-[520px] lg:text-right">
            * Instagram принадлежит компании Meta, деятельность которой признана экстремистской и запрещена
            в&nbsp;Российской Федерации.
          </span>
        </div>
      </div>
    </footer>
  );
}
