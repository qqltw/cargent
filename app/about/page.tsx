import type { Metadata } from "next";
import CtaBanner from "@/components/CtaBanner";
import Footer from "@/components/Footer";
import Header from "@/components/Header";
import Team from "@/components/Team";

export const metadata: Metadata = {
  title: "О компании",
  description: "Кто делает Cargent: практик транспортной логистики и инженер. Автоматизируем звонки и переписку отдела логистики.",
};

export default function AboutPage() {
  return (
    <>
      <Header />
      <main>
        <section className="px-4 pt-[120px] md:px-6 md:pt-[160px]">
          <div className="mx-auto max-w-[1300px]">
            <p className="text-[13px] text-ink/70">О компании</p>
            <h1 className="mt-5 max-w-[820px] text-[clamp(36px,4.6vw,56px)] font-normal leading-[1.1] tracking-[-0.025em] text-ink">
              Технологии и логистика в одной команде
            </h1>
            <p className="mt-6 max-w-[640px] text-[18px] leading-[1.5] text-driftwood">
              Cargent — AI-агенты для грузоперевозок. Они звонят перевозчикам, ведут водителей по рейсу и следят за
              документами и оплатами, а логисты занимаются клиентами и решениями, где нужен опыт.
            </p>
          </div>
        </section>
        <Team />
        <CtaBanner />
      </main>
      <Footer />
    </>
  );
}
