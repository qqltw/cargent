"use client";

import { useState, type FormEvent, type InputHTMLAttributes } from "react";
import { motion } from "motion/react";
import ConsentCheckbox from "./ConsentCheckbox";
import PhoneInput from "./PhoneInput";
import { Section, reveal } from "./ui";
import { reachGoal } from "@/lib/analytics";
import { isValidPhone } from "@/lib/phone";

const OFFERS = ["Демо-доступ на 20 минут", "Разбор процесса и расчёт тарифа"];

const AFTER = [
  "Свяжемся в течение рабочего дня и пришлём доступ к платформе",
  "Вы звоните агенту как перевозчик и пробуете поторговаться",
  "Смотрите, как он сам заносит карточку: ставку, перевозчика, запись",
];

// TODO: подтвердить ссылки на MAX и WhatsApp, почту и формат встреч
const CHANNELS = [
  { label: "Telegram", href: "https://t.me/vladislav_chebotarev", note: "@vladislav_chebotarev" },
  { label: "WhatsApp", href: "https://wa.me/79889432707", note: "+7 988 943-27-07" },
  { label: "MAX", href: "#", note: "скоро" },
];

type State = "idle" | "sending" | "done" | "error";

export default function Contact() {
  const [offer, setOffer] = useState(OFFERS[0]);
  const [state, setState] = useState<State>("idle");
  const [phone, setPhone] = useState("");
  const [phoneError, setPhoneError] = useState(false);
  const [consent, setConsent] = useState(false);
  const [consentError, setConsentError] = useState(false);

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const data = Object.fromEntries(new FormData(e.currentTarget));
    const phoneBad = !isValidPhone(phone);
    setPhoneError(phoneBad);
    setConsentError(!consent);
    if (phoneBad || !consent) return;
    setState("sending");
    try {
      const res = await fetch("/api/lead", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...data, phone, offer, consent }),
      });
      if (res.ok) reachGoal("lead_submit");
      setState(res.ok ? "done" : "error");
    } catch {
      setState("error");
    }
  }

  return (
    <Section id="contact">
      <div className="grid gap-12 lg:grid-cols-[6fr_6fr] lg:gap-16">
        <motion.div {...reveal()}>
          <p className="font-mono text-[12px] text-ash">Первый шаг</p>
          <h2 className="mt-5 max-w-[560px] text-[clamp(32px,4vw,52px)] font-normal leading-[1.1] tracking-[-0.025em] text-ink">
            Поговорите с агентом сами — <span className="text-ember">бесплатно</span>
          </h2>
          <p className="mt-6 max-w-[480px] text-[18px] leading-[1.5] text-driftwood">
            Без настройки и обязательств. Оставьте телефон — дальше всё сделаем мы.
          </p>

          <p className="mt-12 font-mono text-[12px] text-ash">Что будет после заявки</p>
          <ol className="mt-3">
            {AFTER.map((a, i) => (
              <li key={a} className="grid grid-cols-[32px_1fr] border-t border-stone py-3 text-[15px] leading-[1.5] text-ink">
                <span className="font-mono text-[12px] leading-[22px] text-ash">0{i + 1}</span>
                {a}
              </li>
            ))}
          </ol>
        </motion.div>

        <motion.div {...reveal(0.08)} className="rounded-[4px] bg-bone p-6 shadow-xl md:p-8">
          {state === "done" ? (
            <div className="flex min-h-[380px] flex-col justify-center">
              <p className="font-mono text-[12px] text-verdant">заявка отправлена</p>
              <h3 className="mt-3 text-[26px] leading-[1.25] tracking-[-0.012em] text-ink">Спасибо! Скоро позвоним.</h3>
              <p className="mt-3 text-[15px] leading-[1.5] text-driftwood">
                Обычно отвечаем в течение рабочего дня. Если срочно — напишите в Telegram.
              </p>
            </div>
          ) : (
            <form onSubmit={onSubmit} className="flex flex-col gap-4">
              <fieldset>
                <legend className="font-mono text-[12px] text-ash">Что хотите получить</legend>
                <div className="mt-3 grid gap-2 sm:grid-cols-2">
                  {OFFERS.map((o) => (
                    <button
                      key={o}
                      type="button"
                      aria-pressed={offer === o}
                      onClick={() => setOffer(o)}
                      className={`rounded-[4px] border px-3 py-2.5 text-left text-[14px] leading-[1.35] transition-colors duration-150 ${
                        offer === o ? "border-ink bg-parchment text-ink" : "border-ink/10 text-ash hover:text-ink"
                      }`}
                    >
                      {o}
                    </button>
                  ))}
                </div>
              </fieldset>

              <Field label="Имя" name="name" autoComplete="name" required />
              <label className="flex flex-col gap-1.5">
                <span className="font-mono text-[12px] text-ash">Телефон</span>
                <PhoneInput
                  name="phone"
                  digits={phone}
                  onDigitsChange={(d) => {
                    setPhone(d);
                    setPhoneError(false);
                  }}
                  aria-invalid={phoneError}
                  className={`rounded-[4px] border bg-parchment px-3 py-2.5 text-[15px] text-ink outline-none placeholder:text-mist ${
                    phoneError ? "border-crimson" : "border-ink/10 focus:border-ink/40"
                  }`}
                />
                {phoneError && <span className="text-[13px] text-crimson">Номер в формате +7 (999) 123-45-67</span>}
              </label>
              <label className="flex flex-col gap-1.5">
                <span className="font-mono text-[12px] text-ash">Комментарий</span>
                <textarea
                  name="comment"
                  rows={3}
                  placeholder="Сколько рейсов в месяц, какие направления"
                  className="resize-none rounded-[4px] border border-ink/10 bg-parchment px-3 py-2.5 text-[15px] text-ink outline-none placeholder:text-mist focus:border-ink/40"
                />
              </label>

              <ConsentCheckbox
                checked={consent}
                onChange={(v) => {
                  setConsent(v);
                  setConsentError(false);
                }}
                error={consentError ? "Без согласия мы не можем принять заявку" : undefined}
              />

              <button
                type="submit"
                disabled={state === "sending"}
                className="mt-2 rounded-[4px] bg-ink px-[1.35em] py-[0.9em] text-[14px] text-parchment transition-colors duration-150 ease-standard hover:bg-ink/85 disabled:opacity-60"
              >
                {state === "sending" ? "Отправляем…" : "Получить доступ"}
              </button>
              {state === "error" && (
                <p className="text-[14px] text-crimson">Не получилось отправить. Напишите нам в Telegram.</p>
              )}
            </form>
          )}
        </motion.div>
      </div>

      <motion.div {...reveal()} className="mt-20 grid gap-10 border-t border-stone pt-10 md:grid-cols-3">
        <div>
          <p className="font-mono text-[12px] text-ash">Написать в мессенджер</p>
          <ul className="mt-3 flex flex-wrap gap-2">
            {CHANNELS.map((c) => (
              <li key={c.label}>
                <a
                  href={c.href}
                  target={c.href.startsWith("http") ? "_blank" : undefined}
                  rel="noreferrer"
                  className="inline-flex items-center rounded-[4px] bg-linen px-3 py-2 text-[14px] text-ink transition-colors hover:bg-stone/70"
                >
                  {c.label}
                </a>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <p className="font-mono text-[12px] text-ash">Позвонить или написать</p>
          <p className="mt-3 text-[18px] text-ink">
            <a href="tel:+79889432707" className="hover:text-ember">
              +7 (988) 943-27-07
            </a>
          </p>
          <p className="mt-1 text-[15px] text-driftwood">
            <a href="mailto:hello@cargent.ru" className="hover:text-ember">
              hello@cargent.ru
            </a>{" "}
            · Владислав Чеботарев
          </p>
        </div>
        <div>
          <p className="font-mono text-[12px] text-ash">Встретиться</p>
          <p className="mt-3 text-[15px] leading-[1.5] text-ink">
            Проводим разбор онлайн или приезжаем к вам в офис — покажем агента на ваших заявках.
          </p>
        </div>
      </motion.div>
    </Section>
  );
}

function Field({
  label,
  ...props
}: { label: string } & InputHTMLAttributes<HTMLInputElement>) {
  return (
    <label className="flex flex-col gap-1.5">
      <span className="font-mono text-[12px] text-ash">{label}</span>
      <input
        {...props}
        className="rounded-[4px] border border-ink/10 bg-parchment px-3 py-2.5 text-[15px] text-ink outline-none placeholder:text-mist focus:border-ink/40"
      />
    </label>
  );
}
