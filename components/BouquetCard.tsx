import Image from "next/image";
import Link from "next/link";
import { categoryLabels, type Bouquet } from "@/content/bouquets";
import { ApprovedSticker } from "./avgust/Avgust";

/**
 * Карточка букета.
 * На главной — компактная (variant="fresh"), в каталоге — с бейджем категории
 * и кремовой кнопкой (variant="catalog").
 */
export function BouquetCard({
  bouquet,
  variant = "fresh",
  className = "",
}: {
  bouquet: Bouquet;
  variant?: "fresh" | "catalog";
  className?: string;
}) {
  const isCatalog = variant === "catalog";
  // В каталоге у страницы есть H1, поэтому названия карточек — H2; на главной — H3
  const Title = isCatalog ? "h2" : "h3";

  return (
    <article
      className={`group relative flex flex-col overflow-hidden rounded-[20px] bg-surface sm:rounded-[24px] ${className}`}
    >
      <div
        className={`relative overflow-hidden ${isCatalog ? "h-[340px] sm:h-[400px]" : "h-[280px] sm:h-[380px]"}`}
      >
        <Image
          src={bouquet.image}
          alt={bouquet.name}
          fill
          sizes={
            isCatalog
              ? "(min-width: 1360px) 440px, (min-width: 640px) 50vw, 100vw"
              : "(min-width: 1360px) 320px, (min-width: 640px) 50vw, 260px"
          }
          className="object-cover object-[center_35%] transition-transform duration-500 group-hover:scale-[1.04] motion-reduce:transition-none"
        />
        {bouquet.approved && (
          <ApprovedSticker className="absolute top-3.5 right-3.5 scale-75 sm:top-[18px] sm:right-[18px] sm:scale-90" />
        )}
        {isCatalog && (
          <span className="absolute top-3.5 left-3.5 rounded-full bg-ink/80 px-3.5 py-2 text-[13px] font-extrabold">
            {categoryLabels[bouquet.category]}
          </span>
        )}
      </div>
      <div className="flex flex-1 flex-col gap-3 p-4 sm:p-5">
        <div className="flex items-baseline justify-between gap-3">
          <Title className="font-display text-[16px] font-bold sm:text-[20px]">{bouquet.name}</Title>
          <span className="text-[14px] font-bold whitespace-nowrap text-accent sm:text-[15px]">
            ±{bouquet.price} ₽
          </span>
        </div>
        <p className="flex-1 text-[14px] leading-[1.5] text-muted sm:text-[15px]">{bouquet.note}</p>
        <Link
          href={`/?bouquet=${encodeURIComponent(bouquet.name)}#order`}
          className={`inline-flex min-h-12 items-center justify-center rounded-full text-[15px] font-extrabold no-underline transition-colors ${
            isCatalog
              ? "bg-cream text-ink hover:bg-accent hover:text-on-accent"
              : "border-2 border-line-strong hover:border-accent hover:text-accent"
          }`}
        >
          Хочу такой
          <span className="sr-only">
            : {bouquet.name}
            {bouquet.approved && " (Август одобрил)"}
          </span>
        </Link>
      </div>
    </article>
  );
}
