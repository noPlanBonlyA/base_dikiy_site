/**
 * Конструктор банки: росписи, размеры, настроения и цветы.
 * Всё нарисовано CSS-фонами, картинки не нужны.
 */
import type { CSSProperties } from "react";

export const constructorText = {
  eyebrow: "Конструктор",
  title: ["Собери", "свою банку"],
  text: "Это набросок для братьев, а не точный заказ. Соберут из того, что сегодня самое сочное.",
  submit: "Отправить братьям",
};

export const cans: { id: string; label: string; bg: string }[] = [
  {
    id: "splash",
    label: "Брызги",
    bg: "radial-gradient(#F2D23A 2px, transparent 3px) 0 0/22px 22px, radial-gradient(#FF4F8B 2px, transparent 3px) 11px 11px/22px 22px, #141210",
  },
  {
    id: "acid",
    label: "Кислота",
    bg: "radial-gradient(circle at 22% 70%, #0C0B0A 14px, transparent 15px), radial-gradient(circle at 74% 34%, #0C0B0A 20px, transparent 21px), radial-gradient(circle at 60% 85%, #0C0B0A 8px, transparent 9px), #F2D23A",
  },
  {
    id: "pink",
    label: "Розовая",
    bg: "repeating-linear-gradient(-45deg, #FF4F8B 0 18px, #FF7AA6 18px 36px)",
  },
  {
    id: "blue",
    label: "Синяя",
    bg: "repeating-linear-gradient(0deg, #3550F0 0 14px, #2A43CF 14px 28px)",
  },
];

/** k — множитель длины стеблей. Подписи совпадают с размерами банки на главной */
export const sizes = [
  { id: "S", label: "S", k: 0.72 },
  { id: "M", label: "M", k: 1 },
  { id: "ДИКАЯ", label: "Дикая", k: 1.32 },
] as const;

/** spread — разлёт стеблей веером, в градусах */
export const moods = [
  { id: "Нежно", spread: 34 },
  { id: "Ярко", spread: 60 },
  { id: "Дико", spread: 96 },
] as const;

export const flowers: { id: string; label: string; color: string; head: CSSProperties }[] = [
  {
    id: "kras",
    label: "Краспедия",
    color: "#F2C21B",
    head: { width: 48, height: 48, borderRadius: "50%", background: "radial-gradient(#D9A80C 2px, transparent 3px) 0 0/8px 8px, #F2C21B" },
  },
  {
    id: "delf",
    label: "Дельфиниум",
    color: "#3550F0",
    head: { width: 40, height: 130, borderRadius: 22, background: "radial-gradient(#9FB0FF 3px, transparent 4px) 0 0/14px 14px, #3550F0" },
  },
  {
    id: "prot",
    label: "Протея",
    color: "#F06A9B",
    head: { width: 74, height: 86, borderRadius: "50% 50% 42% 42%", background: "repeating-linear-gradient(90deg, #F06A9B 0 8px, #F48AB2 8px 14px)" },
  },
  {
    id: "gort",
    label: "Гортензия",
    color: "#B8324A",
    head: {
      width: 104,
      height: 104,
      borderRadius: "50%",
      background: "radial-gradient(#7FAE4A 4px, transparent 5px) 0 0/16px 16px, radial-gradient(#B8324A 6px, transparent 7px) 8px 8px/16px 16px, #8E2A3C",
    },
  },
  {
    id: "antu",
    label: "Антуриум",
    color: "#E8A33D",
    head: { width: 70, height: 70, borderRadius: "50% 0 50% 50%", transform: "rotate(-45deg)", background: "radial-gradient(circle at 30% 30%, #F6C477, #E8A33D 70%)" },
  },
  {
    id: "orch",
    label: "Орхидея",
    color: "#E6B13B",
    head: { width: 84, height: 64, borderRadius: "60% 40% 55% 45%", background: "radial-gradient(circle at 50% 50%, #B8324A 8px, transparent 9px), #E6B13B" },
  },
  {
    id: "evk",
    label: "Эвкалипт",
    color: "#8FAE9A",
    head: { width: 46, height: 140, borderRadius: 24, background: "radial-gradient(ellipse 10px 8px, #9BB8A6 98%, transparent) 0 0/23px 20px, transparent" },
  },
];

/** Длины стеблей по порядку, px (до множителя размера) */
export const stemLengths = [240, 300, 200, 280, 320, 220, 290];

export const defaults = {
  can: "splash",
  size: "M",
  mood: "Дико",
  flowers: ["kras", "delf", "prot", "gort", "evk"],
};
