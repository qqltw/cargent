import type { Metadata } from "next";
import DemoFlow from "@/components/DemoFlow";
import { clampMinutes } from "@/lib/pricing";

export const metadata: Metadata = {
  title: "Заявка на подключение",
  description: "Оставьте заявку: обсудим ваш поток рейсов, рассчитаем минуты и цену и запустим агентов до 7 дней.",
};

// Объём приходит из калькулятора в блоке «Стоимость»: /request?minutes=5000
export default async function RequestPage({
  searchParams,
}: {
  searchParams: Promise<{ [key: string]: string | string[] | undefined }>;
}) {
  const raw = (await searchParams).minutes;
  const minutes = typeof raw === "string" && raw ? clampMinutes(Number(raw)) : undefined;
  return <DemoFlow kind="request" minutes={minutes} />;
}
