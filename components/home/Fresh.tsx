import Link from "next/link";
import { freshBouquets } from "@/content/bouquets";
import { home } from "@/content/home";
import { BouquetCard } from "../BouquetCard";
import { ArrowRight } from "../icons";
import { h2 } from "../ui";

/** «Свежак с базы»: на мобиле — горизонтальный скролл, на десктопе — сетка */
export function Fresh() {
  const t = home.fresh;

  return (
    <section
      aria-labelledby="fresh-title"
      className="container-site flex flex-col gap-4 pt-7 pb-7 sm:gap-9 lg:pt-[60px] lg:pb-20"
    >
      <div className="flex flex-wrap items-end justify-between gap-4 sm:gap-5">
        <h2 id="fresh-title" className={h2}>
          {t.title[0]} <br className="hidden sm:inline" />
          {t.title[1]}
        </h2>
        <Link
          href="/catalog"
          className="link-hover inline-flex items-center gap-2 text-[15px] font-extrabold sm:text-[17px]"
        >
          {t.all}
          <ArrowRight size={18} />
        </Link>
      </div>

      <ul className="-mx-5 flex snap-x snap-mandatory scroll-px-5 gap-3 overflow-x-auto px-5 pb-2 sm:mx-0 sm:grid sm:grid-cols-[repeat(auto-fill,minmax(280px,1fr))] sm:gap-5 sm:overflow-visible sm:px-0 sm:pb-0">
        {freshBouquets.map((b) => (
          <li key={b.name} className="flex w-[260px] shrink-0 snap-start sm:w-auto">
            <BouquetCard bouquet={b} className="w-full" />
          </li>
        ))}
      </ul>
    </section>
  );
}
