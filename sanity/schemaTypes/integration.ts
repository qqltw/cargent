import { defineField, defineType } from "sanity";
import { logoField, nameField, orderField } from "./logoFields";

export const integration = defineType({
  name: "integration",
  title: "Интеграция",
  type: "document",
  fields: [
    nameField,
    defineField({ name: "category", title: "Тип системы", description: "Например «CRM» или «Биржа грузоперевозок»", type: "string", validation: (r) => r.required() }),
    logoField,
    defineField({ name: "description", title: "Что делает интеграция", type: "text", rows: 3, validation: (r) => r.required() }),
    defineField({ name: "logoHeight", title: "Высота логотипа, px", description: "Чтобы логотипы разной формы выглядели одинаково крупно. По умолчанию 40.", type: "number", initialValue: 40 }),
    orderField,
  ],
  orderings: [{ title: "По порядку", name: "orderAsc", by: [{ field: "order", direction: "asc" }] }],
  preview: { select: { title: "name", subtitle: "category", media: "logo" } },
});
