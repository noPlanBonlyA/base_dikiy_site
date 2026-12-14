/**
 * Всё, что братья могут поменять сами, — в одном месте.
 *
 * Значения в квадратных скобках — заглушки. Замени их на настоящие данные:
 * пока стоит заглушка, сайт показывает её как текст и не делает из неё ссылку.
 */
export const site = {
  name: "Base.Dikiy",
  /** Адрес сайта после деплоя, нужен для OpenGraph и schema.org */
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000",
  description:
    "Дикие букеты от двух братьев на Преображенке. Фирменные расписные банки, тропики и всё, что приехало сегодня. Пиши — соберём.",
  tagline: "Дикие букеты с любовью и на чуйке",

  city: "Москва",
  district: "Преображенка",
  address: "[АДРЕС]",
  addressNote: "вывески нет, ищи по музыке",
  hours: "[ЧАСЫ РАБОТЫ]",
  phone: "[ТЕЛЕФОН]",
  email: "[EMAIL]",
  legal: "[ИП / ООО, ИНН]",
  guard: "Охрана базы: пёс Август",

  telegram: {
    handle: "Base_flowershop",
    url: "https://t.me/Base_flowershop",
  },
} as const;

/** Пункты главного меню */
export const nav = [
  { label: "Букеты", href: "/catalog" },
  { label: "Банки", href: "/#banka" },
  { label: "Как заказать", href: "/#how" },
  { label: "Корпоративным", href: "/#corp" },
  { label: "Контакты", href: "#contacts" },
] as const;

/** true, если поле уже заполнено настоящими данными, а не заглушкой вида [ТЕКСТ] */
export function isFilled(value: string): boolean {
  return value.trim() !== "" && !/^\[.*\]$/.test(value.trim());
}
