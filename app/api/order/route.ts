/**
 * POST /api/order — принимает заявку с сайта и пересылает её братьям в Telegram.
 *
 * Нужны переменные окружения (см. .env.example):
 *   TELEGRAM_BOT_TOKEN — токен бота от @BotFather
 *   TELEGRAM_CHAT_ID   — id чата, куда бот пишет заявки
 */
import {
  boldnessLabels,
  deliveryLabels,
  normalizeOrder,
  validateOrder,
  type OrderPayload,
} from "@/lib/order";

/* ---------- Защита от спама: не больше 5 заявок за 10 минут с одного IP ---------- */
// Счётчик живёт в памяти сервера. На Vercel у каждого экземпляра функции он свой,
// поэтому это «мягкая» защита. Если спам всё-таки пойдёт — переходить на Upstash/Vercel KV.

const WINDOW_MS = 10 * 60 * 1000;
const MAX_PER_WINDOW = 5;
const hits = new Map<string, number[]>();

function isRateLimited(ip: string, now: number): boolean {
  const recent = (hits.get(ip) ?? []).filter((t) => now - t < WINDOW_MS);
  if (recent.length >= MAX_PER_WINDOW) {
    hits.set(ip, recent);
    return true;
  }
  recent.push(now);
  hits.set(ip, recent);

  // Чистим старые записи, чтобы Map не рос бесконечно
  if (hits.size > 5000) {
    for (const [key, times] of hits) {
      if (times.every((t) => now - t >= WINDOW_MS)) hits.delete(key);
    }
  }
  return false;
}

function clientIp(request: Request): string {
  const forwarded = request.headers.get("x-forwarded-for");
  if (forwarded) return forwarded.split(",")[0].trim();
  return request.headers.get("x-real-ip") ?? "unknown";
}

/* ---------- Сообщение в Telegram ---------- */

function escapeHtml(text: string): string {
  return text.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
}

function formatDate(iso: string): string {
  const [y, m, d] = iso.split("-");
  return `${d}.${m}.${y}`;
}

function formatContact(contact: string): string {
  const username = contact
    .replace(/^(https?:\/\/)?(t\.me\/|telegram\.me\/)/i, "")
    .replace(/^@/, "");
  // Telegram-ник превращаем в ссылку, телефон Telegram подсветит сам
  if (/^[a-zA-Z][a-zA-Z0-9_]{4,31}$/.test(username)) {
    return `<a href="https://t.me/${username}">@${username}</a>`;
  }
  return escapeHtml(contact);
}

function buildMessage(order: OrderPayload): string {
  const title = order.jar
    ? "Заявка из конструктора банки"
    : order.surprise
      ? "Заявка «Удиви меня»"
      : "Новая заявка с сайта";
  const lines: string[] = [`<b>${title}</b>`, ""];
  const add = (label: string, value: string) => {
    if (value) lines.push(`<b>${label}:</b> ${value}`);
  };
  const list = (items: string[]) => escapeHtml(items.join(", "));

  add("Имя", escapeHtml(order.name));
  add("Контакт", formatContact(order.contact));
  add("Букет из каталога", escapeHtml(order.bouquet));
  add("Повод", escapeHtml(order.reason));
  add("Бюджет", escapeHtml(order.budget));
  add("Когда", order.date ? formatDate(order.date) : "");
  if (!order.surprise && !order.jar) add("Получение", deliveryLabels[order.delivery]);
  add("Куда везти", escapeHtml(order.address));
  if (order.boldness) {
    add("Дерзость", `${order.boldness}/5 — ${boldnessLabels[order.boldness - 1]}`);
  }
  if (order.surprise) {
    add("Барабан выдал", order.picks.length ? list(order.picks) : "не крутили, на ваш вкус");
  }
  if (order.jar) {
    add("Банка", escapeHtml(`${order.jar.can}, ${order.jar.size}, ${order.jar.mood.toLowerCase()}`));
    add("Цветы в банке", order.jar.flowers.length ? list(order.jar.flowers) : "на ваш выбор");
  }
  if (order.flowers) {
    lines.push("", "<b>Пожелания:</b>", escapeHtml(order.flowers));
  }
  if (order.note) {
    const sign = order.anonymous
      ? "Тайный поклонник"
      : order.signature
        ? `— ${order.signature}`
        : "без подписи";
    lines.push("", "<b>Записка:</b>", escapeHtml(order.note), `<i>${escapeHtml(sign)}</i>`);
  }
  return lines.join("\n");
}

async function sendToTelegram(text: string, token: string, chatId: string) {
  const res = await fetch(`https://api.telegram.org/bot${token}/sendMessage`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      chat_id: chatId,
      text,
      parse_mode: "HTML",
      link_preview_options: { is_disabled: true },
    }),
    signal: AbortSignal.timeout(10_000),
  });
  if (!res.ok) {
    // Токен в лог не пишем — только ответ Telegram
    throw new Error(`Telegram ответил ${res.status}: ${await res.text()}`);
  }
}

/* ---------- Обработчик ---------- */

function json(body: unknown, status = 200) {
  return Response.json(body, { status });
}

export async function POST(request: Request) {
  // Слишком большой запрос — точно не наша форма
  const raw = await request.text();
  if (raw.length > 10_000) {
    return json({ ok: false, error: "Слишком длинная заявка" }, 413);
  }

  let data: unknown;
  try {
    data = JSON.parse(raw);
  } catch {
    return json({ ok: false, error: "Не получилось прочитать заявку" }, 400);
  }

  const order = normalizeOrder(data);

  // Бот заполнил скрытое поле: делаем вид, что всё хорошо, но никуда не отправляем
  if (order.website) {
    return json({ ok: true });
  }

  const errors = validateOrder(order);
  if (Object.keys(errors).length > 0) {
    return json({ ok: false, errors }, 422);
  }

  if (isRateLimited(clientIp(request), Date.now())) {
    return json(
      { ok: false, error: "Слишком много заявок подряд. Подожди немного или напиши нам в Telegram." },
      429,
    );
  }

  const token = process.env.TELEGRAM_BOT_TOKEN;
  const chatId = process.env.TELEGRAM_CHAT_ID;
  const text = buildMessage(order);

  if (!token || !chatId) {
    if (process.env.NODE_ENV !== "production") {
      // Локально без бота: просто показываем заявку в консоли
      console.info("[order] TELEGRAM_* не заданы, заявка не отправлена:\n" + text);
      return json({ ok: true });
    }
    console.error("[order] Не заданы TELEGRAM_BOT_TOKEN / TELEGRAM_CHAT_ID");
    return json({ ok: false, error: "Форма временно не работает. Напиши нам в Telegram." }, 503);
  }

  try {
    await sendToTelegram(text, token, chatId);
  } catch (err) {
    console.error("[order] Не удалось отправить в Telegram:", err);
    return json({ ok: false, error: "Не получилось отправить. Попробуй ещё раз или напиши нам в Telegram." }, 502);
  }

  return json({ ok: true });
}
