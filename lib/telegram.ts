// Отправка заявок в Telegram. Нужны переменные окружения TELEGRAM_BOT_TOKEN и TELEGRAM_CHAT_ID.
// Возвращает null, если канал не настроен, иначе — удалось ли доставить.

export async function sendTelegram(text: string): Promise<boolean | null> {
  const token = process.env.TELEGRAM_BOT_TOKEN;
  const chatId = process.env.TELEGRAM_CHAT_ID;
  if (!token || !chatId) return null;

  try {
    const res = await fetch(`https://api.telegram.org/bot${token}/sendMessage`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ chat_id: chatId, text, disable_web_page_preview: true }),
    });
    if (!res.ok) {
      console.error("[lead] Telegram ответил", res.status, await res.text());
      return false;
    }
    return true;
  } catch (e) {
    console.error("[lead] Telegram недоступен", e);
    return false;
  }
}

export function moscowTime(): string {
  return new Date().toLocaleString("ru-RU", { timeZone: "Europe/Moscow", dateStyle: "short", timeStyle: "short" });
}
