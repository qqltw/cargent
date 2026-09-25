import type { Integration, Partner } from "@/lib/content";
import Link from "next/link";
import LogoImage from "./LogoImage";
import { Section, SectionHead } from "./ui";

export default function Integrations({ partners, integrations }: { partners: Partner[]; integrations: Integration[] }) {
  return (
    <Section id="integrations">
      <SectionHead
        eyebrow="Партнёры и интеграции"
        title="Партнёры и системы, с которыми мы уже работаем"
        lead="Интеграции уже разработаны: подключаем их на этапе настройки, без доработок с вашей стороны."
      />

      <div className="mt-14 space-y-2">
        {partners.map((p) => (
          <div
            key={p.id}
            className="grid gap-6 rounded-[4px] border border-ink/[0.06] bg-bone p-6 md:grid-cols-[5fr_7fr] md:items-center md:gap-10 md:p-8"
          >
            <div className="flex h-20 items-center">
              {p.logo ? (
                <LogoImage logo={p.logo} alt={p.name} height={52} />
              ) : (
                <span className="text-[40px] leading-none tracking-[-0.03em] text-ink">{p.name}</span>
              )}
            </div>
            <div>
              <p className="font-mono text-[12px] text-ash">Наш партнёр</p>
              <p className="mt-3 text-[20px] leading-[1.4] tracking-[-0.005em] text-ink">{p.description}</p>
            </div>
          </div>
        ))}
      </div>

      <p className="mt-14 font-mono text-[12px] text-ash">Готовые интеграции</p>
      <ul className="mt-4 grid gap-2 md:grid-cols-3">
        {integrations.map((p) => {
          const logo = p.logo;
          return (
            <li key={p.id} className="flex flex-col rounded-[4px] border border-ink/[0.06] bg-bone p-6">
              <p className="font-mono text-[12px] text-ash">{p.category}</p>
              <div className="mt-8 flex h-16 items-center">
                {logo ? (
                  <LogoImage logo={logo} alt={p.name} height={p.logoHeight} />
                ) : (
                  <span className="text-[32px] leading-none tracking-[-0.02em] text-ink">{p.name}</span>
                )}
              </div>
              <p className="mt-6 text-[15px] leading-[1.5] text-driftwood">{p.description}</p>
            </li>
          );
        })}
      </ul>

      <div className="mt-2 grid gap-2 md:grid-cols-[1fr_2fr]">
        <div className="flex items-baseline gap-4 rounded-[4px] bg-linen p-6">
          <span className="text-[40px] leading-none tracking-[-0.03em] text-ink">20</span>
          <span className="text-[15px] leading-[1.4] text-ink">интеграций в&nbsp;разработке</span>
        </div>
        <Link
          href="/demo"
          className="group flex flex-col justify-center gap-1 rounded-[4px] border border-ink/[0.06] p-6 transition-colors duration-150 hover:bg-bone"
        >
          <span className="text-[18px] tracking-[-0.005em] text-ink">Нужна другая система?</span>
          <span className="text-[15px] text-ember group-hover:underline">
            Разработаем интеграцию под ваш процесс →
          </span>
        </Link>
      </div>
    </Section>
  );
}
