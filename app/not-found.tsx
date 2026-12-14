import type { Metadata } from "next";
import Link from "next/link";
import { AvgustHead } from "@/components/avgust/Avgust";
import { btnPrimary, btnSecondary } from "@/components/ui";

export const metadata: Metadata = {
  title: "Август сожрал эту страницу",
};

const four = "font-display text-[clamp(110px,24vw,220px)] leading-[0.8] font-black tracking-[-0.06em]";

export default function NotFound() {
  return (
    <section className="container-site pt-4 pb-16 sm:pt-8 lg:pb-[100px]">
      <div className="flex flex-col gap-10 rounded-[28px] bg-surface p-6 sm:rounded-[36px] sm:p-14">
        <p className="label-caps text-muted">Страница 404</p>
        <div className="flex items-center gap-1 sm:gap-3">
          <span className={four}>
            4
          </span>
          <AvgustHead
            label="Пёс Август вместо нуля"
            className="size-[clamp(110px,22vw,210px)] origin-[50%_90%] animate-wag motion-reduce:animate-none"
          />
          <span className={four}>
            4
          </span>
        </div>
        <div className="flex max-w-[620px] flex-col gap-4">
          <h1 className="font-display text-[clamp(30px,5vw,48px)] leading-none font-black tracking-[-0.03em]">
            Август сожрал эту страницу
          </h1>
          <p className="text-[16px] leading-[1.5] text-cream-2 sm:text-[18px]">
            Мы его уже отругали. Не сильно, он же звезда. Пока он переваривает, вот куда можно пойти:
          </p>
          <div className="flex flex-wrap gap-3">
            <Link href="/" className={btnPrimary}>
              На главную
            </Link>
            <Link href="/catalog" className={btnSecondary}>
              Смотреть букеты
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
