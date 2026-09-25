import Logo from "./Logo";

const COLS = [
  {
    title: "Продукты",
    links: [
      ["Поиск машины", "#products"],
      ["Контроль перевозки", "#products"],
      ["Входящая линия", "#products"],
      ["Интеграции", "#integrations"],
    ],
  },
  {
    title: "Компания",
    links: [
      ["Кейсы", "#cases"],
      ["Почему Cargent", "#why"],
      ["Куда движемся", "#vision"],
    ],
  },
  {
    title: "Клиентам",
    links: [
      ["Как работаем", "#process"],
      ["Тарифы", "#pricing"],
      ["Вопросы", "#faq"],
      ["Войти", "https://app.cargent.ru"],
    ],
  },
];

export default function Footer() {
  return (
    <footer className="border-t border-stone px-4 pb-10 pt-14 md:px-6">
      <div className="mx-auto grid max-w-[1300px] gap-10 md:grid-cols-[2fr_1fr_1fr_1fr]">
        <div>
          <Logo className="h-[17px] w-auto text-ink" />
          <p className="mt-4 max-w-[280px] text-[13px] leading-[1.5] text-ash">
            AI-агенты для грузоперевозок: поиск машины, контроль рейса и входящая линия 24/7.
          </p>
        </div>
        {COLS.map((c) => (
          <nav key={c.title} aria-label={c.title}>
            <p className="text-[14px] font-medium text-ink">{c.title}</p>
            <ul className="mt-3 space-y-2">
              {c.links.map(([label, href]) => (
                <li key={label}>
                  <a href={href} className="text-[13px] text-ash transition-colors hover:text-ink">
                    {label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        ))}
      </div>
      <div className="mx-auto mt-14 flex max-w-[1300px] flex-wrap justify-between gap-2 font-mono text-[11px] text-mist">
        <span>ИП Чеботарев Владислав Иванович · ОГРНИП 326619600107928</span>
        <span>© {new Date().getFullYear()} Cargent</span>
      </div>
    </footer>
  );
}
