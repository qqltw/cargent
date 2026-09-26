"use client";

import { useRef } from "react";
import {
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
  type MotionValue,
} from "motion/react";

// Текст сначала приглушён, при прокрутке буквы по одной становятся яркими
export default function ScrollFillText({
  text,
  className,
}: {
  text: string;
  className?: string;
}) {
  const ref = useRef<HTMLParagraphElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: ref,
    // Заполнение начинается, когда текст появился внизу экрана, и заканчивается к середине
    offset: ["start 0.95", "start 0.5"],
  });

  if (reduce) {
    return (
      <p ref={ref} className={className}>
        {text}
      </p>
    );
  }

  const words = text.split(" ");
  const total = text.length;
  // Позиция первой буквы каждого слова во всей строке
  const starts = words.map((_, w) =>
    words.slice(0, w).reduce((sum, word) => sum + word.length + 1, 0),
  );

  return (
    <p ref={ref} className={className} aria-label={text}>
      {words.map((word, w) => {
        const start = starts[w];
        return (
          // Слово целиком не переносится, буквы внутри анимируются отдельно
          <span key={w} aria-hidden="true" className="inline-block">
            {word.split("").map((ch, c) => (
              <Char
                key={c}
                ch={ch}
                progress={scrollYProgress}
                range={[(start + c) / total, (start + c + 1) / total]}
              />
            ))}
            {w < words.length - 1 && " "}
          </span>
        );
      })}
    </p>
  );
}

function Char({
  ch,
  progress,
  range,
}: {
  ch: string;
  progress: MotionValue<number>;
  range: [number, number];
}) {
  const opacity = useTransform(progress, range, [0.25, 1]);
  return <motion.span style={{ opacity }}>{ch}</motion.span>;
}
