"use client";

import { useSyncExternalStore } from "react";
import { readConsent, subscribeConsent, type Consent } from "./consent";

// undefined — ещё не знаем (серверный рендер), null — человек не делал выбор
export function useConsent(): Consent | null | undefined {
  return useSyncExternalStore(subscribeConsent, readConsent, () => undefined);
}
