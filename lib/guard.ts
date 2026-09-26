// Защита форм от ботов и наплыва запросов:
// — заявки принимаются только со своего сайта;
// — тело запроса не больше 4 КБ;
// — не больше 5 заявок за 10 минут с одного IP и 20 в минуту со всех адресов вместе.
// Счётчики в памяти процесса: на хостинге с одним постоянным процессом (Amvera) они точные,
// на бессерверном у каждого экземпляра свои, но от потока с одного адреса этого хватает.

const MAX_BODY_BYTES = 4096;

const IP_WINDOW_MS = 10 * 60 * 1000;
const IP_MAX = 5;

// Общий потолок: при атаке с тысяч адресов лимит по одному IP не спасает,
// а этот не даст завалить CRM и выбрать лимит YouGile (50 запросов в минуту)
const TOTAL_WINDOW_MS = 60 * 1000;
const TOTAL_MAX = 20;

// Человек не заполнит имя, фамилию и телефон быстрее, чем за пару секунд
const MIN_FILL_MS = 2000;

const hits = new Map<string, number[]>();
let totalHits: number[] = [];

export function clientIp(request: Request): string {
  const forwarded = request.headers.get("x-forwarded-for");
  return forwarded?.split(",")[0].trim() || request.headers.get("x-real-ip") || "unknown";
}

function reject(status: number, error: string) {
  return Response.json({ ok: false, error }, { status });
}

// Проверки до разбора тела. Возвращает Response с ошибкой, если запрос нужно отклонить, иначе null.
export function guardForm(request: Request): Response | null {
  if (Number(request.headers.get("content-length") ?? 0) > MAX_BODY_BYTES) return reject(413, "too_large");

  // Браузер всегда шлёт Origin при POST через fetch; чужой домен — значит, форму отправляют с другого сайта
  const origin = request.headers.get("origin");
  const host = request.headers.get("x-forwarded-host") ?? request.headers.get("host");
  if (origin && host) {
    let originHost = "";
    try {
      originHost = new URL(origin).host;
    } catch {}
    if (originHost !== host) return reject(403, "forbidden");
  }

  const now = Date.now();
  totalHits = totalHits.filter((t) => now - t < TOTAL_WINDOW_MS);
  if (totalHits.length >= TOTAL_MAX) return reject(429, "rate_limited");

  const ip = clientIp(request);
  const recent = (hits.get(ip) ?? []).filter((t) => now - t < IP_WINDOW_MS);
  if (recent.length >= IP_MAX) return reject(429, "rate_limited");
  recent.push(now);
  hits.set(ip, recent);
  totalHits.push(now);

  // Не даём карте расти бесконечно
  if (hits.size > 5000) {
    for (const [key, times] of hits) {
      if (times.every((t) => now - t >= IP_WINDOW_MS)) hits.delete(key);
    }
  }
  return null;
}

// Признаки бота в теле заявки: заполнено скрытое поле или форму отправили слишком быстро.
// Таким отвечаем «успешно», но заявку не доставляем — бот не узнает, что его отсеяли.
export function looksLikeBot(body: Record<string, unknown>): boolean {
  if (String(body.website ?? "")) return true;
  const elapsed = Number(body.elapsed);
  return Number.isFinite(elapsed) && elapsed < MIN_FILL_MS;
}
