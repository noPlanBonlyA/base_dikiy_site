import Image from "next/image";
import Link from "next/link";
import { home } from "@/content/home";
import { btnLight } from "../ui";

/** «Фирменная банка» */
export function Jar() {
  const t = home.jar;

  return (
    <section
      id="banka"
      className="container-site grid scroll-mt-4 gap-4 pt-11 pb-7 lg:grid-cols-2 lg:gap-x-14 lg:gap-y-6 lg:pt-[120px] lg:pb-20"
    >
      <div className="flex flex-col gap-4 lg:col-start-2 lg:row-start-1 lg:gap-6 lg:self-end">
        <p className="label-caps text-[12px] text-accent sm:text-[14px]">{t.eyebrow}</p>
        <h2 className="font-display text-[clamp(40px,8.5vw,72px)] font-black leading-[0.95] tracking-[-0.03em]">
          {t.title}
        </h2>
      </div>

      <div className="relative h-[340px] sm:h-[480px] lg:col-start-1 lg:row-span-2 lg:row-start-1 lg:h-[620px]">
        <Image
          src="/photos/side.jpg"
          alt={t.imageAlt}
          fill
          sizes="(min-width: 1024px) 50vw, 100vw"
          className="rounded-[24px] object-cover object-[center_40%] lg:rounded-[28px]"
        />
      </div>

      <div className="flex flex-col gap-4 lg:col-start-2 lg:row-start-2 lg:gap-6 lg:self-start">
        <p className="text-[16px] leading-[1.55] text-cream-2 sm:text-[19px] sm:leading-[1.6]">
          {t.text}
        </p>
        <ul className="grid grid-cols-3 gap-2 sm:gap-3">
          {t.sizes.map((s) => (
            <li
              key={s.name}
              className="flex flex-col gap-1.5 rounded-[18px] bg-surface p-3.5 sm:p-5"
            >
              <span className="font-display text-[16px] font-bold sm:text-[20px]">{s.name}</span>
              <span className="text-[14px] text-muted sm:text-[15px]">от {s.price} ₽</span>
            </li>
          ))}
        </ul>
        <Link href="#order" className={`${btnLight} self-start`}>
          {t.cta}
        </Link>
      </div>
    </section>
  );
}
