/**
 * Заявка на букет: общие типы и проверка.
 * Этот файл используют и форма (в браузере), и /api/order (на сервере),
 * поэтому правила проверки везде одинаковые.
 */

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
} as const;

export const deliveryLabels: Record<OrderPayload["delivery"], string> = {
  delivery: "Курьер по Москве",
  pickup: "Заберу сам",
};

/**
 * Похоже ли на телефон или Telegram:
 * телефон — минимум 10 цифр, Telegram — @username, t.me/username или просто username.
 */
export function isValidContact(value: string): boolean {
  const v = value.trim();
  const digits = v.replace(/\D/g, "");
  if (/^[+\d\s()\-.]+$/.test(v) && digits.length >= 10 && digits.length <= 15) return true;
  const tg = v.replace(/^(https?:\/\/)?(t\.me\/|telegram\.me\/)/i, "").replace(/^@/, "");
  return /^[a-zA-Z][a-zA-Z0-9_]{4,31}$/.test(tg);
}

/** Приводим всё к строкам и обрезаем пробелы */
export function normalizeOrder(raw: unknown): OrderPayload {
  const r = (raw && typeof raw === "object" ? raw : {}) as Record<string, unknown>;
  const str = (key: string, max: number) =>
    typeof r[key] === "string" ? (r[key] as string).trim().slice(0, max) : "";

  return {
    name: str("name", limits.name),
    contact: str("contact", limits.contact),
    reason: str("reason", limits.reason),
    flowers: str("flowers", limits.flowers),
    budget: str("budget", limits.budget),
    date: str("date", limits.date),
    delivery: r.delivery === "pickup" ? "pickup" : "delivery",
    bouquet: str("bouquet", limits.bouquet),
    consent: r.consent === true || r.consent === "on" || r.consent === "true",
    website: str("website", 200),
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
