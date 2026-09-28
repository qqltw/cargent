import type { Metadata } from "next";
import DemoFlow from "@/components/DemoFlow";
import { PLAN_NAMES, clampMinutes, clampTrips, type Plan } from "@/lib/pricing";

export const metadata: Metadata = {
  title: "Заявка на подключение",
  description: "Оставьте заявку: обсудим ваш поток рейсов, рассчитаем минуты и цену и запустим агентов до 7 дней.",
};

// Объём и тариф приходят из блока «Стоимость»: /request?plan=base&trips=85&minutes=2975
export default async function RequestPage({
  searchParams,
}: {
  searchParams: Promise<{ [key: string]: string | string[] | undefined }>;
}) {
  const q = await searchParams;
  const num = (v: unknown) => (typeof v === "string" && v ? Number(v) : NaN);
  const trips = num(q.trips);
  const minutes = num(q.minutes);
  const volume =
    Number.isFinite(trips) && Number.isFinite(minutes)
      ? { trips: clampTrips(trips), minutes: clampMinutes(minutes) }
      : undefined;
  const plan: Plan | undefined = typeof q.plan === "string" && Object.hasOwn(PLAN_NAMES, q.plan) ? (q.plan as Plan) : undefined;
  return <DemoFlow kind="request" volume={volume} plan={plan} />;
}
