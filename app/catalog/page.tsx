import type { Metadata } from "next";
import { CatalogGrid } from "@/components/catalog/CatalogGrid";
import { btnPrimary } from "@/components/ui";
import { catalog } from "@/content/catalog";
import { site } from "@/content/site";

export const metadata: Metadata = {
  title: "Букеты",
  description: catalog.text,
  alternates: { canonical: "/catalog" },
};

export default function CatalogPage() {
  return (
    <>
      <section className="container-site flex flex-col gap-4 pt-4 pb-6 sm:pt-10 sm:pb-8">
        <h1 className="font-display text-[clamp(44px,9vw,88px)] font-black leading-[0.92] tracking-[-0.04em]">
          {catalog.title[0]}
          <br />
          {catalog.title[1]}
        </h1>
        <p className="max-w-[760px] text-[16px] leading-[1.55] text-cream-2 sm:text-[18px]">
          {catalog.text}
        </p>
      </section>

      <CatalogGrid />

      <section className="container-site pb-16 sm:pb-[100px]">
        <div className="flex flex-col gap-6 rounded-[28px] border-2 border-dashed border-line-strong p-6 sm:rounded-[32px] sm:p-12 lg:flex-row lg:items-center lg:justify-between">
          <div className="flex max-w-[720px] flex-col gap-2.5">
            <h2 className="font-display text-[clamp(28px,5vw,40px)] font-black leading-none tracking-[-0.02em]">
              {catalog.cta.title}
            </h2>
            <p className="text-[16px] leading-[1.55] text-cream-2 sm:text-[18px]">{catalog.cta.text}</p>
          </div>
          <a href={site.telegram.url} className={`${btnPrimary} shrink-0`}>
            {catalog.cta.button}
          </a>
        </div>
      </section>
    </>
  );
}
