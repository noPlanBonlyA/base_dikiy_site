"use client";

import Image from "next/image";
import { useId } from "react";
import { boldness } from "@/content/order";

/** Шаг формы «Насколько дико собрать?»: ползунок 1–5 и кнопки-подписи */
export function BoldnessStep({
  level,
  onChange,
}: {
  level: number;
  onChange: (level: number) => void;
}) {
  const id = useId();
  const cur = boldness.levels[level - 1];

  return (
    <div className="grid gap-5 lg:grid-cols-[minmax(0,1fr)_minmax(0,0.85fr)] lg:gap-10">
      <div className="flex flex-col gap-5 rounded-[28px] bg-surface p-6 sm:gap-7 sm:rounded-[32px] sm:p-10">
        <div className="flex items-baseline gap-4">
          <span className="font-display text-[88px] leading-[0.8] font-black text-accent sm:text-[120px]">{level}</span>
          <span className="text-[16px] font-bold text-muted sm:text-[18px]">из 5</span>
        </div>
        <div aria-live="polite" className="flex flex-col gap-3">
          <p className="font-display text-[clamp(28px,4vw,48px)] leading-none font-black tracking-[-0.03em]">
            {cur.title}
          </p>
          <p className="min-h-[3em] text-[16px] leading-[1.5] text-cream-2 sm:text-[19px]">{cur.text}</p>
        </div>

        <div className="mt-auto flex flex-col gap-3">
          <label htmlFor={`${id}-range`} className="text-[14px] font-extrabold">
            Двигай ползунок
          </label>
          <input
            id={`${id}-range`}
            className="bd-range"
            type="range"
            min={1}
            max={5}
            step={1}
            value={level}
            aria-valuetext={`${level} из 5: ${cur.title}`}
            onChange={(e) => onChange(Number(e.target.value))}
          />
          <div role="group" aria-label="Уровень дерзости" className="grid grid-cols-5 gap-1.5">
            {boldness.levels.map((l, i) => {
              const on = i + 1 === level;
              return (
                <button
                  key={l.short}
                  type="button"
                  aria-pressed={on}
                  onClick={() => onChange(i + 1)}
                  className={`min-h-11 cursor-pointer rounded-xl px-1 text-[12px] font-extrabold transition-colors sm:text-[13px] ${
                    on ? "bg-accent text-on-accent" : "border-2 border-line text-cream-2 hover:border-line-strong"
                  }`}
                >
                  {l.short}
                </button>
              );
            })}
          </div>
        </div>
      </div>

      <div className="relative h-[320px] overflow-hidden rounded-[28px] sm:h-[460px] sm:rounded-[32px] lg:h-auto lg:min-h-[520px]">
        {boldness.levels.map((l, i) => (
          <Image
            key={l.image}
            src={l.image}
            alt={i + 1 === level ? `Пример букета: ${l.title.toLowerCase()}` : ""}
            aria-hidden={i + 1 !== level}
            fill
            sizes="(min-width: 1024px) 45vw, 100vw"
            className={`object-cover object-[center_35%] transition-opacity duration-300 ${
              i + 1 === level ? "opacity-100" : "opacity-0"
            }`}
          />
        ))}
        <div className="absolute inset-x-4 bottom-4 flex flex-col gap-2.5 rounded-[20px] bg-ink/85 px-5 py-4 sm:inset-x-5 sm:bottom-5">
          <span className="text-[13px] font-bold text-muted">Шкала</span>
          <div className="h-3 overflow-hidden rounded-full bg-line">
            <div
              className="h-full rounded-full bg-accent transition-[width] duration-300"
              style={{ width: `${level * 20}%` }}
            />
          </div>
          <span className="text-[15px] font-extrabold">{cur.caption}</span>
        </div>
      </div>
    </div>
  );
}
