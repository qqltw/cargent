// Линии рельефа — фон для витрины продукта и финального блока. Тот же мотив, что на странице 404.
const LINES = [
  "M -40 60 C 120 20 260 110 420 70 S 720 0 880 50 S 1120 120 1240 70",
  "M -40 150 C 140 100 280 190 450 150 S 740 80 900 130 S 1130 200 1240 150",
  "M -40 250 C 110 210 300 290 470 245 S 760 170 930 225 S 1140 290 1240 240",
  "M -40 350 C 150 300 310 390 500 345 S 780 270 950 320 S 1150 390 1240 335",
  "M -40 455 C 130 410 330 490 520 450 S 800 370 970 420 S 1160 480 1240 430",
  "M -40 560 C 160 510 340 600 540 555 S 820 480 990 530 S 1170 590 1240 540",
  "M -40 665 C 140 620 360 700 560 660 S 840 585 1010 635 S 1180 690 1240 650",
  "M -40 770 C 170 720 380 810 580 765 S 860 690 1030 740 S 1190 800 1240 760",
];

export default function Topography({ className = "" }: { className?: string }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 1200 800"
      preserveAspectRatio="xMidYMid slice"
      className={`pointer-events-none absolute inset-0 h-full w-full ${className}`}
    >
      <g fill="none" stroke="var(--color-stone)" strokeWidth="1" vectorEffect="non-scaling-stroke">
        {LINES.map((d) => (
          <path key={d} d={d} vectorEffect="non-scaling-stroke" />
        ))}
      </g>
    </svg>
  );
}
