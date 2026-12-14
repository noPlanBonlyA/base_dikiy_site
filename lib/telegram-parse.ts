/**
 * Разбор публичной веб-версии Telegram-канала (https://t.me/s/<канал>).
 * Отдельный файл без зависимостей от Next.js — так его проще проверить.
 */

export type FeedPost = {
  id: string;
  url: string;
  /** ISO-дата публикации */
  date: string;
  /** «Сегодня», «Вчера» или «12 декабря» (по Москве) */
  dateLabel: string;
  text: string;
  /** Первое фото поста, если есть */
  image?: string;
};

const ENTITIES: Record<string, string> = {
  "&amp;": "&",
  "&lt;": "<",
  "&gt;": ">",
  "&quot;": '"',
  "&#39;": "'",
  "&nbsp;": " ",
};

function htmlToText(html: string): string {
  return (
    html
      .replace(/<br\s*\/?>/gi, "\n")
      .replace(/<[^>]+>/g, "")
      .replace(/&(amp|lt|gt|quot|nbsp|#39);/g, (m) => ENTITIES[m] ?? m)
      .replace(/&#(\d+);/g, (_, n) => String.fromCodePoint(Number(n)))
      // Эмодзи в интерфейсе не используем — убираем их и из постов
      .replace(/[\p{Extended_Pictographic}\u{FE0F}\u{200D}]/gu, "")
      .replace(/[ \t]+\n/g, "\n")
      .replace(/\n{3,}/g, "\n\n")
      .trim()
  );
}

const moscowDay = new Intl.DateTimeFormat("ru-RU", {
  timeZone: "Europe/Moscow",
  year: "numeric",
  month: "2-digit",
  day: "2-digit",
});
const moscowLong = new Intl.DateTimeFormat("ru-RU", {
  timeZone: "Europe/Moscow",
  day: "numeric",
  month: "long",
});

function dateLabel(iso: string, now: Date): string {
  const d = new Date(iso);
  const day = moscowDay.format(d);
  if (day === moscowDay.format(now)) return "Сегодня";
  if (day === moscowDay.format(new Date(now.getTime() - 86_400_000))) return "Вчера";
  return moscowLong.format(d);
}

export function parseChannelPage(html: string, limit: number, now = new Date()): FeedPost[] {
  const posts: FeedPost[] = [];
  const blocks = html.split('class="tgme_widget_message_wrap').slice(1);

  for (const block of blocks) {
    const id = block.match(/data-post="([^"]+)"/)?.[1];
    const date = block.match(/<time datetime="([^"]+)"/)?.[1];
    if (!id || !date) continue;

    const textHtml = block.match(/js-message_text"[^>]*>([\s\S]*?)<\/div>/)?.[1] ?? "";
    const image = block.match(/tgme_widget_message_photo_wrap[^>]*background-image:url\('([^']+)'\)/)?.[1];
    const text = htmlToText(textHtml);
    if (!text && !image) continue;

    posts.push({ id, url: `https://t.me/${id}`, date, dateLabel: dateLabel(date, now), text, image });
  }

  // На странице посты идут от старых к новым. «Что приехало» — про фото,
  // поэтому сначала берём свежие посты с картинкой, а если их мало — добираем текстовыми.
  const newest = posts.reverse();
  const withImage = newest.filter((p) => p.image);
  if (withImage.length >= limit) return withImage.slice(0, limit);
  const picked = new Set(withImage);
  for (const p of newest) {
    if (picked.size >= limit) break;
    picked.add(p);
  }
  return newest.filter((p) => picked.has(p));
}
