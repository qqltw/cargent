import type { ReactNode } from "react";
import CtaBanner from "./CtaBanner";
import Footer from "./Footer";
import Header from "./Header";
import { PrimaryButton } from "./ui";

// Временная страница-заглушка в общем стиле сайта
export default function StubPage({
  eyebrow,
  title,
  cta = false,
  children,
}: {
  eyebrow: string;
  title: string;
  cta?: boolean;
  children: ReactNode;
}) {
  return (
    <>
      <Header />
      <main className="px-4 pb-24 pt-[120px] md:px-6 md:pb-32 md:pt-[160px]">
        <div className="mx-auto max-w-[1300px]">
          <p className="font-mono text-[12px] text-ash">{eyebrow}</p>
          <h1 className="mt-5 max-w-[820px] text-[clamp(36px,4.6vw,56px)] font-normal leading-[1.1] tracking-[-0.025em] text-ink">
            {title}
          </h1>
          <div className="mt-6 max-w-[600px] text-[18px] leading-[1.5] text-driftwood">{children}</div>
          <div className="mt-10">
            <PrimaryButton href="/">На главную</PrimaryButton>
          </div>
        </div>
      </main>
      {cta && <CtaBanner />}
      <Footer />
    </>
  );
}
