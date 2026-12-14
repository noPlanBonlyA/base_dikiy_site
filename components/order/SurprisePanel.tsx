"use client";

import { useEffect, useRef, useState } from "react";
import { surprise as t } from "@/content/order";
import { limits } from "@/lib/order";
import {
  ContactFields,
  ServerError,
  SuccessPanel,
  fieldClass,
  labelClass,
  readContact,
} from "./fields";
import { useOrderSubmit } from "./useOrderSubmit";

const REEL_SIZE = 6;

/** «Удиви меня»: три барабана + бюджет, адрес и контакты */
export function SurprisePanel() {
  const [idx, setIdx] = useState([0, 0, 0]);
  const [spinning, setSpinning] = useState([false, false, false]);
  const [spun, setSpun] = useState(false);
  const timers = useRef<ReturnType<typeof setTimeout>[]>([]);
  const formRef = useRef<HTMLFormElement>(null);
  const { status, errors, serverError, submit, reset } = useOrderSubmit();

  // Очищаем таймеры, если блок убрали со страницы посреди прокрутки
  useEffect(() => () => timers.current.forEach((x) => clearTimeout(x)), []);

  const busy = spinning.some(Boolean);
  const picks = t.reels.map((r, i) => r.items[idx[i]]);

  function spin() {
    if (busy) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const final = t.reels.map(() => Math.floor(Math.random() * REEL_SIZE));

    if (reduce) {
      setIdx(final);
      setSpun(true);
      return;
    }

    setSpinning([true, true, true]);
    t.reels.forEach((_, r) => {
      const tick = setInterval(() => {
        setIdx((prev) => prev.map((v, i) => (i === r ? (v + 1) % REEL_SIZE : v)));
      }, 70);
      timers.current.push(tick);
      const stop = setTimeout(() => {
        clearInterval(tick);
        setIdx((prev) => prev.map((v, i) => (i === r ? final[r] : v)));
        setSpinning((prev) => prev.map((v, i) => (i === r ? false : v)));
        setSpun(true);
      }, 900 + r * 450);
      timers.current.push(stop);
    });
  }

  const verdict = busy
    ? "Крутится…"
    : spun
      ? `${picks[0]} + ${picks[1].toLowerCase()} + ${picks[2].toLowerCase()}. Братья одобряют, но могут докинуть от себя.`
      : "Жми «Крутить» и смотри, что выпадет.";

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    await submit(
      {
        ...readContact(e.currentTarget),
        surprise: true,
        picks: spun ? picks : [],
        budget: String(fd.get("budget") ?? ""),
        address: String(fd.get("address") ?? ""),
      },
      formRef.current,
    );
  }

  if (status === "success") {
    return (
      <SuccessPanel
        onAgain={() => {
          reset();
          setSpun(false);
        }}
      />
    );
  }

  return (
    <form
      ref={formRef}
      onSubmit={handleSubmit}
      noValidate
      className="relative grid gap-6 lg:grid-cols-[minmax(0,1fr)_minmax(0,440px)] lg:gap-10"
    >
      <div className="flex flex-col gap-5 rounded-[28px] bg-accent p-4 text-on-accent sm:gap-6 sm:rounded-[36px] sm:p-8">
        {/* На телефоне барабаны идут строками, на широком экране — колонками */}
        <div className="grid gap-2 sm:grid-cols-3 sm:gap-4">
          {t.reels.map((r, i) => {
            const k = idx[i];
            return (
              <div
                key={r.label}
                className="flex items-center justify-between gap-3 overflow-hidden rounded-[18px] bg-ink px-4 py-3 text-cream sm:min-h-[260px] sm:flex-col sm:items-stretch sm:justify-start sm:rounded-[24px] sm:p-0"
              >
                <span className="label-caps text-[11px] text-muted sm:px-[18px] sm:pt-3.5 sm:text-[12px]">{r.label}</span>
                <div aria-hidden="true" className="flex flex-col items-end text-right sm:flex-1 sm:items-center sm:justify-center sm:gap-3.5 sm:p-[18px] sm:text-center">
                  <span className="hidden text-[18px] font-bold text-[#5A554A] sm:block">
                    {r.items[(k + REEL_SIZE - 1) % REEL_SIZE]}
                  </span>
                  <span
                    className={`font-display text-[18px] leading-[1.05] font-black whitespace-nowrap sm:whitespace-normal sm:hyphens-auto sm:text-[clamp(15px,1.5vw,26px)] ${
                      spinning[i] ? "text-placeholder blur-[1.5px]" : "text-accent"
                    }`}
                  >
                    {r.items[k]}
                  </span>
                  <span className="hidden text-[18px] font-bold text-[#5A554A] sm:block">
                    {r.items[(k + 1) % REEL_SIZE]}
                  </span>
                </div>
              </div>
            );
          })}
        </div>
        <button
          type="button"
          onClick={spin}
          disabled={busy}
          className="min-h-[60px] cursor-pointer rounded-full bg-ink font-display text-[18px] font-black text-accent transition-transform hover:-translate-y-0.5 disabled:cursor-wait sm:min-h-[72px] sm:text-[24px]"
        >
          {busy ? "Крутим…" : spun ? "Крутить ещё" : "Крутить"}
        </button>
      </div>

      <div className="flex flex-col gap-4 sm:gap-[18px]">
        <div className="grid gap-3.5 sm:grid-cols-2 lg:grid-cols-1">
          <label className={labelClass}>
            Бюджет, плюс-минус
            <input name="budget" type="text" inputMode="numeric" maxLength={limits.budget} placeholder="₽" className={fieldClass("dark")} />
          </label>
          <label className={labelClass}>
            Куда везти
            <input name="address" type="text" autoComplete="street-address" maxLength={limits.address} placeholder="Район или адрес в Москве" className={fieldClass("dark")} />
          </label>
        </div>

        <div className="flex flex-col gap-2.5 rounded-[24px] bg-surface p-5 sm:p-6">
          <span className="label-caps text-muted">Вердикт барабана</span>
          <p aria-live="polite" className="font-display text-[18px] leading-[1.25] font-bold sm:text-[22px]">
            {verdict}
          </p>
        </div>

        <ContactFields tone="dark" errors={errors} />

        <button
          type="submit"
          disabled={status === "sending"}
          className="min-h-[60px] cursor-pointer rounded-full bg-cream text-[17px] font-extrabold text-ink transition-transform hover:-translate-y-0.5 disabled:cursor-wait disabled:opacity-70"
        >
          {status === "sending" ? "Отправляем…" : t.submit}
        </button>
        <ServerError message={serverError} tone="dark" />
      </div>
    </form>
  );
}
