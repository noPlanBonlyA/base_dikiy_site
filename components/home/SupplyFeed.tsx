import Image from "next/image";
import Link from "next/link";
import { site } from "@/content/site";
import { supply } from "@/content/supply";
import { getChannelPosts } from "@/lib/telegram-feed";
import { h2 } from "../ui";

/** Флаги свёрстаны полосками, без картинок */
function Flag({ id, name }: { id: string; name: string }) {
  const box = "flex h-[30px] w-11 shrink-0 overflow-hidden rounded-md";
  if (id === "nl")
    return (
      <span role="img" aria-label={`Флаг: ${name}`} className={`${box} flex-col`}>
        <span className="flex-1 bg-[#AE1C28]" />
        <span className="flex-1 bg-white" />
        <span className="flex-1 bg-[#21468B]" />
      </span>
    );
  if (id === "ec")
    return (
      <span role="img" aria-label={`Флаг: ${name}`} className={`${box} flex-col`}>
        <span className="flex-[2] bg-[#FFD100]" />
        <span className="flex-1 bg-[#034EA2]" />
        <span className="flex-1 bg-[#ED1C24]" />
      </span>
    );
  if (id === "ke")
    return (
      <span role="img" aria-label={`Флаг: ${name}`} className={`${box} flex-col`}>
        <span className="flex-[3] border-b-2 border-white bg-ink" />
        <span className="flex-[3] bg-[#BB0000]" />
        <span className="flex-[3] border-t-2 border-white bg-[#006600]" />
      </span>
    );
  return (
    <span aria-hidden="true" className={`${box} items-center justify-center bg-leaf`}>
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#F3EEE3" strokeWidth={2.2} strokeLinecap="round" strokeLinejoin="round">
        <path d="M5 19C5 10 11 5 20 4c0 9-5 15-14 15z" />
        <path d="M5 19 13 11" />
      </svg>
    </span>
  );
}

function TelegramIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M21 4 3 11l6 2 2 6 3-4 5 4z" />
      <path d="m9 13 8-6" />
    </svg>
  );
}

/** «Что приехало сегодня»: страны-поставщики и последние посты канала */
export async function SupplyFeed() {
  const posts = await getChannelPosts(3);

  return (
    <section aria-labelledby="supply-title" className="container-site flex flex-col gap-6 pt-7 pb-7 sm:gap-10 lg:pt-[60px] lg:pb-20">
      <div className="flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
        <div className="flex flex-col gap-3.5">
          <p className="label-caps inline-flex items-center gap-2.5 text-muted">
            <span aria-hidden="true" className="size-2.5 animate-pulse-dot rounded-full bg-hot motion-reduce:animate-none" />
            {supply.live}
          </p>
          <h2 id="supply-title" className={h2}>
            {supply.title[0]}
            <br />
            {supply.title[1]}
          </h2>
        </div>
        <a
          href={site.telegram.url}
          className="inline-flex min-h-14 shrink-0 items-center gap-2.5 self-start rounded-full border-2 border-cream px-6 text-[16px] font-extrabold transition-colors hover:border-accent hover:text-accent sm:self-auto"
        >
          <TelegramIcon />
          {supply.channel} @{site.telegram.handle}
        </a>
      </div>

      <ul className="grid grid-cols-1 gap-3 sm:grid-cols-2 sm:gap-4 lg:grid-cols-4">
        {supply.origins.map((o) => (
          <li key={o.id} className="flex flex-col gap-3.5 rounded-[24px] bg-surface p-5 sm:p-[22px]">
            <div className="flex items-center gap-3">
              <Flag id={o.id} name={o.name} />
              <h3 className="font-display text-[18px] font-bold">{o.name}</h3>
            </div>
            <p className="text-[15px] leading-[1.5] text-cream-2">{o.flowers}</p>
          </li>
        ))}
      </ul>

      {posts.length > 0 ? (
        <ul className="grid grid-cols-1 gap-4 sm:gap-5 md:grid-cols-3">
          {posts.map((p) => (
            <li key={p.id}>
              <article className="flex h-full flex-col overflow-hidden rounded-[24px] bg-surface sm:rounded-[28px]">
                {p.image && (
                  <div className="relative h-[260px] sm:h-[300px]">
                    <Image
                      src={p.image}
                      alt="Фото из поста в канале"
                      fill
                      sizes="(min-width: 768px) 33vw, 100vw"
                      className="object-cover"
                    />
                  </div>
                )}
                <div className="flex flex-1 flex-col gap-2.5 p-5">
                  <a href={p.url} className="link-hover text-[13px] font-bold text-muted">
                    {p.dateLabel} · из канала
                  </a>
                  <p className="line-clamp-6 text-[16px] leading-[1.5] whitespace-pre-line sm:text-[17px]">{p.text}</p>
                  <Link href="/#order" className="link-hover mt-auto pt-1 text-[15px] font-extrabold text-accent">
                    {supply.want} →
                  </Link>
                </div>
              </article>
            </li>
          ))}
        </ul>
      ) : (
        <p className="rounded-[24px] border-2 border-dashed border-line-strong p-6 text-[17px] text-cream-2">
          {supply.empty}
        </p>
      )}
    </section>
  );
}
