import { formatPhone, isValidPhone, phoneDigits } from "@/lib/phone";
import { moscowTime, sendLead } from "@/lib/telegram";
import { PD_CONSENT_VERSION } from "@/lib/legal";

// Заявка из формы внизу главной страницы
export async function POST(request: Request) {
  let body: Record<string, unknown>;
  try {
    body = await request.json();
  } catch {
    return Response.json({ ok: false, error: "bad_json" }, { status: 400 });
  }

  const name = String(body.name ?? "").trim().slice(0, 120);
  const phone = phoneDigits(String(body.phone ?? ""));
  const comment = String(body.comment ?? "").trim().slice(0, 2000);
  const offer = String(body.offer ?? "").trim().slice(0, 80);

  if (!name || !isValidPhone(phone) || body.consent !== true) {
    return Response.json({ ok: false, error: "validation" }, { status: 422 });
  }

  const lines = [`Заявка с сайта: ${offer || "—"}`, "", `Имя: ${name}`, `Телефон: ${formatPhone(phone)}`];
  if (comment) lines.push(`Комментарий: ${comment}`);
  lines.push("", `Согласие на обработку ПД: дано (редакция ${PD_CONSENT_VERSION})`, `${moscowTime()} МСК · cargent.ru`);
  const text = lines.join("\n");

  const result = await sendLead(text);
  if (!result.ok) return Response.json({ ok: false, error: result.error }, { status: result.status });
  return Response.json({ ok: true });
}
