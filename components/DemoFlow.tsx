"use client";

import { useEffect, useRef, useState, type FormEvent, type ReactNode } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "motion/react";
import { InvisibleSmartCaptcha } from "@yandex/smart-captcha";
import Logo from "./Logo";
import ConsentCheckbox from "./ConsentCheckbox";
import PhoneInput from "./PhoneInput";
import { reachGoal } from "@/lib/analytics";
import { isValidPhone } from "@/lib/phone";
import { isValidEmail, isValidName } from "@/lib/validate";
import { BASE_MINUTES, BASE_PRICE, PLAN_NAMES, formatNumber, quote, type Plan } from "@/lib/pricing";

type Step = 1 | 2 | 3;

// Невидимая капча Яндекса включается, когда задан ключ клиента
const CAPTCHA_KEY = process.env.NEXT_PUBLIC_SMARTCAPTCHA_KEY ?? "";
type Errors = Partial<Record<"email" | "firstName" | "lastName" | "phone" | "consent" | "form", string>>;

// demo — демо-доступ к платформе, request — заявка на подключение из блока «Стоимость»
export type LeadKind = "demo" | "request";

const TEXT = {
  demo: {
    title: "Получите демо-доступ к\u00a0Cargent",
    lead: "Укажите рабочий email — пришлём на него доступ к платформе.",
    details: "Пришлём доступ на",
    detailsTail: "и позвоним, чтобы помочь с первым звонком агенту.",
    submit: "Получить доступ",
    done: "Свяжемся с вами в течение рабочего дня и пришлём доступ на",
  },
  request: {
    title: "Заявка на подключение Cargent",
    lead: "Укажите рабочий email — пришлём на него расчёт под ваш поток и договор.",
    details: "Пришлём расчёт на",
    detailsTail: "и позвоним, чтобы обсудить объём и условия.",
    submit: "Оставить заявку",
    done: "Свяжемся с вами в течение рабочего дня, обсудим объём и пришлём расчёт на",
  },
};

const NEXT_STEPS = [
  { title: "Созвон на 30 минут", text: "Разберём ваш процесс, направления и сколько рейсов в месяц." },
  { title: "Расчёт и договор", text: "Уточним число минут и цену, пришлём договор со всеми условиями." },
  { title: "Запуск до 7 дней", text: "Сами подключим базу перевозчиков, ATI.SU, CRM и телефонию." },
];

const PERKS = [
  { title: "20 минут полного доступа", text: "Платформа с настроенным агентом — без настройки и обязательств." },
  { title: "Звонок агенту", text: "Позвоните ему как перевозчик: услышите, как он звучит, и попробуйте поторговаться." },
  { title: "Карточка в системе", text: "После звонка агент сам заносит ставку, перевозчика и запись разговора." },
];

// Объём и тариф, выбранные в блоке «Стоимость» на главной
export type Volume = { trips: number; minutes: number };

