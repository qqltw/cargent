import type { Metadata } from "next";
import { Manrope } from "next/font/google";
import Analytics from "@/components/Analytics";
import CookieConsent from "@/components/CookieConsent";
import MotionProvider from "@/components/MotionProvider";
import SmoothScroll from "@/components/SmoothScroll";
import "./globals.css";

const manrope = Manrope({
  variable: "--font-manrope",
  subsets: ["latin", "cyrillic"],
});

export const metadata: Metadata = {
  title: {
    default: "Cargent | AI-агенты для грузоперевозок",
    template: "%s | Cargent",
  },
  description:
    "Голосовые и текстовые AI-агенты, которые звонят перевозчикам, бронируют машины и отслеживают грузы 24/7.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="ru" className={manrope.variable}>
      <body className="min-h-dvh">
        <SmoothScroll />
        <MotionProvider>{children}</MotionProvider>
        <CookieConsent />
        <Analytics />
      </body>
    </html>
  );
}
