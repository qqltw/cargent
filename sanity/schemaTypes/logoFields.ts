import { defineField } from "sanity";

// Общие поля для сущностей с логотипом
export const nameField = defineField({ name: "name", title: "Название", type: "string", validation: (r) => r.required() });

export const logoField = defineField({
  name: "logo",
  title: "Логотип",
  description: "PNG или SVG на прозрачном фоне, без лишних полей вокруг",
  type: "image",
});

export const orderField = defineField({ name: "order", title: "Порядок", description: "Меньше — левее/выше", type: "number", initialValue: 10 });
