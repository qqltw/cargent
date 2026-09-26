// Яндекс.Метрика: номер счётчика из NEXT_PUBLIC_YM_ID
export const YM_ID = Number(process.env.NEXT_PUBLIC_YM_ID) || 0;

type Ym = (id: number, method: string, ...args: unknown[]) => void;

function ym(): Ym | undefined {
  return typeof window === "undefined" ? undefined : (window as unknown as { ym?: Ym }).ym;
}

// Цели для отчётов по заявкам. В Метрике создайте цели типа «JavaScript-событие» с такими идентификаторами.
export type Goal = "demo_email" | "demo_submit" | "request_email" | "request_submit";

export function reachGoal(goal: Goal) {
  if (YM_ID) ym()?.(YM_ID, "reachGoal", goal);
}

export function trackHit(url: string) {
  if (YM_ID) ym()?.(YM_ID, "hit", url, { referer: document.referrer });
}
