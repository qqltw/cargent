import fs from "node:fs";
import path from "node:path";
import Image from "next/image";
import Topography from "./Topography";

// Скриншот платформы: положите файл в public/product/platform.(png|jpg|webp)
const CANDIDATES = ["platform.png", "platform.jpg", "platform.jpeg", "platform.webp"];

function findShot() {
  const dir = path.join(process.cwd(), "public", "product");
  const file = CANDIDATES.find((name) => fs.existsSync(path.join(dir, name)));
  return file ? `/product/${file}` : null;
}

export default function ProductShot() {
  const src = findShot();

  // Витрина: окно платформы на подложке с линиями рельефа
  return (
    <div className="relative overflow-hidden rounded-[4px] bg-bone px-3 pt-3 sm:px-8 sm:pt-8 lg:px-16 lg:pt-16">
      <Topography />
      <div className="relative overflow-hidden rounded-t-[4px] border border-b-0 border-ink/[0.08] bg-parchment shadow-xl">
        <div className="relative flex h-10 items-center border-b border-ink/[0.06] px-4">
          <div className="flex gap-2" aria-hidden="true">
            <span className="h-[11px] w-[11px] rounded-full bg-stone" />
            <span className="h-[11px] w-[11px] rounded-full bg-stone" />
            <span className="h-[11px] w-[11px] rounded-full bg-stone" />
          </div>
          <span className="absolute left-1/2 hidden -translate-x-1/2 whitespace-nowrap [font-family:system-ui] text-[13px] text-ash sm:block">
            Каргент
          </span>
        </div>

        {src ? (
          <Image
            src={src}
            alt="Интерфейс платформы Каргент"
            width={2880}
            height={1800}
            sizes="(min-width: 1348px) 1170px, 100vw"
            priority
            className="block h-auto w-full"
          />
        ) : (
          <div className="flex aspect-[16/10] flex-col items-center justify-center gap-2 bg-parchment p-6 text-center">
            <span className="text-[22px] tracking-[-0.005em] text-ink">Здесь будет интерфейс платформы</span>
            <span className="font-mono text-[12px] text-ash">public/product/platform.png · 2880 × 1800</span>
          </div>
        )}
      </div>
    </div>
  );
}
