import type { Metadata } from "next";
import StubPage from "@/components/StubPage";

export const metadata: Metadata = { title: "Согласие на обработку персональных данных — Cargent" };

// TODO: заменить заглушку на реальное содержимое
export default function Page() {
  return (
    <StubPage eyebrow="Документы" title="Согласие на обработку персональных данных">
      Документ готовится и будет опубликован до запуска сайта.
    </StubPage>
  );
}
