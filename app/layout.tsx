import type { Metadata } from "next";
import { JetBrains_Mono, Manrope } from "next/font/google";
import Analytics from "@/components/Analytics";
import CookieConsent from "@/components/CookieConsent";
import "./globals.css";

const manrope = Manrope({
  variable: "--font-manrope",
  subsets: ["latin", "cyrillic"],
});

const jetbrains = JetBrains_Mono({
  variable: "--font-jetbrains",
  subsets: ["latin", "cyrillic"],
});

export const metadata: Metadata = {
  title: "Каргент — AI-агенты для логистики",
  description:
    "Голосовые и текстовые AI-агенты, которые звонят перевозчикам, бронируют машины и отслеживают грузы 24/7.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="ru" className={`${manrope.variable} ${jetbrains.variable}`}>
      <body className="min-h-dvh">
        {children}
        <CookieConsent />
        <Analytics />
      </body>
    </html>
  );
}
