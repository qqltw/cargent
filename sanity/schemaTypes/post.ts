import { defineArrayMember, defineField, defineType } from "sanity";

export const post = defineType({
  name: "post",
  title: "Статья блога",
  type: "document",
  fields: [
    defineField({ name: "title", title: "Заголовок", type: "string", validation: (r) => r.required().max(120) }),
    defineField({
      name: "slug",
      title: "Адрес страницы",
      description: "Часть ссылки: cargent.ru/blog/<адрес>. Нажмите «Generate».",
      type: "slug",
      options: { source: "title", maxLength: 96 },
      validation: (r) => r.required(),
    }),
    defineField({ name: "publishedAt", title: "Дата публикации", type: "datetime", initialValue: () => new Date().toISOString() }),
    defineField({ name: "excerpt", title: "Краткое описание", description: "1–2 предложения для списка статей", type: "text", rows: 3, validation: (r) => r.max(260) }),
    defineField({
      name: "cover",
      title: "Обложка",
      type: "image",
      options: { hotspot: true },
      fields: [defineField({ name: "alt", title: "Описание картинки", type: "string" })],
    }),
    defineField({
      name: "body",
      title: "Текст статьи",
      type: "array",
      of: [
        defineArrayMember({ type: "block" }),
        defineArrayMember({
          type: "image",
          options: { hotspot: true },
          fields: [
            defineField({ name: "alt", title: "Описание картинки", type: "string" }),
            defineField({ name: "caption", title: "Подпись", type: "string" }),
          ],
        }),
      ],
    }),
  ],
  orderings: [{ title: "Сначала новые", name: "publishedDesc", by: [{ field: "publishedAt", direction: "desc" }] }],
  preview: { select: { title: "title", subtitle: "publishedAt", media: "cover" } },
});
