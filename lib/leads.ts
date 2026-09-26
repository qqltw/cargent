import { sendTelegram } from "./telegram";
import { createYougileTask } from "./yougile";

export type DeliveryResult = { ok: true } | { ok: false; status: number; error: string };

export type Lead = {
  // Заголовок задачи в CRM, например «Демо: Иван Петров»
  title: string;
  // Первая строка сообщения в Telegram, например «Заявка на демо-доступ»
  heading: string;
  lines: string[];
};

// Заявка уходит задачей в YouGile, в Telegram — уведомление.
// Telegram — зарубежный сервис, поэтому персональные данные туда уходят, только если заявку
// не удалось положить в CRM: иначе она бы потерялась.
// Без настроенных каналов в разработке заявка пишется в лог, в продакшене возвращается ошибка.
export async function deliverLead(lead: Lead): Promise<DeliveryResult> {
  const crm = await createYougileTask(lead.title, lead.lines);
  const telegram = await sendTelegram(
    crm ? `${lead.heading}\n\nЗадача создана в YouGile.` : [lead.heading, "", ...lead.lines].join("\n"),
  );

  if (crm === null && telegram === null) {
    if (process.env.NODE_ENV === "production") {
      console.error("[lead] не настроен ни один канал: YOUGILE_* или TELEGRAM_*");
      return { ok: false, status: 503, error: "not_configured" };
    }
    console.log("[lead] " + lead.title + "\n" + lead.lines.join("\n"));
    return { ok: true };
  }

  if (crm || telegram) return { ok: true };
  return { ok: false, status: 502, error: "delivery" };
}
