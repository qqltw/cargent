import { defineField, defineType } from "sanity";
import { logoField, nameField, orderField } from "./logoFields";

export const clientLogo = defineType({
  name: "clientLogo",
  title: "Клиент (логотип)",
  type: "document",
  fields: [nameField, { ...logoField, validation: (r) => r.required() }, defineField({ name: "url", title: "Сайт", type: "url" }), orderField],
  orderings: [{ title: "По порядку", name: "orderAsc", by: [{ field: "order", direction: "asc" }] }],
  preview: { select: { title: "name", media: "logo" } },
});
