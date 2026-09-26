// Заявки в CRM YouGile: каждая заявка — новая задача в заданной колонке.
// Нужны YOUGILE_API_KEY и YOUGILE_COLUMN_ID, получить их — scripts/yougile-setup.mjs.
// Возвращает null, если канал не настроен, иначе — удалось ли создать задачу.

const API = "https://yougile.com/api-v2";

function escapeHtml(s: string): string {
  return s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
}

export async function createYougileTask(title: string, lines: string[]): Promise<boolean | null> {
  const key = process.env.YOUGILE_API_KEY;
  const columnId = process.env.YOUGILE_COLUMN_ID;
  if (!key || !columnId) return null;

  try {
    const res = await fetch(`${API}/tasks`, {
      method: "POST",
      headers: { "Content-Type": "application/json", Authorization: `Bearer ${key}` },
      body: JSON.stringify({
        title,
        columnId,
        // Описание задачи в YouGile — HTML, переносы строк через <br>
        description: lines.map(escapeHtml).join("<br>"),
      }),
    });
    if (!res.ok) {
      console.error("[lead] YouGile ответил", res.status, await res.text());
      return false;
    }
    return true;
  } catch (e) {
    console.error("[lead] YouGile недоступен", e);
    return false;
  }
}
