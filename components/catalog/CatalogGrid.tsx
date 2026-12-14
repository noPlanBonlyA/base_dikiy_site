"use client";

import { useState } from "react";
import {
  bouquets,
  categoryLabels,
  type BouquetCategory,
} from "@/content/bouquets";
import { catalog } from "@/content/catalog";
import { BouquetCard } from "../BouquetCard";

type Filter = "all" | BouquetCategory;

const filters: { value: Filter; label: string }[] = [
  { value: "all", label: catalog.allLabel },
  ...(Object.keys(categoryLabels) as BouquetCategory[]).map((value) => ({
    value,
    label: categoryLabels[value],
  })),
];

/** «1 букет», «3 букета», «7 букетов» */
function countLabel(n: number) {
  const mod10 = n % 10;
  const mod100 = n % 100;
  let word = "букетов";
  if (mod10 === 1 && mod100 !== 11) word = "букет";
  else if (mod10 >= 2 && mod10 <= 4 && (mod100 < 12 || mod100 > 14)) word = "букета";
  return `${n} ${word} в подборке`;
}

export function CatalogGrid() {
  const [filter, setFilter] = useState<Filter>("all");
  const shown = filter === "all" ? bouquets : bouquets.filter((b) => b.category === filter);

  return (
    <>
      <div className="container-site flex flex-wrap items-center justify-between gap-4 pb-6 sm:pb-8">
        <div role="group" aria-label="Фильтр букетов" className="flex flex-wrap gap-2 sm:gap-2.5">
          {filters.map((f) => {
            const on = f.value === filter;
            return (
              <button
                key={f.value}
                type="button"
                aria-pressed={on}
                onClick={() => setFilter(f.value)}
                className={`min-h-11 cursor-pointer rounded-full border-2 px-5 text-[15px] font-extrabold transition-colors ${
                  on
                    ? "border-accent bg-accent text-on-accent"
                    : "border-line-strong text-cream hover:border-cream"
                }`}
              >
                {f.label}
              </button>
            );
          })}
        </div>
        <p aria-live="polite" className="text-[15px] font-bold text-muted">
          {countLabel(shown.length)}
        </p>
      </div>

      <div className="container-site pb-14 sm:pb-20">
        {shown.length > 0 ? (
          <ul className="grid grid-cols-[repeat(auto-fill,minmax(min(300px,100%),1fr))] gap-4 sm:gap-5">
            {shown.map((b) => (
              <li key={b.name} className="flex">
                <BouquetCard bouquet={b} variant="catalog" className="w-full" />
              </li>
            ))}
          </ul>
        ) : (
          <p className="text-[18px] text-cream-2">{catalog.empty}</p>
        )}
      </div>
    </>
  );
}
