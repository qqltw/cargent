"use client";

import { useEffect, useRef, useState } from "react";

// Прокручена ли таблица по горизонтали: тогда у закреплённого первого столбца показываем разделитель
export function useScrolledX<T extends HTMLElement>() {
  const ref = useRef<T>(null);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const onScroll = () => setScrolled(el.scrollLeft > 0);
    el.addEventListener("scroll", onScroll, { passive: true });
    return () => el.removeEventListener("scroll", onScroll);
  }, []);

  return [ref, scrolled] as const;
}
