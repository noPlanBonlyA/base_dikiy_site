"use client";

import Image from "next/image";
import { useSearchParams } from "next/navigation";
import { Suspense, useEffect, useRef, useState } from "react";
import { home } from "@/content/home";
import { boldness as boldnessText, note as noteText, surprise as surpriseText } from "@/content/order";
import { limits } from "@/lib/order";
import { ArrowRight, Close } from "../icons";
import { BoldnessStep } from "./BoldnessStep";
import { NoteStep, type NoteValue } from "./NoteStep";
import { SurprisePanel } from "./SurprisePanel";
import {
  ContactFields,
  FieldError,
  ServerError,
  SuccessPanel,
  fieldClass,
  labelClass,
  readContact,
} from "./fields";
import { useOrderSubmit } from "./useOrderSubmit";

/*
 * Блок заказа на главной.
 *
 * Две вкладки:
 *  - «Соберите мне» — три шага: 1) цветы и контакты, 2) шкала дерзости, 3) записка.
 *    Отправить можно с любого шага: дерзость и записка не обязательны.
 *  - «Удиви меня» — барабаны, бюджет и адрес.
 *
 * Все шаги остаются на странице (просто скрыты), поэтому введённое не теряется.
 */

type Mode = "custom" | "surprise";
const steps = ["Цветы и контакты", "Дерзость", "Записка"] as const;

/** Читает ?bouquet=… из адреса (его ставит кнопка «Хочу такой» на карточке) */
function BouquetFromQuery({ onPick }: { onPick: (name: string) => void }) {
  const value = useSearchParams().get("bouquet");
  useEffect(() => {
    if (value) onPick(value.slice(0, limits.bouquet));
  }, [value, onPick]);
  return null;
}

const primaryBtn =
  "inline-flex min-h-[58px] cursor-pointer items-center justify-center gap-2.5 rounded-full px-7 font-display text-[16px] font-black transition-transform hover:-translate-y-0.5 disabled:cursor-wait disabled:opacity-70 disabled:hover:translate-y-0 sm:min-h-16 sm:text-[19px]";
const ghostBtn =
  "inline-flex min-h-12 cursor-pointer items-center justify-center rounded-full border-2 px-6 text-[15px] font-extrabold transition-colors";

