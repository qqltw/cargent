// Российский номер: храним 10 цифр без кода страны, показываем как +7 (999) 123-45-67

export function phoneDigits(raw: string): string {
  let d = raw.replace(/\D/g, "");
  if (raw.trim().startsWith("+7")) d = d.slice(1);
  else if ((d[0] === "8" || d[0] === "7") && (d.length === 11 || d.length === 1)) d = d.slice(1);
  return d.slice(0, 10);
}

export function formatPhone(d: string): string {
  if (!d) return "";
  let out = `+7 (${d.slice(0, 3)}`;
  if (d.length > 3) out += `) ${d.slice(3, 6)}`;
  if (d.length > 6) out += `-${d.slice(6, 8)}`;
  if (d.length > 8) out += `-${d.slice(8, 10)}`;
  return out;
}

// Мобильные — 9xx, городские — 3xx, 4xx, 81x–88x, бесплатные — 800
export function isValidPhone(d: string): boolean {
  return /^(9\d{2}|[34]\d{2}|8[1-8]\d|800)\d{7}$/.test(d);
}

export function toE164(d: string): string {
  return `+7${d}`;
}
