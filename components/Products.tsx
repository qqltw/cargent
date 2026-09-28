"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { AnimatePresence, motion, useInView } from "motion/react";
import { Section, SectionHead, reveal } from "./ui";

const AGENTS = [
  {
    n: "01",
    accent: "forest",
    photo: "/photos/terminal.jpg",
    alt: "Контейнерный терминал: тягач с контейнером проезжает мимо кранов",
    title: "Поиск машины",
    benefit: "Логист получает готовые варианты, а не сорок звонков.",
    does: [
      "Обзванивает вашу базу и перевозчиков с ATI.SU",
      "Озвучивает маршрут, груз и дату по заявке",
      "Торгуется только внутри коридора ставки",
      "Возвращает итог: перевозчик, ставка, запись",
    ],
  },
  {
    n: "02",
    accent: "amber",
    photo: "/photos/night.jpg",
    alt: "Фура ночью на мокрой трассе",
    title: "Контроль перевозки",
    benefit: "О проблеме в пути вы узнаёте первыми, а не от клиента.",
    does: [
      "Созванивается с водителем на погрузке, в пути и перед выгрузкой",
      "Спрашивает про груз, пломбы, задержки и документы",
      "Фиксирует статусы и форс-мажоры в карточке рейса",
      "Сразу поднимает логиста, если что-то пошло не так",
    ],
  },
  {
    n: "03",
    accent: "crimson",
    photo: "/photos/warehouse.jpg",
    alt: "Погрузка полуприцепа у складских ворот",
    title: "Входящая линия 24/7",
    benefit: "Ни один звонок клиента или перевозчика не теряется.",
    does: [
      "Принимает звонки, пока логисты заняты или офис закрыт",
      "Собирает договор, компанию, ФИО, суть вопроса и контакт",
      "Ночью и в выходные фиксирует обращение и обещает перезвон",
      "Передаёт обращение ответственному логисту",
    ],
  },
  {
    n: "04",
    accent: "verdant",
    photo: "/photos/agent-documents.jpg",
    alt: "Водителю передают подписанные документы через окно склада",
    title: "Документы и оплаты",
    benefit: "Документы возвращаются, счета оплачиваются — без напоминаний вручную.",
    does: [
      "Следит за возвратом оригиналов документов по рейсам",
      "Напоминает об оплате счетов клиентам и экспедиторам",
      "Отправляет письмо и дозванивается, если ответа нет",
      "Присылает вам итог: что обещали и к какому сроку",
    ],
  },
];

// Полные имена классов, чтобы Tailwind их увидел
const ACCENT: Record<string, string> = {
  forest: "bg-forest",
  amber: "bg-amber",
  crimson: "bg-crimson",
  verdant: "bg-verdant",
};

const SEGMENTS = [
  {
    name: "Экспедиторские компании",
    photo: "/photos/seg-forwarders.jpg",
    alt: "Логист говорит по телефону в светлом офисе, за окном краны порта",
    pain: "Десятки заявок в день, по каждой — торг с перевозчиками. Рост упирается в число логистов.",
    setup: ["Поиск машины", "Контроль перевозки", "Документы и оплаты"],
    result:
      "Логист закрывает больше заявок без расширения штата, торг идёт в заданных рамках маржи.",
  },
  {
    name: "Грузовладельцы и производства",
    photo: "/photos/seg-shippers.jpg",
    alt: "Рабочий на складе завода показывает большой палец, рядом погрузчик",
    pain: "Регулярные направления, жёсткие окна погрузки и выгрузки, склад и клиенты ждут статус.",
    setup: ["Поиск машины", "Контроль перевозки"],
    result:
      "Машины под регулярные направления находятся заранее, склад знает статус без звонков.",
  },
  {
    name: "Транспортные компании с парком",
    photo: "/photos/seg-fleet.jpg",
    alt: "Водитель у ряда тягачей на солнечной стоянке",
    pain: "Водители, клиенты и диспетчеры звонят одновременно, ночью звонки уходят в никуда.",
    setup: ["Контроль перевозки", "Входящая линия"],
    result:
      "Статусы рейсов собираются автоматически, каждое обращение попадает в систему.",
  },
  {
    name: "Дистрибуция и 3PL",
    photo: "/photos/seg-3pl.jpg",
    alt: "Сотрудники распределительного центра со сканерами у стеллажей",
    pain: "Много точек выгрузки и получателей, у каждого вопрос «где груз?».",
    setup: ["Контроль перевозки", "Входящая линия", "Документы и оплаты"],
    result:
      "Получатели узнают статус от агента, логисты заняты исключениями, а не справками.",
  },
];

