import type { Metadata } from "next";
import StubPage from "@/components/StubPage";

export const metadata: Metadata = { title: "Политика конфиденциальности — Cargent" };

// TODO: заменить заглушку на реальное содержимое
export default function Page() {
  return (
    <StubPage eyebrow="Документы" title="Политика конфиденциальности">
      Документ готовится и будет опубликован до запуска сайта.
    </StubPage>
  );
}
