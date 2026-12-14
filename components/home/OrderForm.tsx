"use client";

import { useSearchParams } from "next/navigation";
import { Suspense, useEffect, useRef, useState } from "react";
import { home } from "@/content/home";
import { site } from "@/content/site";
import {
  limits,
  normalizeOrder,
  validateOrder,
  type OrderErrors,
} from "@/lib/order";
import { Close } from "../icons";

/*
 * Форма заказа → POST /api/order → Telegram братьев.
 *
 * Повод и способ получения — настоящие radio-кнопки, стилизованные под чипы:
 * так они работают с клавиатуры и сами попадают в данные формы.
 */

const field =
  "min-h-[52px] w-full rounded-[14px] border-0 bg-ink px-4 text-[16px] font-medium text-cream sm:min-h-[54px] sm:rounded-2xl sm:px-[18px] sm:text-[17px] aria-[invalid=true]:outline-3 aria-[invalid=true]:outline-offset-2 aria-[invalid=true]:outline-[#8A1027]";
const label = "flex flex-col gap-1.5 text-[13px] font-extrabold sm:gap-2 sm:text-[14px]";

type Status = "idle" | "sending" | "success" | "error";

/** Подпись под полем с ошибкой */
function FieldError({ id, message }: { id: string; message?: string }) {
  if (!message) return null;
  return (
    <span id={id} className="flex items-start gap-1.5 text-[13px] leading-[1.35] font-bold text-[#6E0B1E]">
      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2.6} strokeLinecap="round" aria-hidden="true" className="mt-px shrink-0">
        <circle cx="12" cy="12" r="9" />
        <path d="M12 7.5v5.5M12 16.5v.01" />
      </svg>
      {message}
    </span>
  );
}

/**
 * Читает ?bouquet=… из адреса (его ставит кнопка «Хочу такой» на карточке)
 * и передаёт название букета в форму.
 */
function BouquetFromQuery({ onPick }: { onPick: (name: string) => void }) {
  const value = useSearchParams().get("bouquet");
  useEffect(() => {
    if (value) onPick(value.slice(0, limits.bouquet));
  }, [value, onPick]);
  return null;
}

