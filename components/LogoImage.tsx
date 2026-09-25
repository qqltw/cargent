import Image from "next/image";
import type { Logo } from "@/lib/content";

// Логотип с исходными пропорциями; высота задаётся снаружи
export default function LogoImage({ logo, alt, height }: { logo: NonNullable<Logo>; alt: string; height: number }) {
  return (
    <Image
      src={logo.src}
      alt={alt}
      width={logo.width}
      height={logo.height}
      unoptimized={logo.src.endsWith(".svg")}
      style={{ height, width: "auto" }}
    />
  );
}
