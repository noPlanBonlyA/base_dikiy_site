import Image from "next/image";
import Link from "next/link";
import type { Bouquet } from "@/content/bouquets";

/** Карточка букета: используется на главной и в каталоге */
export function BouquetCard({
  bouquet,
  className = "",
}: {
  bouquet: Bouquet;
  className?: string;
}) {
  return (
    <article
      className={`group relative flex flex-col overflow-hidden rounded-[20px] bg-surface sm:rounded-[24px] ${className}`}
    >
      <div className="relative h-[280px] overflow-hidden sm:h-[380px]">
        <Image
          src={bouquet.image}
          alt={bouquet.name}
          fill
          sizes="(min-width: 1360px) 320px, (min-width: 640px) 50vw, 260px"
          className="object-cover transition-transform duration-500 group-hover:scale-[1.04] motion-reduce:transition-none"
        />
      </div>
      <div className="flex flex-1 flex-col gap-3 p-4 sm:p-5">
        <div className="flex items-baseline justify-between gap-3">
          <h3 className="font-display text-[16px] font-bold sm:text-[20px]">{bouquet.name}</h3>
          <span className="text-[14px] font-bold whitespace-nowrap text-accent sm:text-[15px]">
            ±{bouquet.price} ₽
          </span>
        </div>
        <p className="text-[14px] leading-[1.5] text-muted sm:text-[15px]">{bouquet.note}</p>
        <Link
          href="#order"
          className="mt-auto inline-flex min-h-12 items-center justify-center rounded-full border-2 border-line-strong text-[15px] font-extrabold no-underline transition-colors hover:border-accent hover:text-accent"
        >
          Хочу такой
          <span className="sr-only">: {bouquet.name}</span>
        </Link>
      </div>
    </article>
  );
}
