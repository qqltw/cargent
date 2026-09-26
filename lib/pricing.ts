// Базовый тариф и оценка объёма разговоров: общие для блока «Стоимость», страницы заявки и API

export const BASE_PRICE = 44_900;
export const BASE_MINUTES = 3_000;
export const EXTRA_MINUTE = 15;

// ≈ 35 минут на рейс: около 20 коротких звонков на поиск машины и 3–4 контрольных в пути
export const MINUTES_PER_TRIP = 35;

export const TRIPS = { min: 10, max: 600, step: 5, initial: 85 };
export const MINUTES = { min: 350, max: 21_000, step: 50 };

export type Plan = "base" | "enterprise";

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
