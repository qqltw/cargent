import fs from "node:fs";
import path from "node:path";
import Image from "next/image";
import Topography from "./Topography";

// Скриншот платформы: положите файл в public/product/platform.(png|jpg|webp)
const CANDIDATES = ["platform.png", "platform.jpg", "platform.jpeg", "platform.webp"];

// Размер нужен, чтобы место под картинку резервировалось в её пропорциях. Для PNG читаем из заголовка файла.
function findShot() {
  const dir = path.join(process.cwd(), "public", "product");
  const file = CANDIDATES.find((name) => fs.existsSync(path.join(dir, name)));
  if (!file) return null;
  let width = 2880;
  let height = 1800;
  if (file.endsWith(".png")) {
    const head = fs.readFileSync(path.join(dir, file)).subarray(16, 24);
    width = head.readUInt32BE(0);
    height = head.readUInt32BE(4);
  }
  return { src: `/product/${file}`, width, height };
}

export default function ProductShot() {
  const shot = findShot();

  // Витрина: платформа на экране MacBook, на подложке с линиями рельефа.
  // Экран повторяет пропорции скриншота; со снимком 2880 × 1800 он будет ровно 16:10, как у MacBook.
  return (
    <div className="relative overflow-hidden rounded-[4px] bg-bone px-4 py-8 sm:px-10 sm:py-12 lg:px-20 lg:py-16">
      <Topography />
      <div className="relative">
        {/* Крышка: алюминиевый край, чёрная рамка, камера по центру сверху */}
        <div className="mx-auto w-[90%] rounded-t-[10px] bg-gradient-to-b from-stone to-mist p-[0.3%] sm:rounded-t-[18px]">
          <div className="rounded-t-[9px] bg-ink px-[1.5%] pb-[1.5%] sm:rounded-t-[16px]">
            <div className="flex justify-center py-[0.6%]" aria-hidden="true">
              <span className="aspect-square w-[0.6%] min-w-[3px] rounded-full bg-ash/40" />
            </div>
            <div className="overflow-hidden rounded-[2px] bg-parchment">
              {shot ? (
                <Image
                  src={shot.src}
                  alt="Дашборд платформы Cargent: звонки, сделки и итоги обзвона"
                  width={shot.width}
                  height={shot.height}
                  sizes="(min-width: 1348px) 1000px, 90vw"
                  priority
                  className="block h-auto w-full"
                />
              ) : (
                <div className="flex aspect-[16/10] flex-col items-center justify-center gap-2 p-6 text-center">
                  <span className="text-[22px] tracking-[-0.005em] text-ink">Здесь будет интерфейс платформы</span>
                  <span className="text-[13px] text-ink/70">public/product/platform.png · 2880 × 1800</span>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Основание: алюминиевая кромка с выемкой для пальца */}
        <div className="relative aspect-[100/2.4] w-full rounded-b-[12%_100%] rounded-t-[2px] bg-gradient-to-b from-linen via-stone to-mist shadow-[0_18px_30px_-18px_rgba(38,37,30,0.55)]">
          <span
            aria-hidden="true"
            className="absolute left-1/2 top-0 h-[42%] w-[14%] -translate-x-1/2 rounded-b-[6px] bg-gradient-to-b from-mist to-stone"
          />
        </div>
      </div>
    </div>
  );
}
