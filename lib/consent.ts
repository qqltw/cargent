// Согласие на cookie. Храним выбор в необходимой cookie cargent_consent на 1 год.
// Аналитика (Яндекс.Метрика) включается только после явного согласия — opt-in по 152-ФЗ.

export const CONSENT_COOKIE = "cargent_consent";
export const CONSENT_VERSION = 1;
const MAX_AGE = 60 * 60 * 24 * 365;
const OPEN_EVENT = "cargent:cookie-settings";
const CHANGE_EVENT = "cargent:consent-change";

export type Consent = { v: number; analytics: boolean; ts: string };

let cachedRaw: string | undefined;
let cached: Consent | null = null;

export function readConsent(): Consent | null {
  if (typeof document === "undefined") return null;
  const raw = document.cookie.split("; ").find((c) => c.startsWith(`${CONSENT_COOKIE}=`));
  if (raw === cachedRaw) return cached;
  cachedRaw = raw;
  try {
    const parsed = raw ? (JSON.parse(decodeURIComponent(raw.split("=")[1])) as Consent) : null;
    cached = parsed && parsed.v === CONSENT_VERSION ? parsed : null;
  } catch {
    cached = null;
  }
  return cached;
}

export function saveConsent(analytics: boolean) {
  const previous = readConsent();
  const value: Consent = { v: CONSENT_VERSION, analytics, ts: new Date().toISOString() };
  const secure = location.protocol === "https:" ? "; Secure" : "";
  document.cookie = `${CONSENT_COOKIE}=${encodeURIComponent(JSON.stringify(value))}; Max-Age=${MAX_AGE}; Path=/; SameSite=Lax${secure}`;
  window.dispatchEvent(new Event(CHANGE_EVENT));

  // Отозвали согласие — удаляем cookie Метрики и перезагружаем страницу, чтобы выгрузить счётчик
  if (previous?.analytics && !analytics) {
    for (const c of document.cookie.split("; ")) {
      const name = c.split("=")[0];
      if (name.startsWith("_ym")) {
        document.cookie = `${name}=; Max-Age=0; Path=/`;
        document.cookie = `${name}=; Max-Age=0; Path=/; Domain=.${location.hostname}`;
      }
    }
    location.reload();
  }
}

export function subscribeConsent(cb: () => void) {
  window.addEventListener(CHANGE_EVENT, cb);
  return () => window.removeEventListener(CHANGE_EVENT, cb);
}

export function openCookieSettings() {
  window.dispatchEvent(new Event(OPEN_EVENT));
}

export function onOpenCookieSettings(cb: () => void) {
  window.addEventListener(OPEN_EVENT, cb);
  return () => window.removeEventListener(OPEN_EVENT, cb);
}
