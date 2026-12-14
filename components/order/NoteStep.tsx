"use client";

import Image from "next/image";
import { useId } from "react";
import { note as t } from "@/content/order";
import { limits } from "@/lib/order";
import { chipClass, fieldClass, labelClass } from "./fields";

export type NoteValue = { text: string; signature: string; anonymous: boolean };

/** Шаг формы «Что написать на бирке?» с живым превью бирки */
export function NoteStep({
  value,
  onChange,
}: {
  value: NoteValue;
  onChange: (value: NoteValue) => void;
}) {
  const id = useId();
  const set = (patch: Partial<NoteValue>) => onChange({ ...value, ...patch });
  const signShown = value.anonymous ? t.anonymous : value.signature ? `— ${value.signature}` : "";

  return (
    <div className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.05fr)] lg:gap-12">
      <div className="flex flex-col gap-5 sm:gap-6">
        <div className="flex flex-col gap-2.5">
          <span id={`${id}-presets`} className="text-[14px] font-extrabold">
            Готовые варианты
          </span>
          <div role="group" aria-labelledby={`${id}-presets`} className="flex flex-wrap gap-2">
            {t.presets.map((p) => (
              <button
                key={p}
                type="button"
                aria-pressed={value.text === p}
                onClick={() => set({ text: p })}
                className={chipClass(value.text === p)}
              >
                {p}
              </button>
            ))}
          </div>
        </div>

        <div className="flex flex-col gap-2">
          <label className={labelClass}>
            Или своими словами
            <textarea
              name="note"
              rows={4}
              maxLength={limits.note}
              value={value.text}
              onChange={(e) => set({ text: e.target.value.slice(0, limits.note) })}
              placeholder="Напиши что-нибудь от души"
              aria-describedby={`${id}-count`}
              className={`${fieldClass("dark")} resize-none py-3.5 leading-[1.5] sm:py-4`}
            />
          </label>
          <div id={`${id}-count`} className="flex justify-between text-[13px] text-muted">
            <span>Влезет до {limits.note} символов</span>
            <span>
              {value.text.length} / {limits.note}
            </span>
          </div>
        </div>

        <label className={labelClass}>
          Подпись
          <input
            name="signature"
            type="text"
            maxLength={limits.signature}
            value={value.signature}
            onChange={(e) => set({ signature: e.target.value })}
            disabled={value.anonymous}
            placeholder="От кого"
            className={`${fieldClass("dark")} disabled:opacity-50`}
          />
        </label>

        <button
          type="button"
          aria-pressed={value.anonymous}
          onClick={() => set({ anonymous: !value.anonymous })}
          className={`${chipClass(value.anonymous, "hot")} min-h-12 self-start px-5`}
        >
          Анонимно: тайный поклонник
        </button>
      </div>

      {/* Превью бирки */}
      <div
        aria-hidden="true"
        className="relative flex min-h-[420px] items-center justify-center overflow-hidden rounded-[28px] bg-surface py-10 sm:min-h-[520px] sm:rounded-[36px]"
      >
        <Image src="/photos/close.jpg" alt="" fill sizes="(min-width: 1024px) 50vw, 100vw" className="object-cover opacity-35" />
        <div className="relative flex -rotate-5 flex-col items-center">
          <div className="h-[70px] w-0.5 bg-[#E4D9C2] sm:h-[90px]" />
          <div
            className="relative flex min-h-[240px] w-[min(440px,78vw)] flex-col gap-5 px-7 pt-12 pb-6 text-[#2A1F12] shadow-[0_30px_60px_rgba(0,0,0,0.5)] sm:min-h-[300px] sm:px-10 sm:pt-14 sm:pb-8"
            style={{
              background: "radial-gradient(#B48C5C 1px, transparent 1.5px) 0 0/9px 9px, #C9A06A",
              clipPath: "polygon(14% 0, 86% 0, 100% 14%, 100% 100%, 0 100%, 0 14%)",
            }}
          >
            <span className="absolute top-[18px] left-1/2 size-[18px] -translate-x-1/2 rounded-full bg-surface" />
            <p className="font-hand text-[32px] leading-[1.1] font-bold break-words whitespace-pre-line sm:text-[40px]">
              {value.text || t.placeholder}
            </p>
            <div className="mt-auto flex items-end justify-between gap-3">
              <span className="font-hand text-[24px] font-medium sm:text-[30px]">{signShown}</span>
              <span className="font-display text-[12px] font-black tracking-[0.02em]">BASE.DIKIY</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
