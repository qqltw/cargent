import type { Metadata } from "next";
import StubPage from "@/components/StubPage";

export const metadata: Metadata = { title: "Политика использования файлов cookie" };

// TODO: заменить заглушку на текст политики
export default function Page() {
  return (
    <StubPage eyebrow="Документы" title="Политика использования файлов cookie">
      Документ готовится и будет опубликован до запуска сайта.
    </StubPage>
  );
}