export default function DemoFlow({
  kind = "demo",
  volume,
  plan,
}: {
  kind?: LeadKind;
  volume?: Volume;
  plan?: Plan;
}) {
  const text = TEXT[kind];
  const [step, setStep] = useState<Step>(1);
  const [email, setEmail] = useState("");
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [phone, setPhone] = useState("");
  const [consent, setConsent] = useState(false);
  const [website, setWebsite] = useState(""); // ловушка для ботов
  const [errors, setErrors] = useState<Errors>({});
  const [sending, setSending] = useState(false);
  const [captchaVisible, setCaptchaVisible] = useState(false);
  // Когда открылся шаг 2: слишком быструю отправку сервер считает ботом
  const detailsShownAt = useRef(0);
  // Токен уже получен: закрытие окна капчи после решения не должно сбрасывать отправку
  const captchaPassed = useRef(false);
  // Капча не загрузилась или сервис недоступен: дальше отправляем без токена, решает сервер
  const captchaFailed = useRef(false);
  const firstFieldRef = useRef<HTMLInputElement>(null);

  // Кнопка «назад» в браузере возвращает на шаг с email
  useEffect(() => {
    const onPop = () => setStep((s) => (s === 2 ? 1 : s));
    window.addEventListener("popstate", onPop);
    return () => window.removeEventListener("popstate", onPop);
  }, []);

  useEffect(() => {
    firstFieldRef.current?.focus();
  }, [step]);

  // Ошибку поля убираем сразу при правке, чтобы кнопка не «уезжала» из-под курсора в момент клика
  function clearError(field: keyof Errors) {
    setErrors((er) => (er[field] || er.form ? { ...er, [field]: undefined, form: undefined } : er));
  }

  function submitEmail(e: FormEvent) {
    e.preventDefault();
    if (!isValidEmail(email)) {
      setErrors({ email: "Проверьте email — например, name@company.ru" });
      return;
    }
    setErrors({});
    reachGoal(kind === "demo" ? "demo_email" : "request_email");
    detailsShownAt.current = Date.now();
    window.history.pushState({ step: 2 }, "");
    setStep(2);
  }

  function submitDetails(e: FormEvent) {
    e.preventDefault();
    const next: Errors = {};
    if (!isValidName(firstName)) next.firstName = "Укажите имя";
    if (!isValidName(lastName)) next.lastName = "Укажите фамилию";
    if (!isValidPhone(phone)) next.phone = "Номер в формате +7 (999) 123-45-67";
    if (!consent) next.consent = "Без согласия мы не можем принять заявку";
    setErrors(next);
    if (Object.keys(next).length) return;

    setSending(true);
    // С капчей заявка уйдёт из onSuccess, когда Яндекс выдаст токен
    captchaPassed.current = false;
    if (CAPTCHA_KEY && !captchaFailed.current) setCaptchaVisible(true);
    else sendLead("");
  }

  // Сбой может случиться и до нажатия кнопки, тогда только запоминаем его
  function onCaptchaFailure() {
    captchaFailed.current = true;
    if (captchaVisible && !captchaPassed.current) sendLead("");
  }

  async function sendLead(captcha: string) {
    captchaPassed.current = true;
    setCaptchaVisible(false);
    setSending(true);
    try {
      const res = await fetch("/api/demo", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          email,
          firstName,
          lastName,
          phone,
          consent,
          website,
          captcha,
          kind,
          plan,
          trips: volume?.trips,
          minutes: volume?.minutes,
          elapsed: Date.now() - detailsShownAt.current,
        }),
      });
      if (!res.ok) throw new Error(String(res.status));
      reachGoal(kind === "demo" ? "demo_submit" : "request_submit");
      setStep(3);
    } catch {
      setErrors({ form: "Не получилось отправить заявку. Попробуйте ещё раз или напишите нам в Telegram." });
    } finally {
      setSending(false);
    }
  }

  return (
    <div className="flex min-h-dvh flex-col">
      <header className="px-4 md:px-6">
        <div className="mx-auto flex h-[52px] max-w-[1300px] items-center justify-between">
          <Link href="/" aria-label="Cargent — на главную" className="text-ink">
            <Logo className="h-[20px] w-auto" />
          </Link>
          <Link href="/" className="text-[14px] text-ink/60 transition-colors hover:text-ink">
            ← Вернуться на сайт
          </Link>
        </div>
      </header>

      <main className="flex-1 px-4 pb-16 pt-10 md:px-6 md:pt-20">
        <div className="mx-auto grid max-w-[1300px] gap-12 lg:grid-cols-[6fr_5fr] lg:gap-20">
          <div className="max-w-[520px]">
            {step < 3 && <Progress step={step} />}

            <AnimatePresence mode="wait">
              {step === 1 && (
                <Pane key="email">
                  <h1 className="text-[clamp(32px,4vw,48px)] font-normal leading-[1.1] tracking-[-0.025em] text-ink">
                    {text.title}
                  </h1>
                  <p className="mt-4 text-[18px] leading-[1.5] text-driftwood">{text.lead}</p>
                  <form onSubmit={submitEmail} noValidate className="ym-hide-content mt-10 flex flex-col gap-5">
                    <Field label="Рабочий email" error={errors.email}>
                      <input
                        ref={firstFieldRef}
                        type="email"
                        name="email"
                        autoComplete="email"
                        inputMode="email"
                        placeholder="name@company.ru"
                        value={email}
                        onChange={(e) => {
                          setEmail(e.target.value);
                          clearError("email");
                        }}
                        aria-invalid={!!errors.email}
                        className={inputClass(!!errors.email)}
                      />
                    </Field>
                    <SubmitButton>Продолжить</SubmitButton>
                  </form>
                </Pane>
              )}

              {step === 2 && (
                <Pane key="details">
                  <h1 className="text-[clamp(32px,4vw,48px)] font-normal leading-[1.1] tracking-[-0.025em] text-ink">
                    Как к вам обращаться?
                  </h1>
                  <p className="mt-4 text-[18px] leading-[1.5] text-driftwood">
                    {text.details} <span className="text-ink">{email}</span> {text.detailsTail}
                  </p>
                  <form onSubmit={submitDetails} noValidate className="ym-hide-content mt-10 flex flex-col gap-5">
                    <div className="grid gap-5 sm:grid-cols-2">
                      <Field label="Имя" error={errors.firstName}>
                        <input
                          ref={firstFieldRef}
                          name="firstName"
                          autoComplete="given-name"
                          value={firstName}
                          onChange={(e) => {
                            setFirstName(e.target.value);
                            clearError("firstName");
                          }}
                          aria-invalid={!!errors.firstName}
                          className={inputClass(!!errors.firstName)}
                        />
                      </Field>
                      <Field label="Фамилия" error={errors.lastName}>
                        <input
                          name="lastName"
                          autoComplete="family-name"
                          value={lastName}
                          onChange={(e) => {
                            setLastName(e.target.value);
                            clearError("lastName");
                          }}
                          aria-invalid={!!errors.lastName}
                          className={inputClass(!!errors.lastName)}
                        />
                      </Field>
                    </div>
                    <Field label="Телефон" error={errors.phone}>
                      <PhoneInput
                        name="phone"
                        digits={phone}
                        onDigitsChange={(d) => {
                          setPhone(d);
                          clearError("phone");
                        }}
                        onBlur={() => {
                          if (phone && !isValidPhone(phone))
                            setErrors((er) => ({ ...er, phone: "Номер в формате +7 (999) 123-45-67" }));
                        }}
                        aria-invalid={!!errors.phone}
                        className={inputClass(!!errors.phone)}
                      />
                    </Field>

                    <input
                      type="text"
                      name="website"
                      tabIndex={-1}
                      autoComplete="off"
                      value={website}
                      onChange={(e) => setWebsite(e.target.value)}
                      className="hidden"
                      aria-hidden="true"
                    />

                    <ConsentCheckbox
                      checked={consent}
                      onChange={(v) => {
                        setConsent(v);
                        clearError("consent");
                      }}
                      error={errors.consent}
                    />

                    <SubmitButton disabled={sending}>{sending ? "Отправляем…" : text.submit}</SubmitButton>
                    {errors.form && <p className="text-[14px] text-crimson">{errors.form}</p>}

                    {CAPTCHA_KEY && (
                      <>
                        <InvisibleSmartCaptcha
                          sitekey={CAPTCHA_KEY}
                          language="ru"
                          hideShield
                          visible={captchaVisible}
                          onSuccess={sendLead}
                          // Закрыл задание, не решив его: даём нажать кнопку ещё раз
                          onChallengeHidden={() => {
                            if (captchaPassed.current) return;
                            setCaptchaVisible(false);
                            setSending(false);
                          }}
                          // Скрипт капчи заблокирован или сервис недоступен: форма не должна зависнуть
                          onNetworkError={onCaptchaFailure}
                          onJavascriptError={onCaptchaFailure}
                        />
                        {/* Яндекс требует сообщать об обработке данных, если значок капчи скрыт */}
                        <p className="text-[13px] leading-[1.5] text-ink/70">
                          Форма защищена Yandex SmartCaptcha.{" "}
                          <a
                            href="https://yandex.ru/legal/smartcaptcha_notice/"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="underline underline-offset-4 hover:text-ink"
                          >
                            Условия обработки данных
                          </a>
                        </p>
                      </>
                    )}

                    <button
                      type="button"
                      onClick={() => window.history.back()}
                      className="self-start text-[14px] text-ash transition-colors hover:text-ink"
                    >
                      ← Изменить email
                    </button>
                  </form>
                </Pane>
              )}

              {step === 3 && (
                <Pane key="done">
                  <p className="text-[13px] text-ink/70">Заявка принята</p>
                  <h1 className="mt-5 text-[clamp(32px,4vw,48px)] font-normal leading-[1.1] tracking-[-0.025em] text-ink">
                    Спасибо, {firstName}!
                  </h1>
                  <p className="mt-4 text-[18px] leading-[1.5] text-driftwood">
                    {text.done}{" "}
                    <span className="text-ink">{email}</span>.
                  </p>
                  <div className="mt-10 flex flex-wrap gap-2">
                    <Link
                      href="/"
                      className="inline-flex items-center rounded-[4px] bg-ink px-[1.35em] py-[0.8em] text-[14px] text-parchment transition-colors duration-150 hover:bg-ink/85"
                    >
                      Вернуться на сайт
                    </Link>
                    <a
                      href="https://t.me/vladislav_chebotarev"
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center rounded-[4px] bg-linen px-[1.35em] py-[0.8em] text-[14px] text-ink transition-colors duration-150 hover:bg-stone/70"
                    >
                      Написать в Telegram
                    </a>
                  </div>
                </Pane>
              )}
            </AnimatePresence>
          </div>

          {kind === "demo" ? (
            <aside className="self-start rounded-[4px] bg-bone p-6 md:p-8">
              <p className="text-[13px] text-ink/70">Что вы получите</p>
              <Steps items={PERKS} />
              <p className="mt-2 border-t border-ink/[0.08] pt-4 text-[14px] leading-[1.5] text-ash">
                Внедрение бесплатно. Если решите подключаться — запуск на ваших заявках до&nbsp;7&nbsp;дней.
              </p>
            </aside>
          ) : (
            <aside className="self-start rounded-[4px] bg-bone p-6 md:p-8">
              {(volume || plan) && (
                <div className="mb-8">
                  <p className="text-[13px] text-ink/70">{volume ? "Ваш объём" : "Тариф"}</p>
                  {volume && (
                    <>
                      <p className="mt-3 text-[24px] leading-[1.25] tracking-[-0.015em] text-ink">
                        {formatNumber(volume.trips)} рейсов в месяц
                      </p>
                      <p className="mt-2 text-[15px] leading-[1.5] text-driftwood">
                        ≈ {formatNumber(volume.minutes)} минут разговоров
                        {plan && <>, тариф {PLAN_NAMES[plan]}</>}
                      </p>
                    </>
                  )}
                  {!volume && plan && (
                    <p className="mt-3 text-[24px] leading-[1.25] tracking-[-0.015em] text-ink">{PLAN_NAMES[plan]}</p>
                  )}
                  <Link href="/#pricing" className="mt-3 inline-block text-[14px] text-ash transition-colors hover:text-ink">
                    Изменить
                  </Link>
                </div>
              )}
              <p className="text-[13px] text-ink/70">Что дальше</p>
              <Steps items={NEXT_STEPS} />
              <p className="mt-2 border-t border-ink/[0.08] pt-4 text-[14px] leading-[1.5] text-ash">
                {plan === "enterprise"
                  ? "Цену минуты и условия рассчитаем под ваш объём. Внедрение бесплатно."
                  : volume
                    ? `По вашему объёму — ≈ ${formatNumber(quote(volume.minutes).price)}\u00a0₽ в месяц. Внедрение бесплатно.`
                    : `Базовый тариф — ${formatNumber(BASE_PRICE)}\u00a0₽ в месяц за ${formatNumber(BASE_MINUTES)} минут. Внедрение бесплатно.`}
              </p>
            </aside>
          )}
        </div>
      </main>
    </div>
  );
}