export default function Products() {
  const [active, setActive] = useState(0);
  const seg = SEGMENTS[active];
  // Полоски сверху карточек нулевой ширины до анимации, поэтому следим за видимостью всей сетки
  const cardsRef = useRef<HTMLDivElement>(null);
  const cardsInView = useInView(cardsRef, { once: true, margin: "-80px" });

  return (
    <Section id="products" className="bg-bone">
      <SectionHead
        eyebrow="Продукты"
        title="Мультиагентная система закрывает телефонную рутину от заявки до выгрузки"
        lead="Каждый агент отвечает за свой участок работы. Они действуют в одной системе и передают друг другу контекст рейса — подключайте те направления, которые нужны вам."
      />

      <div
        ref={cardsRef}
        className="mt-10 grid gap-px overflow-hidden rounded-[4px] bg-ink/10 md:grid-cols-2 xl:grid-cols-4"
      >
        {AGENTS.map((a, i) => (
          <motion.article
            key={a.n}
            {...reveal(i * 0.06)}
            className="group flex flex-col bg-parchment"
          >
            <div className="relative aspect-[4/3] overflow-hidden bg-ink md:aspect-square">
              <motion.div
                initial={{ scale: 1.08, opacity: 0 }}
                animate={cardsInView ? { scale: 1, opacity: 1 } : undefined}
                transition={{
                  duration: 1.2,
                  delay: i * 0.1,
                  ease: [0.16, 1, 0.3, 1],
                }}
                className="absolute inset-0"
              >
                <Image
                  src={a.photo}
                  alt={a.alt}
                  fill
                  sizes="(min-width: 1280px) 25vw, (min-width: 768px) 50vw, 100vw"
                  className="object-cover transition-transform duration-700 ease-standard group-hover:scale-[1.04]"
                />
              </motion.div>
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-b from-ink/30 via-ink/10 to-ink/85"
              />
              <motion.span
                aria-hidden="true"
                initial={{ scaleX: 0 }}
                animate={{ scaleX: cardsInView ? 1 : 0 }}
                transition={{
                  duration: 0.9,
                  delay: 0.2 + i * 0.1,
                  ease: [0.16, 1, 0.3, 1],
                }}
                className={`absolute inset-x-0 top-0 h-[3px] origin-left ${ACCENT[a.accent]}`}
              />
              <span className="absolute left-6 top-6 text-[13px] tracking-[0.08em] text-parchment/80">
                {a.n}
              </span>
              <div className="absolute inset-x-6 bottom-6">
                <h3 className="text-[clamp(24px,2.2vw,30px)] font-normal leading-[1.15] tracking-[-0.01em] text-parchment">
                  {a.title}
                </h3>
                <p className="mt-2 max-w-[340px] text-[15px] leading-[1.45] text-parchment/70">
                  {a.benefit}
                </p>
              </div>
            </div>
            <ul className="flex-1 space-y-2.5 p-6 text-[14px] leading-[1.45] text-ink">
              {a.does.map((d) => (
                <li key={d} className="grid grid-cols-[16px_1fr] gap-2">
                  <span className="text-ink/70">—</span>
                  {d}
                </li>
              ))}
            </ul>
          </motion.article>
        ))}
      </div>

      <motion.p
        {...reveal()}
        className="mt-6 flex flex-wrap items-baseline justify-between gap-x-6 gap-y-2 text-[16px] leading-[1.5] text-ink"
      >
        <span>
          Вся система входит в подписку — платите только за минуты разговоров.
        </span>
        <a
          href="#pricing"
          className="text-[14px] text-ember underline-offset-4 hover:underline"
        >
          Тарифы →
        </a>
      </motion.p>

      <motion.div
        {...reveal()}
        id="segments"
        className="mt-16 scroll-mt-28 md:mt-20"
      >
        <p className="text-[13px] text-ink/70">Для вашего бизнеса</p>
        <h3 className="mt-4 max-w-[640px] text-[clamp(24px,2.4vw,30px)] leading-[1.25] tracking-[-0.015em] text-ink">
          Выберите свою модель — покажем, что подключить
        </h3>

        <div className="mt-10 grid gap-8 lg:grid-cols-[4fr_8fr] lg:gap-16">
          <div
            role="tablist"
            aria-label="Тип бизнеса"
            className="flex flex-col"
          >
            {SEGMENTS.map((s, i) => (
              <button
                key={s.name}
                role="tab"
                aria-selected={i === active}
                onClick={() => setActive(i)}
                className={`flex items-center justify-between border-t border-stone py-4 text-left text-[17px] tracking-[-0.005em] transition-colors duration-150 last:border-b ${
                  i === active ? "text-ink" : "text-ash hover:text-ink"
                }`}
              >
                {s.name}
                <span
                  className={`text-[13px] ${i === active ? "text-ember" : "text-transparent"}`}
                >
                  ●
                </span>
              </button>
            ))}
          </div>

          <div
            role="tabpanel"
            className="overflow-hidden rounded-[4px] border border-ink/[0.06] bg-parchment"
          >
            {/* Все фото лежат друг на друге, при смене вкладки меняется только прозрачность — без мигания при загрузке */}
            <div className="relative aspect-[16/9] bg-ink md:aspect-[21/9]">
              {SEGMENTS.map((s, i) => (
                <Image
                  key={s.photo}
                  src={s.photo}
                  alt={i === active ? s.alt : ""}
                  aria-hidden={i !== active}
                  fill
                  sizes="(min-width: 1024px) 60vw, 100vw"
                  className={`object-cover transition-[opacity,scale] duration-700 ease-standard ${
                    i === active
                      ? "scale-100 opacity-100"
                      : "scale-[1.03] opacity-0"
                  }`}
                />
              ))}
            </div>
            <div className="p-6 md:p-8">
              <AnimatePresence mode="wait">
                <motion.div
                  key={seg.name}
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -4 }}
                  transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
                  className="grid gap-8 md:grid-cols-3"
                >
                  <div>
                    <p className="text-[13px] text-ink/70">Что обычно болит</p>
                    <p className="mt-3 text-[16px] leading-[1.5] text-ink">
                      {seg.pain}
                    </p>
                  </div>
                  <div>
                    <p className="text-[13px] text-ink/70">Что подключаем</p>
                    <ul className="mt-3 flex flex-wrap gap-1.5">
                      {seg.setup.map((s) => (
                        <li
                          key={s}
                          className="rounded-[4px] bg-linen px-2.5 py-1 text-[14px] text-ink"
                        >
                          {s}
                        </li>
                      ))}
                    </ul>
                  </div>
                  <div>
                    <p className="text-[13px] text-ink/70">Что получаете</p>
                    <p className="mt-3 text-[18px] leading-[1.45] text-ink">
                      {seg.result}
                    </p>
                  </div>
                </motion.div>
              </AnimatePresence>
              <p className="mt-10 border-t border-ink/[0.06] pt-5 text-[14px] text-ash">
                Не нашли свою модель?{" "}
                <Link
                  href="/demo"
                  className="text-ember underline-offset-4 hover:underline"
                >
                  Настроим сценарий под ваш процесс →
                </Link>
              </p>
            </div>
          </div>
        </div>
      </motion.div>
    </Section>
  );
}
