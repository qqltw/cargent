// Базовый тариф и оценка объёма разговоров: общие для блока «Стоимость», страницы заявки и API

export type Plan = "base" | "enterprise";

export const PLAN_NAMES: Record<Plan, string> = { base: "Базовый", enterprise: "Enterprise" };

export const BASE_PRICE = 44_900;
export const BASE_MINUTES = 3_000;
export const EXTRA_MINUTE = 15;

// Скидка за объём: при таком объёме все минуты считаются по сниженной ставке
export const VOLUME_RATES = [
  { plan: "base", from: 5_000, rate: 13.5 },
  { plan: "enterprise", from: 20_000, rate: 12.5 },
] as const satisfies readonly { plan: Plan; from: number; rate: number }[];

export const ENTERPRISE = VOLUME_RATES[1];

// ≈ 35 минут на рейс: около 20 коротких звонков на поиск машины и 3–4 контрольных в пути
export const MINUTES_PER_TRIP = 35;

export const TRIPS = { min: 10, max: 600, step: 5, initial: 85 };
export const MINUTES = { min: 350, max: 21_000, step: 50 };

function clamp(n: number, { min, max, step }: { min: number; max: number; step: number }): number {
  if (!Number.isFinite(n)) return min;
  return Math.min(max, Math.max(min, Math.round(n / step) * step));
}

export const clampTrips = (n: number) => clamp(n, TRIPS);
export const clampMinutes = (n: number) => clamp(n, MINUTES);

export const minutesForTrips = (trips: number) => clampMinutes(trips * MINUTES_PER_TRIP);
export const tripsForMinutes = (minutes: number) => clampTrips(minutes / MINUTES_PER_TRIP);

// 44 900 — с неразрывным пробелом между разрядами
export function formatNumber(n: number): string {
  return n.toLocaleString("ru-RU").replace(/\s/g, " ");
}

// 12,5 и 13,5 — без лишних нулей, 14,97 — до копеек
export function formatRate(n: number): string {
  return n.toLocaleString("ru-RU", { maximumFractionDigits: 2 });
}

export type Quote = { plan: Plan; price: number; rate: number; note: string };

// Цена за месяц под объём: пакет с минутами сверх него или ставка за объём — что выгоднее клиенту.
// Считаем минимум, чтобы с ростом объёма цена никогда не падала на границе ступени
export function quote(minutes: number): Quote {
  const extra = Math.max(0, minutes - BASE_MINUTES);
  let best: Quote = {
    plan: "base",
    price: BASE_PRICE + extra * EXTRA_MINUTE,
    rate: 0,
    note: extra
      ? `Пакет ${formatNumber(BASE_MINUTES)} минут и ещё ${formatNumber(extra)} по ${EXTRA_MINUTE}\u00a0₽`
      : `Пакет ${formatNumber(BASE_MINUTES)} минут`,
  };
  for (const v of VOLUME_RATES) {
    const billed = Math.max(minutes, v.from);
    const price = Math.round(billed * v.rate);
    if (price < best.price) {
      best = { plan: v.plan, price, rate: 0, note: `${formatNumber(billed)} минут по ${formatRate(v.rate)}\u00a0₽` };
    }
  }
  best.rate = best.price / minutes;
  return best;
}
