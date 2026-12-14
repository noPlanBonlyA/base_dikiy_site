/**
 * Заявка на букет: общие типы и проверка.
 * Этот файл используют и формы (в браузере), и /api/order (на сервере),
 * поэтому правила проверки везде одинаковые.
 *
 * Всё, что человек выбрал в фишках (шкала дерзости, записка, «Удиви меня»,
 * конструктор банки), едет в одной заявке.
 */

/** Набросок из конструктора банки */
export type JarSketch = {
  can: string;
  size: string;
  mood: string;
  flowers: string[];
};

export type OrderPayload = {
  name: string;
  contact: string;
  reason: string;
  flowers: string;
  budget: string;
  date: string;
  delivery: "delivery" | "pickup";
  /** Букет из каталога, если человек нажал «Хочу такой» */
  bouquet: string;
  /** Шкала дерзости 1–5, 0 — не выбрано */
  boldness: number;
  /** Записка к букету */
  note: string;
  signature: string;
  anonymous: boolean;
  /** «Удиви меня» */
  surprise: boolean;
  picks: string[];
  address: string;
  /** Конструктор банки */
  jar: JarSketch | null;
  consent: boolean;
  /** Ловушка для ботов: у людей всегда пустая */
  website: string;
};

export type OrderErrors = Partial<Record<keyof OrderPayload, string>>;

/** Максимальная длина каждого поля, чтобы в чат не прилетела простыня */
export const limits = {
  name: 80,
  contact: 80,
  reason: 40,
  flowers: 1500,
  budget: 40,
  date: 10,
  bouquet: 80,
  note: 140,
  signature: 60,
  address: 200,
  item: 40,
} as const;

export const deliveryLabels: Record<OrderPayload["delivery"], string> = {
  delivery: "Курьер по Москве",
  pickup: "Заберу сам",
};

/** Уровни шкалы дерзости (подписи для заявки) */
export const boldnessLabels = [
  "Для мамы",
  "Для коллеги",
  "Для своих",
  "Для тех, кто шарит",
  "Дико, как у пацанов",
] as const;

/** Пустая заявка: от неё отталкиваются все формы */
export const emptyOrder: OrderPayload = {
  name: "",
  contact: "",
  reason: "",
  flowers: "",
  budget: "",
  date: "",
  delivery: "delivery",
  bouquet: "",
  boldness: 0,
  note: "",
  signature: "",
  anonymous: false,
  surprise: false,
  picks: [],
  address: "",
  jar: null,
  consent: false,
  website: "",
};

/**
 * Похоже ли на телефон или Telegram:
 * телефон — от 10 до 15 цифр, Telegram — @username, t.me/username или просто username.
 */
export function isValidContact(value: string): boolean {
  const v = value.trim();
  const digits = v.replace(/\D/g, "");
  if (/^[+\d\s()\-.]+$/.test(v) && digits.length >= 10 && digits.length <= 15) return true;
  const tg = v.replace(/^(https?:\/\/)?(t\.me\/|telegram\.me\/)/i, "").replace(/^@/, "");
  return /^[a-zA-Z][a-zA-Z0-9_]{4,31}$/.test(tg);
}

const isTrue = (v: unknown) => v === true || v === "on" || v === "true";

function strList(v: unknown, maxItems: number): string[] {
  if (!Array.isArray(v)) return [];
  return v
    .filter((x): x is string => typeof x === "string")
    .map((x) => x.trim().slice(0, limits.item))
    .filter(Boolean)
    .slice(0, maxItems);
}

/** Приводим всё к нужным типам и обрезаем лишнее */
export function normalizeOrder(raw: unknown): OrderPayload {
  const r = (raw && typeof raw === "object" ? raw : {}) as Record<string, unknown>;
  const str = (v: unknown, max: number) => (typeof v === "string" ? v.trim().slice(0, max) : "");

  const boldness = Number(r.boldness);
  const jarRaw = r.jar && typeof r.jar === "object" ? (r.jar as Record<string, unknown>) : null;

  return {
    name: str(r.name, limits.name),
    contact: str(r.contact, limits.contact),
    reason: str(r.reason, limits.reason),
    flowers: str(r.flowers, limits.flowers),
    budget: str(r.budget, limits.budget),
    date: str(r.date, limits.date),
    delivery: r.delivery === "pickup" ? "pickup" : "delivery",
    bouquet: str(r.bouquet, limits.bouquet),
    boldness: Number.isInteger(boldness) && boldness >= 1 && boldness <= 5 ? boldness : 0,
    note: str(r.note, limits.note),
    signature: str(r.signature, limits.signature),
    anonymous: isTrue(r.anonymous),
    surprise: isTrue(r.surprise),
    picks: strList(r.picks, 3),
    address: str(r.address, limits.address),
    jar: jarRaw
      ? {
          can: str(jarRaw.can, limits.item),
          size: str(jarRaw.size, limits.item),
          mood: str(jarRaw.mood, limits.item),
          flowers: strList(jarRaw.flowers, 12),
        }
      : null,
    consent: isTrue(r.consent),
    website: str(r.website, 200),
  };
}

export function validateOrder(order: OrderPayload): OrderErrors {
  const errors: OrderErrors = {};

  if (!order.contact) {
    errors.contact = "Оставь телефон или Telegram — иначе как мы тебе ответим?";
  } else if (!isValidContact(order.contact)) {
    errors.contact = "Не похоже на телефон или Telegram. Пример: +7 999 123-45-67 или @username";
  }

  if (order.date && !/^\d{4}-\d{2}-\d{2}$/.test(order.date)) {
    errors.date = "Дата какая-то странная, выбери в календаре";
  }

  if (!order.consent) {
    errors.consent = "Нужно согласие на обработку данных, без него не можем принять заявку";
  }

  return errors;
}
