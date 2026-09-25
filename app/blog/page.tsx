import type { Metadata } from "next";
import StubPage from "@/components/StubPage";

export const metadata: Metadata = { title: "Блог — Cargent" };

// TODO: заменить заглушку на реальное содержимое
export default function Page() {
  return (
    <StubPage eyebrow="Блог" title="Статьи о логистике и AI-агентах">
      Первые материалы готовим — скоро здесь.
    </StubPage>
  );
}
