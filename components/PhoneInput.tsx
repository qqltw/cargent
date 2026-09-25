"use client";

import { useRef, type InputHTMLAttributes } from "react";
import { formatPhone, phoneDigits } from "@/lib/phone";

type Props = Omit<InputHTMLAttributes<HTMLInputElement>, "value" | "onChange" | "type"> & {
  digits: string;
  onDigitsChange: (digits: string) => void;
};

// Поле телефона с маской +7 (999) 123-45-67. Наружу отдаёт 10 цифр без кода страны.
export default function PhoneInput({ digits, onDigitsChange, onFocus, ...rest }: Props) {
  const prev = useRef(formatPhone(digits));

  return (
    <input
      {...rest}
      type="tel"
      inputMode="tel"
      autoComplete="tel"
      value={formatPhone(digits)}
      placeholder="+7 (999) 123-45-67"
      onFocus={(e) => {
        onFocus?.(e);
      }}
      onChange={(e) => {
        const raw = e.target.value;
        let next = phoneDigits(raw);
        // Стёрли символ маски (скобку, дефис) — удаляем и последнюю цифру
        if (raw.length < prev.current.length && next === digits) next = next.slice(0, -1);
        prev.current = formatPhone(next);
        onDigitsChange(next);
      }}
    />
  );
}