function Steps({ items }: { items: { title: string; text: string }[] }) {
  return (
    <ol className="mt-4">
      {items.map((p, i) => (
        <li key={p.title} className="grid grid-cols-[32px_1fr] border-t border-ink/[0.08] py-4">
          <span className="text-[13px] leading-[24px] text-ink/70">0{i + 1}</span>
          <div>
            <p className="text-[16px] leading-[1.5] text-ink">{p.title}</p>
            <p className="mt-1 text-[14px] leading-[1.5] text-driftwood">{p.text}</p>
          </div>
        </li>
      ))}
    </ol>
  );
}

function Progress({ step }: { step: Step }) {
  return (
    <div className="mb-10">
      <p className="text-[13px] text-ink/70">Шаг {step} из 2</p>
      <div className="mt-3 grid grid-cols-2 gap-1.5">
        {[1, 2].map((n) => (
          <span
            key={n}
            className={`h-[2px] transition-colors duration-300 ${n <= step ? "bg-ink" : "bg-stone"}`}
          />
        ))}
      </div>
    </div>
  );
}

function Pane({ children }: { children: ReactNode }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -6 }}
      transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
    >
      {children}
    </motion.div>
  );
}

function Field({ label, error, children }: { label: string; error?: string; children: ReactNode }) {
  return (
    <label className="flex flex-col gap-1.5">
      <span className="text-[13px] text-ink/70">{label}</span>
      {children}
      {error && <span className="text-[13px] text-crimson">{error}</span>}
    </label>
  );
}

function SubmitButton({ children, disabled }: { children: ReactNode; disabled?: boolean }) {
  return (
    <button
      type="submit"
      disabled={disabled}
      className="rounded-[4px] bg-ink px-[1.35em] py-[0.95em] text-[15px] text-parchment transition-colors duration-150 ease-standard hover:bg-ink/85 disabled:opacity-60"
    >
      {children}
    </button>
  );
}

// ym-disable-keys: вебвизор Метрики не записывает нажатия клавиш в полях с персональными данными
function inputClass(invalid: boolean) {
  return `ym-disable-keys h-12 rounded-[4px] border bg-transparent px-3.5 text-[16px] text-ink outline-none transition-colors placeholder:text-mist ${
    invalid ? "border-crimson" : "border-ink/15 focus:border-ink/50"
  }`;
}
