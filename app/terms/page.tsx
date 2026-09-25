import type { Metadata } from "next";
import StubPage from "@/components/StubPage";

export const metadata: Metadata = { title: "Пользовательское соглашение — Cargent" };

// TODO: заменить заглушку на реальное содержимое
export default function Page() {
  return (
    <StubPage eyebrow="Документы" title="Пользовательское соглашение">
      Документ готовится и будет опубликован до запуска сайта.
    </StubPage>
  );
}