export function OrderWizard() {
  const [mode, setMode] = useState<Mode>("custom");
  const [step, setStep] = useState(0);
  const [visited, setVisited] = useState([true, false, false]);
  const [bouquet, setBouquet] = useState("");
  const [level, setLevel] = useState(3);
  const [noteValue, setNoteValue] = useState<NoteValue>({ text: "", signature: "", anonymous: false });

  const sectionRef = useRef<HTMLElement>(null);
  const formRef = useRef<HTMLFormElement>(null);
  const headingRefs = useRef<(HTMLElement | null)[]>([]);
  const { status, errors, serverError, check, submit, reset } = useOrderSubmit();

  // При переключении шага: фокус на заголовок шага и прокрутка к началу блока
  const firstRender = useRef(true);
  useEffect(() => {
    if (firstRender.current) {
      firstRender.current = false;
      return;
    }
    headingRefs.current[step]?.focus({ preventScroll: true });
    const top = sectionRef.current?.getBoundingClientRect().top ?? 0;
    if (top < 0) sectionRef.current?.scrollIntoView({ block: "start" });
  }, [step]);

  function clearBouquet() {
    setBouquet("");
    const url = new URL(window.location.href);
    url.searchParams.delete("bouquet");
    window.history.replaceState(null, "", url);
  }

  /** Собирает всю заявку из формы и состояния шагов */
  function collect() {
    const form = formRef.current!;
    const fd = new FormData(form);
    const get = (k: string) => (typeof fd.get(k) === "string" ? (fd.get(k) as string) : "");
    return {
      ...readContact(form),
      bouquet,
      reason: get("reason"),
      flowers: get("flowers"),
      budget: get("budget"),
      date: get("date"),
      delivery: get("delivery") === "pickup" ? ("pickup" as const) : ("delivery" as const),
      // Дерзость и записка попадают в заявку, только если человек открывал эти шаги
      boldness: visited[1] ? level : 0,
      note: visited[2] ? noteValue.text : "",
      signature: visited[2] && !noteValue.anonymous ? noteValue.signature : "",
      anonymous: visited[2] && noteValue.anonymous,
    };
  }

  function goTo(next: number) {
    // Дальше первого шага — только с телефоном/Telegram и согласием
    if (next > 0 && !check(collect(), formRef.current)) {
      setStep(0);
      return;
    }
    setVisited((v) => v.map((x, i) => x || i === next));
    setStep(next);
  }

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    // Контакты живут на шаге 1: если с ними что-то не так — возвращаемся туда
    if (step !== 0 && !check(collect())) {
      setStep(0);
      requestAnimationFrame(() => check(collect(), formRef.current));
      return;
    }
    await submit(collect(), formRef.current);
  }

  function startOver() {
    formRef.current?.reset();
    clearBouquet();
    setLevel(3);
    setNoteValue({ text: "", signature: "", anonymous: false });
    setVisited([true, false, false]);
    setStep(0);
    reset();
  }

  const sending = status === "sending";
  const tabs: { id: Mode; label: string }[] = [
    { id: "custom", label: "Соберите мне" },
    { id: "surprise", label: surpriseText.title },
  ];

  return (
    <section
      ref={sectionRef}
      id="order"
      aria-labelledby="order-title"
      className="container-site scroll-mt-4 pt-7 pb-10 lg:pt-10 lg:pb-[100px]"
    >
      <Suspense fallback={null}>
        <BouquetFromQuery
          onPick={(name) => {
            setBouquet(name);
            setMode("custom");
          }}
        />
      </Suspense>

      {/* Вкладки */}
      <div role="tablist" aria-label="Как заказать" className="mb-5 flex flex-wrap gap-2 sm:mb-6">
        {tabs.map((tab) => (
          <button
            key={tab.id}
            id={`order-tab-${tab.id}`}
            role="tab"
            type="button"
            aria-selected={mode === tab.id}
            aria-controls={`order-panel-${tab.id}`}
            tabIndex={mode === tab.id ? 0 : -1}
            onClick={() => setMode(tab.id)}
            onKeyDown={(e) => {
              if (e.key === "ArrowRight" || e.key === "ArrowLeft") {
                const next = mode === "custom" ? "surprise" : "custom";
                setMode(next);
                document.getElementById(`order-tab-${next}`)?.focus();
              }
            }}
            className={`min-h-12 cursor-pointer rounded-full border-2 px-4 font-display text-[14px] font-black sm:px-6 transition-colors sm:text-[17px] ${
              mode === tab.id ? "border-accent bg-accent text-on-accent" : "border-line-strong text-cream hover:border-cream"
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* ---------- Соберите мне ---------- */}
      <div
        id="order-panel-custom"
        role="tabpanel"
        aria-labelledby="order-tab-custom"
        hidden={mode !== "custom"}
      >
        {status === "success" ? (
          <SuccessPanel onAgain={startOver} />
        ) : (
          <form ref={formRef} onSubmit={handleSubmit} noValidate aria-busy={sending} className="relative flex flex-col gap-5 sm:gap-6">
            {/* Шаги */}
            <ol className="flex flex-wrap gap-2 text-[14px] font-extrabold">
              {steps.map((label, i) => (
                <li key={label}>
                  <button
                    type="button"
                    onClick={() => goTo(i)}
                    aria-current={step === i ? "step" : undefined}
                    className={`inline-flex min-h-11 cursor-pointer items-center gap-2 rounded-full px-4 transition-colors ${
                      step === i ? "bg-cream text-ink" : "text-muted hover:text-cream"
                    }`}
                  >
                    <span aria-hidden="true" className="font-display font-black">
                      {i + 1}
                    </span>
                    {label}
                    {i > 0 && <span className="sr-only"> (не обязательно)</span>}
                  </button>
                </li>
              ))}
            </ol>

            {/* Шаг 1: цветы и контакты (жёлтый блок с главной) */}
            <div hidden={step !== 0}>
              <div className="grid gap-5 rounded-[28px] bg-accent px-[22px] py-7 text-on-accent sm:gap-12 sm:rounded-[36px] sm:p-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.2fr)] lg:p-14">
                <div className="flex min-w-0 flex-col gap-3.5 sm:gap-5">
                  <h2
                    id="order-title"
                    ref={(el) => {
                      headingRefs.current[0] = el;
                    }}
                    tabIndex={-1}
                    className="font-display text-[clamp(34px,8vw,64px)] leading-[0.95] font-black tracking-[-0.03em] outline-none"
                  >
                    {home.order.title}
                  </h2>
                  <p className="text-[16px] leading-[1.5] font-medium sm:text-[20px]">{home.order.text}</p>
                  <div className="relative mt-auto hidden h-[300px] sm:block">
                    <Image
                      src="/photos/close.jpg"
                      alt={home.order.imageAlt}
                      fill
                      sizes="(min-width: 1024px) 40vw, 90vw"
                      className="rounded-[22px] object-cover"
                    />
                  </div>
                </div>

                <div className="flex min-w-0 flex-col gap-3.5 sm:gap-[18px]">
                  {bouquet && (
                    <div className="flex items-center justify-between gap-3 rounded-2xl bg-ink px-4 py-3 text-cream sm:px-[18px]">
                      <p className="min-w-0 text-[15px] font-bold">
                        <span className="text-muted">Букет: </span>
                        {bouquet}
                      </p>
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

                  <fieldset className="flex flex-col gap-2.5">
                    <legend className="mb-2.5 text-[13px] font-extrabold sm:text-[14px]">Повод</legend>
                    <div className="flex flex-wrap gap-2">
                      {home.order.reasons.map((reason, i) => (
                        <label key={reason} className="cursor-pointer">
                          <input type="radio" name="reason" value={reason} defaultChecked={i === 0} className="peer sr-only" />
                          <span className="inline-flex min-h-11 items-center rounded-full border-2 border-ink px-[18px] text-[15px] font-extrabold text-ink transition-colors peer-checked:bg-ink peer-checked:text-accent peer-focus-visible:outline-3 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-ink">
                            {reason}
                          </span>
                        </label>
                      ))}
                    </div>
                  </fieldset>

                  <label className={labelClass}>
                    Какие цветы любишь, какие нет
                    <textarea
                      name="flowers"
                      rows={3}
                      maxLength={limits.flowers}
                      placeholder="Обожает пионы и всё синее. Только без гвоздик, пожалуйста"
                      className={`${fieldClass("accent")} resize-y py-3.5 leading-[1.5] sm:py-4`}
                    />
                  </label>

                  <div className="grid gap-3.5 sm:grid-cols-2">
                    <label className={labelClass}>
                      Бюджет, плюс-минус
                      <input name="budget" type="text" inputMode="numeric" maxLength={limits.budget} placeholder="₽" className={fieldClass("accent")} />
                    </label>
                    <label className={labelClass}>
                      Когда нужно
                      <input
                        name="date"
                        type="date"
                        aria-invalid={errors.date ? true : undefined}
                        aria-describedby={errors.date ? "order-date-error" : undefined}
                        className={`${fieldClass("accent")} [color-scheme:dark]`}
                      />
                      <FieldError id="order-date-error" message={errors.date} tone="accent" />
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
                          <input type="radio" name="delivery" value={opt.value} defaultChecked={i === 0} className="peer sr-only" />
                          <span className="flex min-h-[50px] items-center justify-center rounded-[14px] px-2 text-center text-[14px] font-extrabold text-ink transition-colors peer-checked:bg-ink peer-checked:text-cream peer-focus-visible:outline-3 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-ink sm:text-[15px]">
                            {opt.text}
                          </span>
                        </label>
                      ))}
                    </div>
                  </fieldset>

                  <ContactFields tone="accent" errors={errors} />

                  <div className="flex flex-col gap-2.5">
                    <button type="button" onClick={() => goTo(1)} className={`${primaryBtn} bg-ink text-accent`}>
                      Дальше: насколько дико?
                      <ArrowRight size={20} />
                    </button>
                    <button
                      type="submit"
                      disabled={sending}
                      className="min-h-11 cursor-pointer self-center rounded-full px-4 text-[15px] font-extrabold underline decoration-2 underline-offset-4 hover:decoration-transparent disabled:cursor-wait"
                    >
                      {sending ? "Отправляем…" : "Или отправить братьям прямо сейчас"}
                    </button>
                  </div>
                  <ServerError message={step === 0 ? serverError : ""} tone="accent" />
                </div>
              </div>
            </div>

            {/* Шаг 2: шкала дерзости */}
            <div hidden={step !== 1} className="flex flex-col gap-5 sm:gap-7">
              <div className="flex flex-col gap-3">
                <p className="label-caps text-accent">{boldnessText.eyebrow}</p>
                <h2
                  ref={(el) => {
                    headingRefs.current[1] = el;
                  }}
                  tabIndex={-1}
                  className="font-display text-[clamp(30px,5vw,48px)] leading-none font-black tracking-[-0.02em] outline-none"
                >
                  {boldnessText.title}
                </h2>
              </div>
              <BoldnessStep level={level} onChange={setLevel} />
              <div className="flex flex-col-reverse gap-3 sm:flex-row sm:items-center sm:justify-between">
                <button type="button" onClick={() => goTo(0)} className={`${ghostBtn} border-line-strong hover:border-cream`}>
                  Назад
                </button>
                <button type="button" onClick={() => goTo(2)} className={`${primaryBtn} bg-accent text-on-accent`}>
                  Дальше: записка
                  <ArrowRight size={20} />
                </button>
              </div>
            </div>

            {/* Шаг 3: записка */}
            <div hidden={step !== 2} className="flex flex-col gap-5 sm:gap-7">
              <div className="flex flex-col gap-3">
                <p className="label-caps text-accent">{noteText.eyebrow}</p>
                <h2
                  ref={(el) => {
                    headingRefs.current[2] = el;
                  }}
                  tabIndex={-1}
                  className="font-display text-[clamp(30px,5.5vw,56px)] leading-[0.95] font-black tracking-[-0.03em] outline-none"
                >
                  {noteText.title}
                </h2>
                <p className="text-[15px] text-cream-2 sm:text-[16px]">{noteText.hint}</p>
              </div>
              <NoteStep value={noteValue} onChange={setNoteValue} />
              <div className="flex flex-col-reverse gap-3 sm:flex-row sm:items-center sm:justify-between">
                <button type="button" onClick={() => goTo(1)} className={`${ghostBtn} border-line-strong hover:border-cream`}>
                  Назад
                </button>
                <button type="submit" disabled={sending} className={`${primaryBtn} bg-accent text-on-accent`}>
                  {sending ? "Отправляем…" : "Отправить братьям"}
                </button>
              </div>
              <ServerError message={step !== 0 ? serverError : ""} tone="dark" />
            </div>
          </form>
        )}
      </div>

      {/* ---------- Удиви меня ---------- */}
      <div
        id="order-panel-surprise"
        role="tabpanel"
        aria-labelledby="order-tab-surprise"
        hidden={mode !== "surprise"}
        className="flex flex-col gap-6 sm:gap-9"
      >
        <div className="flex flex-col justify-between gap-4 lg:flex-row lg:items-end lg:gap-10">
          <div className="flex flex-col gap-3">
            <p className="label-caps text-accent">{surpriseText.eyebrow}</p>
            <h2 className="font-display text-[clamp(40px,7vw,72px)] leading-[0.92] font-black tracking-[-0.04em]">
              {surpriseText.title}
            </h2>
          </div>
          <p className="max-w-[460px] text-[16px] leading-[1.5] text-cream-2 sm:text-[18px]">{surpriseText.text}</p>
        </div>
        <SurprisePanel />
      </div>
    </section>
  );
}
