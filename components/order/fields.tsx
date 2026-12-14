"use client";

import { useEffect, useId, useRef } from "react";
import { limits, type OrderErrors } from "@/lib/order";
import { site } from "@/content/site";

/**
 * Общие куски форм заказа.
 * tone="accent" — поля на жёлтом фоне (тёмная заливка),
 * tone="dark" — поля на тёмном фоне (прозрачные с обводкой).
 */
export type Tone = "accent" | "dark";

export const fieldClass = (tone: Tone) =>
  `min-h-[52px] w-full rounded-[14px] px-4 text-[16px] font-medium text-cream sm:min-h-[54px] sm:rounded-2xl sm:px-[18px] sm:text-[17px] aria-[invalid=true]:outline-3 aria-[invalid=true]:outline-offset-2 ${
    tone === "accent"
      ? "border-0 bg-ink aria-[invalid=true]:outline-[#8A1027]"
      : "border-2 border-line-strong bg-transparent focus:border-cream aria-[invalid=true]:outline-hot"
  }`;

export const labelClass = "flex flex-col gap-1.5 text-[13px] font-extrabold sm:gap-2 sm:text-[14px]";

const errorColor = (tone: Tone) => (tone === "accent" ? "text-[#6E0B1E]" : "text-hot");

/** Подпись под полем с ошибкой */
export function FieldError({ id, message, tone }: { id: string; message?: string; tone: Tone }) {
  if (!message) return null;
  return (
    <span id={id} className={`flex items-start gap-1.5 text-[13px] leading-[1.35] font-bold ${errorColor(tone)}`}>
      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2.6} strokeLinecap="round" aria-hidden="true" className="mt-px shrink-0">
        <circle cx="12" cy="12" r="9" />
        <path d="M12 7.5v5.5M12 16.5v.01" />
      </svg>
      {message}
    </span>
  );
}

/** Сообщение от сервера под кнопкой отправки */
export function ServerError({ message, tone }: { message: string; tone: Tone }) {
  return (
    <p role="status" aria-live="polite" className={`text-[14px] font-bold empty:hidden ${errorColor(tone)}`}>
      {message}
    </p>
  );
}

/**
 * Имя, контакт, согласие на обработку данных и скрытая ловушка для ботов.
 * Поля неуправляемые: значения забираются из FormData при отправке.
 */
export function ContactFields({
  tone,
  errors,
  showName = true,
}: {
  tone: Tone;
  errors: OrderErrors;
  showName?: boolean;
}) {
  const id = useId();
  const field = fieldClass(tone);
  const contactErr = `${id}-contact-error`;
  const consentErr = `${id}-consent-error`;

  return (
    <>
      <div className={`grid gap-3.5 ${showName ? "sm:grid-cols-2" : ""}`}>
        {showName && (
          <label className={labelClass}>
            Как тебя зовут
            <input name="name" type="text" autoComplete="given-name" maxLength={limits.name} placeholder="Саня" className={field} />
          </label>
        )}
        <label className={labelClass}>
          Телефон или Telegram
          <input
            name="contact"
            type="text"
            autoComplete="tel"
            maxLength={limits.contact}
            placeholder="@username"
            required
            aria-invalid={errors.contact ? true : undefined}
            aria-describedby={errors.contact ? contactErr : undefined}
            className={field}
          />
          <FieldError id={contactErr} message={errors.contact} tone={tone} />
        </label>
      </div>

      {/* Ловушка для ботов: людям не видна */}
      <div aria-hidden="true" className="absolute -left-[9999px] h-px w-px overflow-hidden">
        <label>
          Не заполняй это поле
          <input name="website" type="text" tabIndex={-1} autoComplete="off" />
        </label>
      </div>

      <div className="flex flex-col gap-1.5">
        <label className="flex cursor-pointer items-start gap-3 text-[13px] leading-[1.45] font-medium">
          <input
            name="consent"
            type="checkbox"
            required
            aria-invalid={errors.consent ? true : undefined}
            aria-describedby={errors.consent ? consentErr : undefined}
            className={`mt-0.5 size-5 shrink-0 cursor-pointer ${tone === "accent" ? "accent-ink" : "accent-accent"}`}
          />
          <span>Соглашаюсь на обработку персональных данных. Спамить не будем, честно.</span>
        </label>
        <FieldError id={consentErr} message={errors.consent} tone={tone} />
      </div>
    </>
  );
}

/** Достаёт из формы контактные поля в виде объекта */
export function readContact(form: HTMLFormElement) {
  const fd = new FormData(form);
  const get = (k: string) => (typeof fd.get(k) === "string" ? (fd.get(k) as string) : "");
  return {
    name: get("name"),
    contact: get("contact"),
    consent: fd.get("consent") === "on",
    website: get("website"),
  };
}

/** Экран «Заявка у братьев!» после успешной отправки */
export function SuccessPanel({ onAgain, className = "" }: { onAgain: () => void; className?: string }) {
  const ref = useRef<HTMLHeadingElement>(null);
  useEffect(() => ref.current?.focus(), []);

  return (
    <div className={`flex min-w-0 flex-col items-start justify-center gap-4 rounded-[22px] bg-ink p-6 text-cream sm:p-10 ${className}`}>
      <h3
        ref={ref}
        tabIndex={-1}
        className="font-display text-[28px] leading-none font-black tracking-[-0.02em] text-accent outline-none sm:text-[40px]"
      >
        Заявка у братьев!
      </h3>
      <p className="text-[16px] leading-[1.55] text-cream-2 sm:text-[18px]">
        Скоро напишем, обсудим цветы и цену. Если горит — пиши сразу в Telegram{" "}
        <a href={site.telegram.url} className="font-bold text-cream underline underline-offset-4 hover:text-accent">
          @{site.telegram.handle}
        </a>
        .
      </p>
      <button
        type="button"
        onClick={onAgain}
        className="mt-2 min-h-12 cursor-pointer rounded-full border-2 border-cream px-6 text-[15px] font-extrabold transition-colors hover:border-accent hover:text-accent"
      >
        Отправить ещё одну
      </button>
    </div>
  );
}

/** Чип-переключатель (aria-pressed) на тёмном фоне */
export function chipClass(on: boolean, onColor: "accent" | "cream" | "hot" = "accent") {
  const active = {
    accent: "border-accent bg-accent text-on-accent",
    cream: "border-cream bg-cream text-ink",
    hot: "border-hot bg-hot text-ink",
  }[onColor];
  return `inline-flex min-h-11 cursor-pointer items-center gap-2 rounded-full border-2 px-4 text-[14px] font-extrabold transition-colors ${
    on ? active : "border-line-strong text-cream hover:border-cream"
  }`;
}
