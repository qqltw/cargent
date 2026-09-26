// Базовый тариф и расчёт стоимости под объём минут: общий для блока «Стоимость» и страницы заявки

export const BASE_PRICE = 44_900;
export const BASE_MINUTES = 3_000;
export const EXTRA_MINUTE = 15;
export const MINUTES_PER_TRIP = 35;

export const MIN_MINUTES = 1_000;
export const MAX_MINUTES = 20_000;
export const MINUTES_STEP = 500;

export function clampMinutes(n: number): number {
  if (!Number.isFinite(n)) return BASE_MINUTES;
  const stepped = Math.round(n / MINUTES_STEP) * MINUTES_STEP;
  return Math.min(MAX_MINUTES, Math.max(MIN_MINUTES, stepped));
}

// Пакет включает 3 000 минут, сверх пакета — по 15 ₽ за минуту
export function monthlyPrice(minutes: number): number {
  return BASE_PRICE + Math.max(0, minutes - BASE_MINUTES) * EXTRA_MINUTE;
}

export function tripsFor(minutes: number): number {
  return Math.round(minutes / MINUTES_PER_TRIP);
}

// 44 900 — с неразрывным пробелом между разрядами
export function formatNumber(n: number): string {
  return n.toLocaleString("ru-RU").replace(/\s/g, " ");
}
