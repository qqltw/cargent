import { defineField, defineType } from "sanity";
import { logoField, nameField, orderField } from "./logoFields";

export const partner = defineType({
  name: "partner",
  title: "Партнёр",
  type: "document",
  fields: [
    nameField,
    logoField,
    defineField({ name: "description", title: "Описание партнёрства", type: "text", rows: 3, validation: (r) => r.required() }),
    defineField({ name: "url", title: "Сайт", type: "url" }),
    orderField,
  ],
  orderings: [{ title: "По порядку", name: "orderAsc", by: [{ field: "order", direction: "asc" }] }],
  preview: { select: { title: "name", media: "logo" } },
});
