import { defineArrayMember, defineField, defineType } from "sanity";

export const caseStudy = defineType({
  name: "caseStudy",
  title: "Кейс",
  type: "document",
  fields: [
    defineField({ name: "company", title: "Клиент", description: "Название или тип компании", type: "string", validation: (r) => r.required() }),
    defineField({ name: "meta", title: "Детали", description: "Город · размер · поток, например «Москва · 6 логистов · 60+ заявок в день»", type: "string" }),
    defineField({ name: "problem", title: "Проблема", type: "text", rows: 3, validation: (r) => r.required() }),
    defineField({ name: "solution", title: "Что сделали", type: "text", rows: 3, validation: (r) => r.required() }),
    defineField({
      name: "results",
      title: "Результаты",
      type: "array",
      validation: (r) => r.min(1).max(3),
      of: [
        defineArrayMember({
          type: "object",
          fields: [
            defineField({ name: "value", title: "Цифра", description: "Например «−70%» или «3 ч → 40 мин»", type: "string", validation: (r) => r.required() }),
            defineField({ name: "label", title: "Подпись", type: "string", validation: (r) => r.required() }),
          ],
          preview: { select: { title: "value", subtitle: "label" } },
        }),
      ],
    }),
    defineField({ name: "order", title: "Порядок", description: "Меньше — выше", type: "number", initialValue: 10 }),
  ],
  orderings: [{ title: "По порядку", name: "orderAsc", by: [{ field: "order", direction: "asc" }] }],
  preview: { select: { title: "company", subtitle: "meta" } },
});
