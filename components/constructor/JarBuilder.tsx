"use client";

import { useEffect, useRef, useState } from "react";
import {
  cans,
  constructorText as t,
  defaults,
  flowers,
  moods,
  sizes,
  stemLengths,
} from "@/content/constructor";
import { home } from "@/content/home";
import {
  ContactFields,
  ServerError,
  SuccessPanel,
  chipClass,
  readContact,
} from "../order/fields";
import { useOrderSubmit } from "../order/useOrderSubmit";

/** Размер «сцены» превью; на узком экране она целиком масштабируется */
const STAGE_W = 560;
const STAGE_H = 860;

function Preview({ can, size, mood, picked }: { can: string; size: string; mood: string; picked: string[] }) {
  const boxRef = useRef<HTMLDivElement>(null);
  const [scale, setScale] = useState(1);

  // Подгоняем сцену под ширину и высоту блока
  useEffect(() => {
    const el = boxRef.current;
    if (!el) return;
    const ro = new ResizeObserver(([entry]) => {
      const { width, height } = entry.contentRect;
      setScale(Math.min(1, width / STAGE_W, height / STAGE_H));
    });
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  const chosen = flowers.filter((f) => picked.includes(f.id));
  const spread = moods.find((m) => m.id === mood)!.spread;
  const k = sizes.find((s) => s.id === size)!.k;
  const n = chosen.length;
  const canBg = cans.find((c) => c.id === can)!.bg;

  return (
    <div
      ref={boxRef}
      role="img"
      aria-label={`Превью: банка «${cans.find((c) => c.id === can)!.label}», ${
        n ? chosen.map((f) => f.label.toLowerCase()).join(", ") : "без выбранных цветов"
      }`}
      className="relative h-[440px] overflow-hidden rounded-[28px] bg-surface sm:h-[620px] sm:rounded-[36px] lg:h-auto lg:min-h-[760px]"
    >
      <p className="label-caps absolute top-5 left-6 z-10 text-muted sm:top-7 sm:left-8">Превью · примерно так</p>
      <div
        className="absolute bottom-0 left-1/2 origin-bottom"
        style={{ width: STAGE_W, height: STAGE_H, transform: `translateX(-50%) scale(${scale})` }}
      >
        {chosen.map((f, i) => {
          const angle = n === 1 ? 0 : -spread / 2 + (spread * i) / (n - 1);
          const len = Math.round(stemLengths[i % stemLengths.length] * k);
          return (
            <div
              key={f.id}
              className="absolute flex w-[120px] flex-col items-center transition-transform duration-[450ms] ease-[cubic-bezier(.2,.9,.3,1.3)]"
              style={{ left: "calc(50% - 60px)", bottom: 290, transformOrigin: "50% 100%", transform: `rotate(${angle}deg)` }}
            >
              <div style={{ ...f.head, flex: "none" }} />
              <div className="-mt-1.5 w-[5px] rounded-[3px] bg-leaf transition-[height] duration-[450ms]" style={{ height: len }} />
            </div>
          );
        })}
        <div
          className="absolute bottom-14 overflow-hidden rounded-[16px_16px_34px_34px] shadow-[inset_-24px_0_40px_rgba(0,0,0,0.35),inset_18px_0_30px_rgba(255,255,255,0.08)]"
          style={{ left: "calc(50% - 150px)", width: 300, height: 250, background: canBg }}
        >
          <div className="h-[22px] border-b-[3px] border-[#5E5A51] bg-[#8F8A7E]" />
          <div className="absolute top-[52%] left-1/2 -translate-x-1/2 -translate-y-1/2 -rotate-5 rounded-lg bg-cream px-4 py-2.5 font-display text-[20px] font-black whitespace-nowrap text-ink">
            BASE.DIKIY
          </div>
        </div>
        <div className="absolute bottom-9 h-[26px] w-[380px] rounded-[50%] bg-black/45" style={{ left: "calc(50% - 190px)" }} />
      </div>
    </div>
  );
}

const legend = "mb-3 text-[14px] font-extrabold";

export function JarBuilder() {
  const [can, setCan] = useState(defaults.can);
  const [size, setSize] = useState(defaults.size);
  const [mood, setMood] = useState(defaults.mood);
  const [picked, setPicked] = useState<string[]>(defaults.flowers);
  const formRef = useRef<HTMLFormElement>(null);
  const { status, errors, serverError, submit, reset } = useOrderSubmit();

  const toggle = (id: string) =>
    setPicked((p) => (p.includes(id) ? p.filter((x) => x !== id) : [...p, id]));

  const canLabel = cans.find((c) => c.id === can)!.label;
  const sizeLabel = sizes.find((s) => s.id === size)!.label;
  const chosen = flowers.filter((f) => picked.includes(f.id));
  const n = chosen.length;
  const summary = `${canLabel} · ${sizeLabel} · ${mood.toLowerCase()} · ${
    n ? `${n} ${n === 1 ? "вид" : n < 5 ? "вида" : "видов"} цветов` : "цветы на выбор братьев"
  }`;
  const price = home.jar.sizes.find((s) => s.name === size)?.price ?? "[ЦЕНА]";

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    await submit(
      {
        ...readContact(e.currentTarget),
        jar: { can: canLabel, size: sizeLabel, mood, flowers: chosen.map((f) => f.label) },
      },
      formRef.current,
    );
  }

  return (
    <div className="container-site grid gap-8 pt-4 pb-16 sm:pt-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,520px)] lg:gap-16 lg:pb-[100px]">
      <div className="flex flex-col gap-3 lg:col-start-2 lg:row-start-1">
        <p className="label-caps text-accent">{t.eyebrow}</p>
        <h1 className="font-display text-[clamp(40px,7vw,56px)] leading-[0.95] font-black tracking-[-0.03em]">
          {t.title[0]}
          <br />
          {t.title[1]}
        </h1>
        <p className="text-[16px] leading-[1.5] text-cream-2">{t.text}</p>
      </div>

      <div className="lg:col-start-1 lg:row-span-2 lg:row-start-1">
        <div className="lg:sticky lg:top-6">
          <Preview can={can} size={size} mood={mood} picked={picked} />
        </div>
      </div>

      {status === "success" ? (
        <SuccessPanel onAgain={reset} className="lg:col-start-2" />
      ) : (
        <form ref={formRef} onSubmit={handleSubmit} noValidate className="relative flex flex-col gap-7 lg:col-start-2">
          <fieldset>
            <legend className={legend}>Роспись банки</legend>
            <div className="grid grid-cols-4 gap-2 sm:gap-2.5">
              {cans.map((c) => (
                <button
                  key={c.id}
                  type="button"
                  aria-pressed={can === c.id}
                  onClick={() => setCan(c.id)}
                  className={`flex min-h-24 cursor-pointer flex-col items-center gap-2 rounded-[18px] border-2 p-2 transition-colors sm:p-2.5 ${
                    can === c.id ? "border-accent" : "border-line-strong hover:border-cream"
                  }`}
                >
                  <span aria-hidden="true" className="h-11 w-full rounded-[10px]" style={{ background: c.bg }} />
                  <span className="text-[12px] font-extrabold sm:text-[13px]">{c.label}</span>
                </button>
              ))}
            </div>
          </fieldset>

          <fieldset>
            <legend className={legend}>Размер и настроение</legend>
            <div className="flex flex-wrap items-center gap-2">
              <div role="group" aria-label="Размер" className="flex gap-2">
                {sizes.map((s) => (
                  <button key={s.id} type="button" aria-pressed={size === s.id} onClick={() => setSize(s.id)} className={chipClass(size === s.id, "cream")}>
                    {s.label}
                  </button>
                ))}
              </div>
              <span aria-hidden="true" className="w-3" />
              <div role="group" aria-label="Настроение" className="flex gap-2">
                {moods.map((m) => (
                  <button key={m.id} type="button" aria-pressed={mood === m.id} onClick={() => setMood(m.id)} className={chipClass(mood === m.id, "cream")}>
                    {m.id}
                  </button>
                ))}
              </div>
            </div>
          </fieldset>

          <fieldset>
            <legend className={legend}>Какие цветы хочешь видеть</legend>
            <div className="flex flex-wrap gap-2">
              {flowers.map((f) => (
                <button key={f.id} type="button" aria-pressed={picked.includes(f.id)} onClick={() => toggle(f.id)} className={chipClass(picked.includes(f.id), "cream")}>
                  <span aria-hidden="true" className="size-3 rounded-full" style={{ background: f.color }} />
                  {f.label}
                </button>
              ))}
            </div>
          </fieldset>

          <div className="flex flex-col gap-4">
            <ContactFields tone="dark" errors={errors} />
          </div>

          <div className="flex flex-col gap-4 rounded-[24px] bg-surface p-5 sm:flex-row sm:items-center sm:justify-between sm:px-6 sm:py-[22px]">
            <div className="flex min-w-0 flex-col gap-1">
              <span aria-live="polite" className="text-[14px] text-muted">
                {summary}
              </span>
              <span className="font-display text-[22px] font-bold">от {price} ₽</span>
            </div>
            <button
              type="submit"
              disabled={status === "sending"}
              className="min-h-14 shrink-0 cursor-pointer rounded-full bg-accent px-6 font-display text-[16px] font-black text-on-accent transition-transform hover:-translate-y-0.5 disabled:cursor-wait disabled:opacity-70"
            >
              {status === "sending" ? "Отправляем…" : t.submit}
            </button>
          </div>
          <ServerError message={serverError} tone="dark" />
        </form>
      )}
    </div>
  );
}
