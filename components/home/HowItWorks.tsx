import { home } from "@/content/home";
import { h2 } from "../ui";

/** «Как это работает»: три шага */
export function HowItWorks() {
  const t = home.how;

  return (
    <section
      id="how"
      className="container-site flex scroll-mt-4 flex-col gap-6 pt-7 pb-7 sm:gap-10 lg:pt-[60px] lg:pb-20"
    >
      <h2 className={h2}>{t.title}</h2>
      <ol className="grid grid-cols-[repeat(auto-fit,minmax(260px,1fr))] gap-3 sm:gap-5">
        {t.steps.map((step, i) => (
          <li
            key={step.title}
            className="flex flex-col gap-3 rounded-[24px] border-2 border-line p-6 sm:gap-4 sm:p-8"
          >
            <span
              aria-hidden="true"
              className="font-display text-[44px] leading-none font-black text-accent sm:text-[56px]"
            >
              {String(i + 1).padStart(2, "0")}
            </span>
            <h3 className="font-display text-[20px] font-bold sm:text-[24px]">{step.title}</h3>
            <p className="text-[16px] leading-[1.55] text-cream-2 sm:text-[17px]">{step.text}</p>
          </li>
        ))}
      </ol>
    </section>
  );
}
