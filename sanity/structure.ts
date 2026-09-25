import type { StructureResolver } from "sanity/structure";

// Боковое меню админки
export const structure: StructureResolver = (S) =>
  S.list()
    .title("Контент сайта")
    .items([
      S.documentTypeListItem("post").title("Блог"),
      S.divider(),
      S.documentTypeListItem("caseStudy").title("Кейсы"),
      S.documentTypeListItem("clientLogo").title("Логотипы клиентов"),
      S.divider(),
      S.documentTypeListItem("partner").title("Партнёры"),
      S.documentTypeListItem("integration").title("Интеграции"),
    ]);
