import fs from "node:fs";
import path from "node:path";
import Image from "next/image";
import { Section, SectionHead } from "./ui";

// Логотип партнёра подхватывается из public/partners/<slug>.png, иначе — текстовый знак
const PARTNERS = [
  {
    slug: "ati",
    name: "ATI.SU",
    logoH: 54,
    kind: "Биржа грузоперевозок",
    flow: "ATI.SU → Cargent",
    text: "Берёт заявки и контакты перевозчиков с биржи — агент звонит не только по вашей базе.",
  },
  {
    slug: "bitrix24",
    name: "Битрикс24",
    logoH: 36,
    kind: "CRM",
    flow: "Cargent → Битрикс24",
    text: "Создаёт и обновляет карточку перевозчика: итоги звонков, ставки, записи разговоров.",
  },
  {
    slug: "1c",
    name: "1С",
    logoH: 64,
    kind: "Учётная система",
    flow: "Cargent → 1С",
    text: "Передаёт заявки, рейсы, согласованные ставки и статусы доставки.",
  },
];

// Логотипы — PNG; размеры читаем из заголовка файла, чтобы сохранить пропорции
function findLogo(slug: string) {
  const file = path.join(process.cwd(), "public", "partners", `${slug}.png`);
  if (!fs.existsSync(file)) return null;
  const head = fs.readFileSync(file).subarray(16, 24);
  return { src: `/partners/${slug}.png`, width: head.readUInt32BE(0), height: head.readUInt32BE(4) };
}

export default function Integrations() {
  const beeline = findLogo("beeline");
  return (
    <Section id="integrations">
      <SectionHead
        eyebrow="Партнёры и интеграции"
        title="Партнёры и системы, с которыми мы уже работаем"
        lead="Интеграции уже разработаны: подключаем их на этапе настройки, без доработок с вашей стороны."
      />

      {/* TODO: уточнить формулировку партнёрства с билайном */}
      <div className="mt-14 grid gap-6 rounded-[4px] border border-ink/[0.06] bg-bone p-6 md:grid-cols-[5fr_7fr] md:items-center md:gap-10 md:p-8">
        <div className="flex h-20 items-center">
          {beeline ? (
            <Image
              src={beeline.src}
              alt="билайн"
              width={beeline.width}
              height={beeline.height}
              style={{ height: 52, width: "auto" }}
            />
          ) : (
            <span className="text-[40px] leading-none tracking-[-0.03em] text-ink">билайн</span>
          )}
        </div>
        <div>
          <p className="font-mono text-[12px] text-ash">Наш партнёр</p>
          <p className="mt-3 text-[20px] leading-[1.4] tracking-[-0.005em] text-ink">
            Работаем в партнёрстве с билайном — одним из крупнейших операторов связи в России.
          </p>
        </div>
      </div>

      <p className="mt-14 font-mono text-[12px] text-ash">Готовые интеграции</p>
      <ul className="mt-4 grid gap-2 md:grid-cols-3">
        {PARTNERS.map((p) => {
          const logo = findLogo(p.slug);
          return (
            <li key={p.slug} className="flex flex-col rounded-[4px] border border-ink/[0.06] bg-bone p-6">
              <div className="flex items-center justify-between font-mono text-[12px]">
                <span className="text-ash">{p.kind}</span>
                <span className="flex items-center gap-1.5 text-verdant">
                  <span className="h-1.5 w-1.5 rounded-full bg-verdant" />
                  работает
                </span>
              </div>
              <div className="mt-8 flex h-16 items-center">
                {logo ? (
                  <Image
                    src={logo.src}
                    alt={p.name}
                    width={logo.width}
                    height={logo.height}
                    style={{ height: p.logoH, width: "auto" }}
                  />
                ) : (
                  <span className="text-[32px] leading-none tracking-[-0.02em] text-ink">{p.name}</span>
                )}
              </div>
              <p className="mt-6 text-[15px] leading-[1.5] text-driftwood">{p.text}</p>
              <div className="mt-auto pt-6">
                <p className="border-t border-ink/[0.06] pt-4 font-mono text-[12px] text-ink">{p.flow}</p>
              </div>
            </li>
          );
        })}
      </ul>

      <div className="mt-2 grid gap-2 md:grid-cols-[1fr_2fr]">
        <div className="flex items-baseline gap-4 rounded-[4px] bg-linen p-6">
          <span className="text-[40px] leading-none tracking-[-0.03em] text-ink">20</span>
          <span className="text-[15px] leading-[1.4] text-ink">интеграций в&nbsp;разработке</span>
        </div>
        <a
          href="#contact"
          className="group flex flex-col justify-center gap-1 rounded-[4px] border border-ink/[0.06] p-6 transition-colors duration-150 hover:bg-bone"
        >
          <span className="text-[18px] tracking-[-0.005em] text-ink">Нужна другая система?</span>
          <span className="text-[15px] text-ember group-hover:underline">
            Разработаем интеграцию под ваш процесс →
          </span>
        </a>
      </div>
    </Section>
  );
}
