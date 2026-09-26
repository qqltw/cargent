// Получение ключа API и ID колонки YouGile для заявок с сайта.
// Запуск: node scripts/yougile-setup.mjs
// Логин и пароль нужны один раз, никуда не сохраняются. Результат — две строки для переменных окружения.

import { createInterface } from "node:readline/promises";
import { stdin, stdout } from "node:process";

const API = "https://yougile.com/api-v2";
const rl = createInterface({ input: stdin, output: stdout });

async function call(path, { method = "GET", key, body } = {}) {
  const res = await fetch(API + path, {
    method,
    headers: {
      "Content-Type": "application/json",
      ...(key ? { Authorization: `Bearer ${key}` } : {}),
    },
    body: body ? JSON.stringify(body) : undefined,
  });
  const data = await res.json().catch(() => ({}));
  if (!res.ok) throw new Error(`${method} ${path}: ${res.status} ${JSON.stringify(data)}`);
  return data;
}

async function pick(items, label, title) {
  if (items.length === 0) throw new Error(`Не найдено: ${label}`);
  if (items.length === 1) {
    console.log(`${label}: ${title(items[0])}`);
    return items[0];
  }
  items.forEach((it, i) => console.log(`  ${i + 1}. ${title(it)}`));
  const n = Number(await rl.question(`${label} — номер: `));
  const it = items[n - 1];
  if (!it) throw new Error("Неверный номер");
  return it;
}

try {
  const login = await rl.question("Логин YouGile (email): ");
  const password = await rl.question("Пароль: ");

  const companies = await call("/auth/companies", { method: "POST", body: { login, password } });
  const company = await pick(companies.content ?? [], "Компания", (c) => c.name);

  const { key } = await call("/auth/keys", {
    method: "POST",
    body: { login, password, companyId: company.id },
  });

  const boards = await call("/boards?limit=1000", { key });
  const board = await pick((boards.content ?? []).filter((b) => !b.deleted), "Доска", (b) => b.title);

  const columns = await call(`/columns?boardId=${board.id}&limit=1000`, { key });
  const column = await pick(
    (columns.content ?? []).filter((c) => !c.deleted),
    "Колонка для новых заявок",
    (c) => c.title,
  );

  console.log("\nДобавьте в переменные окружения сайта:\n");
  console.log(`YOUGILE_API_KEY=${key}`);
  console.log(`YOUGILE_COLUMN_ID=${column.id}`);
} catch (e) {
  console.error("\nОшибка:", e.message);
  process.exitCode = 1;
} finally {
  rl.close();
}
