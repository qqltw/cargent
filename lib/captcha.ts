// Проверка токена невидимой капчи Yandex SmartCaptcha на сервере.
// Нужен SMARTCAPTCHA_SERVER_KEY, без него капча выключена и проверка всегда проходит.
// Если сервис капчи недоступен, заявку пропускаем, как советует Яндекс: лучше пропустить бота, чем потерять клиента.

const VALIDATE_URL = "https://smartcaptcha.cloud.yandex.ru/validate";

export async function verifyCaptcha(token: string, ip: string): Promise<boolean> {
  const secret = process.env.SMARTCAPTCHA_SERVER_KEY;
  if (!secret) return true;
  // Настоящая форма всегда присылает токен; без него — запрос в обход формы
  if (!token) return false;

  try {
    const res = await fetch(VALIDATE_URL, {
      method: "POST",
      body: new URLSearchParams({ secret, token, ip }),
      signal: AbortSignal.timeout(3000),
    });
    if (!res.ok) {
      console.error("[captcha] SmartCaptcha ответил", res.status, await res.text());
      return true;
    }
    const data = (await res.json()) as { status?: string };
    return data.status === "ok";
  } catch (e) {
    console.error("[captcha] SmartCaptcha недоступен", e);
    return true;
  }
}
