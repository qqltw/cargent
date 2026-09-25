export const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export function isValidEmail(v: string): boolean {
  return v.length <= 254 && EMAIL_RE.test(v.trim());
}

// Имя и фамилия: буквы, пробел, дефис, апостроф
export function isValidName(v: string): boolean {
  return /^[\p{L}][\p{L}\s'’-]{0,59}$/u.test(v.trim());
}