export function OrderForm() {
  const [status, setStatus] = useState<Status>("idle");
  const [errors, setErrors] = useState<OrderErrors>({});
  const [serverError, setServerError] = useState("");
  const [bouquet, setBouquet] = useState("");
  const formRef = useRef<HTMLFormElement>(null);
  const successRef = useRef<HTMLHeadingElement>(null);

  useEffect(() => {
    if (status === "success") successRef.current?.focus();
  }, [status]);

  function clearBouquet() {
    setBouquet("");
    const url = new URL(window.location.href);
    url.searchParams.delete("bouquet");
    window.history.replaceState(null, "", url);
  }

  function focusFirstError(errs: OrderErrors) {
    const first = (["contact", "date", "consent"] as const).find((k) => errs[k]);
    if (first) formRef.current?.querySelector<HTMLElement>(`[name="${first}"]`)?.focus();
  }

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (status === "sending") return;

    const data = Object.fromEntries(new FormData(e.currentTarget));
    const order = normalizeOrder({ ...data, consent: data.consent === "on" });
    const errs = validateOrder(order);
    setErrors(errs);
    setServerError("");
    if (Object.keys(errs).length > 0) {
      focusFirstError(errs);
      return;
    }

    setStatus("sending");
    try {
      const res = await fetch("/api/order", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(order),
      });
      const body = (await res.json().catch(() => ({}))) as {
        ok?: boolean;
        error?: string;
        errors?: OrderErrors;
      };

      if (res.ok && body.ok) {
        setStatus("success");
        return;
      }
      if (body.errors) {
        setErrors(body.errors);
        focusFirstError(body.errors);
      }
      setServerError(body.error ?? (body.errors ? "" : "Что-то пошло не так. Попробуй ещё раз."));
      setStatus("error");
    } catch {
      setServerError("Нет связи. Проверь интернет и попробуй ещё раз.");
      setStatus("error");
    }
  }

  function startOver() {
    formRef.current?.reset();
    clearBouquet();
    setErrors({});
    setServerError("");
    setStatus("idle");
  }

  if (status === "success") {
    return (
      <div className="flex min-w-0 flex-col items-start justify-center gap-4 rounded-[22px] bg-ink p-6 text-cream sm:p-10">
        <h3
          ref={successRef}
          tabIndex={-1}
          className="font-display text-[28px] font-black leading-[1] tracking-[-0.02em] text-accent outline-none sm:text-[40px]"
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
          onClick={startOver}
          className="mt-2 min-h-12 cursor-pointer rounded-full border-2 border-cream px-6 text-[15px] font-extrabold transition-colors hover:border-accent hover:text-accent"
        >
          Отправить ещё одну
        </button>
      </div>
    );
  }

  const sending = status === "sending";

  return (
    <form
      ref={formRef}
      onSubmit={handleSubmit}
      noValidate
      aria-busy={sending}
      className="relative flex min-w-0 flex-col gap-3.5 sm:gap-[18px]"
    >
      <Suspense fallback={null}>
        <BouquetFromQuery onPick={setBouquet} />
      </Suspense>

      {bouquet && (
        <div className="flex items-center justify-between gap-3 rounded-2xl bg-ink px-4 py-3 text-cream sm:px-[18px]">
          <p className="min-w-0 text-[15px] font-bold">
            <span className="text-muted">Букет: </span>
            {bouquet}
          </p>
          <input type="hidden" name="bouquet" value={bouquet} />
          <button
            type="button"
            onClick={clearBouquet}
            aria-label={`Убрать букет «${bouquet}»`}
            className="flex size-9 shrink-0 cursor-pointer items-center justify-center rounded-full border-2 border-line-strong hover:border-accent hover:text-accent"
          >
            <Close size={16} />
          </button>
        </div>
      )}

      <div className="grid gap-3.5 sm:grid-cols-2">
        <label className={label}>
          Как тебя зовут
          <input
            name="name"
            type="text"
            autoComplete="given-name"
            maxLength={limits.name}
            placeholder="Саня"
            className={field}
          />
        </label>
        <label className={label}>
          Телефон или Telegram
          <input
            name="contact"
            type="text"
            autoComplete="tel"
            maxLength={limits.contact}
            placeholder="@username"
            required
            aria-invalid={errors.contact ? true : undefined}
            aria-describedby={errors.contact ? "contact-error" : undefined}
            className={field}
          />
          <FieldError id="contact-error" message={errors.contact} />
        </label>
      </div>

      <fieldset className="flex flex-col gap-2.5">
        <legend className="mb-2.5 text-[13px] font-extrabold sm:text-[14px]">Повод</legend>
        <div className="flex flex-wrap gap-2">
          {home.order.reasons.map((reason, i) => (
            <label key={reason} className="cursor-pointer">
              <input
                type="radio"
                name="reason"
                value={reason}
                defaultChecked={i === 0}
                className="peer sr-only"
              />
              <span className="inline-flex min-h-11 items-center rounded-full border-2 border-ink px-[18px] text-[15px] font-extrabold text-ink transition-colors peer-checked:bg-ink peer-checked:text-accent peer-focus-visible:outline-3 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-ink">
                {reason}
              </span>
            </label>
          ))}
        </div>
      </fieldset>

      <label className={label}>
        Какие цветы любишь, какие нет
        <textarea
          name="flowers"
          rows={4}
          maxLength={limits.flowers}
          placeholder="Обожает пионы и всё синее. Только без гвоздик, пожалуйста"
          className={`${field} resize-y py-3.5 leading-[1.5] sm:py-4`}
        />
      </label>

      <div className="grid gap-3.5 sm:grid-cols-2">
        <label className={label}>
          Бюджет, плюс-минус
          <input
            name="budget"
            type="text"
            inputMode="numeric"
            maxLength={limits.budget}
            placeholder="₽"
            className={field}
          />
        </label>
        <label className={label}>
          Когда нужно
          <input
            name="date"
            type="date"
            aria-invalid={errors.date ? true : undefined}
            aria-describedby={errors.date ? "date-error" : undefined}
            className={`${field} [color-scheme:dark]`}
          />
          <FieldError id="date-error" message={errors.date} />
        </label>
      </div>

      <fieldset>
        <legend className="sr-only">Способ получения</legend>
        <div className="grid grid-cols-2 gap-2 rounded-[18px] bg-ink/12 p-1.5">
          {[
            { value: "delivery", text: "Курьер по Москве" },
            { value: "pickup", text: "Заберу сам" },
          ].map((opt, i) => (
            <label key={opt.value} className="cursor-pointer">
              <input
                type="radio"
                name="delivery"
                value={opt.value}
                defaultChecked={i === 0}
                className="peer sr-only"
              />
              <span className="flex min-h-[50px] items-center justify-center rounded-[14px] px-2 text-center text-[14px] font-extrabold text-ink transition-colors peer-checked:bg-ink peer-checked:text-cream peer-focus-visible:outline-3 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-ink sm:text-[15px]">
                {opt.text}
              </span>
            </label>
          ))}
        </div>
      </fieldset>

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
            aria-describedby={errors.consent ? "consent-error" : undefined}
            className="mt-0.5 size-5 shrink-0 cursor-pointer accent-ink"
          />
          <span>Соглашаюсь на обработку персональных данных. Спамить не будем, честно.</span>
        </label>
        <FieldError id="consent-error" message={errors.consent} />
      </div>

      <button
        type="submit"
        disabled={sending}
        className="min-h-[58px] cursor-pointer rounded-full bg-ink font-display text-[16px] font-black text-accent transition-transform hover:-translate-y-0.5 disabled:cursor-wait disabled:opacity-70 disabled:hover:translate-y-0 sm:min-h-16 sm:text-[19px]"
      >
        {sending ? "Отправляем…" : "Отправить братьям"}
      </button>

      <p role="status" aria-live="polite" className="text-[14px] font-bold text-[#6E0B1E] empty:hidden">
        {serverError}
      </p>
    </form>
  );
}
