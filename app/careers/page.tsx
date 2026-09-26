import type { Metadata } from "next";
import StubPage from "@/components/StubPage";

export const metadata: Metadata = { title: "Вакансии — Cargent" };

export default function Page() {
  return (
    <StubPage eyebrow="Вакансии" title="Сейчас мы никого не ищем">
      Открытых вакансий пока нет. Если хотите работать над AI-агентами для логистики, напишите на{" "}
      <a href="mailto:qqltw1@yandex.ru" className="text-ember underline-offset-4 hover:underline">
        qqltw1@yandex.ru
      </a>{" "}
      — вернёмся, когда откроем набор.
    </StubPage>
  );
}
