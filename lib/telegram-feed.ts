/**
 * Последние посты Telegram-канала для блока «Что приехало сегодня».
 *
 * Берём публичную веб-версию канала https://t.me/s/<канал> — без бота и токенов.
 * Это хрупко: если Telegram поменяет вёрстку, парсер вернёт пустой список,
 * и на сайте останется только кнопка «Канал». Надёжнее — бот-админ канала,
 * который складывает посты в базу (см. design-pack/FEATURES.md, фишка 6).
 *
 * Результат кэшируется на 5 минут.
 */
import { cacheLife } from "next/cache";
import { site } from "@/content/site";

import { parseChannelPage, type FeedPost } from "./telegram-parse";

export type { FeedPost };

export async function getChannelPosts(limit = 3): Promise<FeedPost[]> {
  "use cache";
  cacheLife({ stale: 300, revalidate: 300, expire: 86_400 });

  try {
    const res = await fetch(`https://t.me/s/${site.telegram.handle}`, {
      headers: { "User-Agent": "Mozilla/5.0 (compatible; BaseDikiySite/1.0)" },
      signal: AbortSignal.timeout(8_000),
    });
    if (!res.ok) return [];
    return parseChannelPage(await res.text(), limit);
  } catch {
    return [];
  }
}
