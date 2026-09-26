import { localLogo, type Partner } from "@/lib/content";
import Link from "next/link";
import LogoImage from "./LogoImage";
import { CountUp, PrimaryButton, Section } from "./ui";

// Иконки лежат в public/partners; у Битрикс24 отдельной иконки нет, рисуем фирменный квадрат «24»
const INTEGRATIONS: { name: string; icon?: string }[] = [
  { name: "ATI.SU", icon: "ati-icon.png" },
  { name: "MAX", icon: "max.png" },
  { name: "Битрикс24" },
  { name: "Telegram", icon: "telegram.png" },
  { name: "1С", icon: "1c.png" },
  { name: "WhatsApp", icon: "whatsapp.png" },
];

function Icon({ name, icon }: { name: string; icon?: string }) {
  const logo = icon ? localLogo(icon) : null;
  if (logo) return <LogoImage logo={logo} alt="" height={24} />;
  if (name === "Битрикс24") {
    return (
      <span className="flex h-6 w-6 items-center justify-center rounded-[5px] bg-[#2fc6f6] text-[12px] font-semibold text-white">
        24
      </span>
    );
  }
  return <span className="h-6 w-6 rounded-[5px] bg-linen" />;
}

export default function Integrations({ partners }: { partners: Partner[] }) {
  return (
    <Section id="integrations">
      <div className="grid gap-12 lg:grid-cols-2 lg:gap-16">
        <div>
          <p className="text-[13px] text-ink/70">Интеграции</p>
          <h2 className="mt-5 max-w-[480px] text-[clamp(28px,3vw,36px)] font-normal leading-[1.2] tracking-[-0.02em] text-ink">
            Интеграции с&nbsp;системами, которыми вы уже пользуетесь
          </h2>
          <p className="mt-5 max-w-[460px] text-[18px] leading-[1.5] text-driftwood">
            Подключаем на этапе настройки, без доработок с&nbsp;вашей стороны.
          </p>
          <div className="mt-8 flex flex-wrap gap-2">
            <PrimaryButton href="/demo">Получить демо-доступ</PrimaryButton>
            <Link
              href="/demo"
              className="inline-flex items-center rounded-[4px] border border-ink/15 px-[1.35em] py-[0.8em] text-[14px] text-ink transition-colors duration-150 hover:bg-bone"
            >
              Нужна другая система?
            </Link>
          </div>
        </div>

        <div className="lg:pt-10">
          <ul className="grid grid-cols-2 gap-x-8 gap-y-5">
            {INTEGRATIONS.map((i) => (
              <li key={i.name} className="flex items-center gap-3 text-[16px] text-ink">
                <Icon {...i} />
                {i.name}
              </li>
            ))}
          </ul>
          <p className="mt-8 text-[15px] text-ink">
            <span className="text-ember"><CountUp to={20} />&nbsp;интеграций</span> в&nbsp;разработке
          </p>
        </div>
      </div>

      {partners.map((p) => (
        <div
          key={p.id}
          className="mt-16 grid gap-6 rounded-[4px] border border-ink/[0.06] bg-bone p-6 md:grid-cols-[5fr_7fr] md:items-center md:gap-10 md:p-8"
        >
          <div className="flex h-20 items-center">
            {p.logo ? (
              <LogoImage logo={p.logo} alt={p.name} height={52} />
            ) : (
              <span className="text-[40px] leading-none tracking-[-0.03em] text-ink">{p.name}</span>
            )}
          </div>
          <div>
            <p className="text-[13px] text-ink/70">Наш партнёр</p>
            <p className="mt-3 text-[20px] leading-[1.4] tracking-[-0.005em] text-ink">{p.description}</p>
          </div>
        </div>
      ))}
    </Section>
  );
}
