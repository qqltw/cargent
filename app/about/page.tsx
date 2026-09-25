import type { Metadata } from "next";
import StubPage from "@/components/StubPage";

export const metadata: Metadata = { title: "О компании — Cargent" };

// TODO: заменить заглушку на реальное содержимое
export default function Page() {
  return (
    <StubPage cta eyebrow="О компании" title="Технологии и логистика в одной команде">
      Рассказываем, кто делает Cargent и зачем. Страница скоро появится.
    </StubPage>
  );
}
