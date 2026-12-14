import Image from "next/image";
import { home } from "@/content/home";
import { OrderForm } from "./OrderForm";

/** Жёлтый блок «Хочешь цветы?» с формой заказа */
export function Order() {
  const t = home.order;

  return (
    <section id="order" aria-labelledby="order-title" className="container-site scroll-mt-4 pt-7 pb-10 lg:pt-10 lg:pb-[100px]">
      <div className="grid gap-5 rounded-[28px] bg-accent px-[22px] py-7 text-on-accent sm:gap-12 sm:rounded-[36px] sm:p-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.2fr)] lg:p-14">
        <div className="flex min-w-0 flex-col gap-3.5 sm:gap-5">
          <h2
            id="order-title"
            className="font-display text-[clamp(34px,8vw,64px)] font-black leading-[0.95] tracking-[-0.03em]"
          >
            {t.title}
          </h2>
          <p className="text-[16px] leading-[1.5] font-medium sm:text-[20px]">{t.text}</p>
          <div className="relative mt-auto hidden h-[300px] sm:block">
            <Image
              src="/photos/close.jpg"
              alt={t.imageAlt}
              fill
              sizes="(min-width: 1024px) 40vw, 90vw"
              className="rounded-[22px] object-cover"
            />
          </div>
        </div>
        <OrderForm />
      </div>
    </section>
  );
}
