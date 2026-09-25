// Отправка заявок в Telegram. Нужны переменные окружения TELEGRAM_BOT_TOKEN и TELEGRAM_CHAT_ID.
// Без них в разработке заявка пишется в лог, в продакшене возвращается ошибка.

export type DeliveryResult = { ok: true } | { ok: false; status: number; error: string };

export async function sendLead(text: string): Promise<DeliveryResult> {
  const token = process.env.TELEGRAM_BOT_TOKEN;
  const chatId = process.env.TELEGRAM_CHAT_ID;

  if (!token || !chatId) {
    if (process.env.NODE_ENV === "production") {
      console.error("[lead] TELEGRAM_BOT_TOKEN / TELEGRAM_CHAT_ID не заданы");
      return { ok: false, status: 503, error: "not_configured" };
    }
    console.log("[lead]\n" + text);
    return { ok: true };
  }

  try {
    const res = await fetch(`https://api.telegram.org/bot${token}/sendMessage`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ chat_id: chatId, text, disable_web_page_preview: true }),
    });
    if (!res.ok) {
      console.error("[lead] Telegram ответил", res.status, await res.text());
      return { ok: false, status: 502, error: "delivery" };
    }
    return { ok: true };
  } catch (e) {
    console.error("[lead] Telegram недоступен", e);
    return { ok: false, status: 502, error: "delivery" };
  }
}

export function moscowTime(): string {
  return new Date().toLocaleString("ru-RU", { timeZone: "Europe/Moscow", dateStyle: "short", timeStyle: "short" });
}
