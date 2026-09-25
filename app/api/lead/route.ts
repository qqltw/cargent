// Заявка с сайта. Если заданы TELEGRAM_BOT_TOKEN и TELEGRAM_CHAT_ID — пересылаем в Telegram,
// иначе только пишем в лог сервера.
export async function POST(request: Request) {
  let body: { name?: unknown; phone?: unknown; comment?: unknown; offer?: unknown };
  try {
    body = await request.json();
  } catch {
    return Response.json({ ok: false, error: "bad_json" }, { status: 400 });
  }

  const name = String(body.name ?? "").trim().slice(0, 120);
  const phone = String(body.phone ?? "").trim().slice(0, 40);
  const comment = String(body.comment ?? "").trim().slice(0, 2000);
  const offer = String(body.offer ?? "").trim().slice(0, 80);

  if (!name || phone.replace(/\D/g, "").length < 10) {
    return Response.json({ ok: false, error: "validation" }, { status: 422 });
  }

  const text = [`Заявка с сайта: ${offer || "—"}`, `Имя: ${name}`, `Телефон: ${phone}`, comment && `Комментарий: ${comment}`]
    .filter(Boolean)
    .join("\n");

  const token = process.env.TELEGRAM_BOT_TOKEN;
  const chatId = process.env.TELEGRAM_CHAT_ID;

  if (token && chatId) {
    const res = await fetch(`https://api.telegram.org/bot${token}/sendMessage`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ chat_id: chatId, text }),
    });
    if (!res.ok) return Response.json({ ok: false, error: "delivery" }, { status: 502 });
  } else {
    console.log("[lead]", text);
  }

  return Response.json({ ok: true });
}
