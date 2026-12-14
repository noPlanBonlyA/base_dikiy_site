import Image from "next/image";
import Link from "next/link";
import { home } from "@/content/home";
import { btnPrimary, btnSecondary } from "../ui";

export function Hero() {
  const t = home.hero;

  return (
    <section
      id="top"
      className="container-site grid gap-[18px] pt-2 pb-7 lg:grid-cols-2 lg:grid-rows-[1fr_auto] lg:gap-x-12 lg:gap-y-10 lg:pt-8 lg:pb-[72px]"
    >
      {/* Текст */}
      <div className="flex flex-col gap-[18px] lg:gap-7 lg:pt-6">
        <p className="label-caps text-[12px] text-muted sm:text-[14px]">
          <span className="sm:hidden">{t.eyebrowShort}</span>
          <span className="hidden sm:inline">{t.eyebrow}</span>
        </p>
        <h1 className="font-display text-[clamp(56px,17vw,132px)] font-black leading-[0.88] tracking-[-0.04em] lg:text-[clamp(88px,8.6vw,124px)]">
          {t.title}
          <span className="text-accent">.</span>
        </h1>
        <p className="max-w-[560px] font-display text-[20px] font-medium leading-[1.25] sm:text-[clamp(22px,2.3vw,30px)] sm:leading-[1.2]">
          {t.lead}
        </p>
        <p className="hidden max-w-[520px] text-[18px] leading-[1.55] text-cream-2 sm:block">
          {t.text}
        </p>
      </div>

      {/* Фото */}
      <div className="relative h-[440px] sm:h-[560px] lg:row-span-2 lg:h-auto lg:min-h-[640px]">
        <Image
          src="/photos/hero.jpg"
          alt={t.imageAlt}
          fill
          preload
          sizes="(min-width: 1024px) 50vw, 100vw"
          className="rounded-[24px] object-cover object-[center_30%] lg:rounded-[28px]"
        />
        <p className="absolute top-4 right-4 rounded-full bg-ink/80 px-4 py-2.5 text-[14px] font-bold lg:top-[22px] lg:right-[22px]">
          {t.badge}
        </p>
        <p className="absolute -right-1.5 bottom-7 rotate-[5deg] rounded-xl bg-hot px-4 py-2.5 font-display text-[16px] leading-[1.05] font-black text-ink lg:right-auto lg:bottom-14 lg:-left-[22px] lg:-rotate-6 lg:rounded-[14px] lg:px-[22px] lg:py-3.5 lg:text-[22px]">
          {t.sticker[0]}
          <br />
          {t.sticker[1]}
        </p>
      </div>

      {/* Кнопки */}
      <div className="flex flex-col gap-3.5 sm:flex-row sm:flex-wrap lg:self-end">
        <Link href="#order" className={btnPrimary}>
          {t.primary}
        </Link>
        <Link href="/catalog" className={btnSecondary}>
          {t.secondary}
        </Link>
      </div>
    </section>
  );
}
