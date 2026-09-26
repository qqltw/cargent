// Защита форм: заявки принимаются только со своего сайта и не чаще лимита с одного IP.
// Возвращает Response с ошибкой, если запрос нужно отклонить, иначе null.

const WINDOW_MS = 10 * 60 * 1000;
const MAX_PER_WINDOW = 5;

// Счётчик в памяти процесса: на бессерверном хостинге у каждого экземпляра свой,
// но от потока заявок с одного адреса этого хватает
const hits = new Map<string, number[]>();

function clientIp(request: Request): string {
  const forwarded = request.headers.get("x-forwarded-for");
  return forwarded?.split(",")[0].trim() || request.headers.get("x-real-ip") || "unknown";
}

export function guardForm(request: Request): Response | null {
  // Браузер всегда шлёт Origin при POST через fetch; чужой домен — значит, форму отправляют с другого сайта
  const origin = request.headers.get("origin");
  const host = request.headers.get("x-forwarded-host") ?? request.headers.get("host");
  if (origin && host) {
    let originHost = "";
    try {
      originHost = new URL(origin).host;
    } catch {}
    if (originHost !== host) return Response.json({ ok: false, error: "forbidden" }, { status: 403 });
  }

  const now = Date.now();
  const ip = clientIp(request);
  const recent = (hits.get(ip) ?? []).filter((t) => now - t < WINDOW_MS);
  if (recent.length >= MAX_PER_WINDOW) {
    return Response.json({ ok: false, error: "rate_limited" }, { status: 429 });
  }
  recent.push(now);
  hits.set(ip, recent);

  // Не даём карте расти бесконечно
  if (hits.size > 5000) {
    for (const [key, times] of hits) {
      if (times.every((t) => now - t >= WINDOW_MS)) hits.delete(key);
    }
  }
  return null;
}
