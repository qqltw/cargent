import { isValidPhone, formatPhone, phoneDigits } from "@/lib/phone";
import { deliverLead } from "@/lib/leads";
import { clientIp, guardForm, looksLikeBot } from "@/lib/guard";
import { verifyCaptcha } from "@/lib/captcha";
import { moscowTime } from "@/lib/telegram";
import { PD_CONSENT_VERSION } from "@/lib/legal";
import { isValidEmail, isValidName } from "@/lib/validate";
import { clampMinutes, formatNumber, monthlyPrice, tripsFor } from "@/lib/pricing";

// Заявка на демо-доступ со страницы /demo или на подключение со страницы /request
export async function POST(request: Request) {
  const blocked = guardForm(request);
  if (blocked) return blocked;

  let body: Record<string, unknown>;
  try {
    body = await request.json();
  } catch {
    return Response.json({ ok: false, error: "bad_json" }, { status: 400 });
  }

  // Бот заполнил скрытое поле или отправил форму за пару секунд: делаем вид, что всё хорошо
  if (looksLikeBot(body)) return Response.json({ ok: true });

  const email = String(body.email ?? "").trim().slice(0, 254);
  const firstName = String(body.firstName ?? "").trim().slice(0, 60);
  const lastName = String(body.lastName ?? "").trim().slice(0, 60);
  const phone = phoneDigits(String(body.phone ?? ""));

  const errors: string[] = [];
  if (!isValidEmail(email)) errors.push("email");
  if (!isValidName(firstName)) errors.push("firstName");
  if (!isValidName(lastName)) errors.push("lastName");
  if (!isValidPhone(phone)) errors.push("phone");
  if (body.consent !== true) errors.push("consent");
  if (errors.length) return Response.json({ ok: false, error: "validation", fields: errors }, { status: 422 });

  if (!(await verifyCaptcha(String(body.captcha ?? ""), clientIp(request)))) {
    return Response.json({ ok: false, error: "captcha" }, { status: 403 });
  }

  const isRequest = body.kind === "request";
  // Объём из калькулятора на главной: приходит, только если человек открыл заявку оттуда
  const minutes = body.minutes === undefined || body.minutes === null ? null : clampMinutes(Number(body.minutes));

  const result = await deliverLead({
    title: `${isRequest ? "Подключение" : "Демо"}: ${firstName} ${lastName}`,
    heading: isRequest ? "Заявка на подключение" : "Заявка на демо-доступ",
    lines: [
      `Имя: ${firstName} ${lastName}`,
      `Телефон: ${formatPhone(phone)}`,
      `Email: ${email}`,
      ...(isRequest && minutes !== null
        ? [
            `Объём: ${formatNumber(minutes)} минут в месяц (≈ ${formatNumber(tripsFor(minutes))} рейсов)`,
            `Базовый тариф по калькулятору: ${formatNumber(monthlyPrice(minutes))} ₽ в месяц`,
          ]
        : []),
      "",
      `Согласие на обработку ПД: дано (редакция ${PD_CONSENT_VERSION})`,
      `${moscowTime()} МСК · cargent.ru/${isRequest ? "request" : "demo"}`,
    ],
  });
  if (!result.ok) return Response.json({ ok: false, error: result.error }, { status: result.status });
  return Response.json({ ok: true });
}
