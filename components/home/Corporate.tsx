import { home } from "@/content/home";
import { isFilled, site } from "@/content/site";

const btn =
  "inline-flex min-h-[58px] items-center justify-center rounded-full text-[17px] font-extrabold no-underline transition-transform hover:-translate-y-0.5 sm:min-h-[60px]";

/** «Корпоративным» */
export function Corporate() {
  const t = home.corp;

  return (
    <section
      id="corp"
      className="container-site flex scroll-mt-4 flex-col gap-8 pt-5 pb-16 lg:flex-row lg:items-center lg:gap-10 lg:pb-[100px]"
    >
      <div className="flex min-w-0 flex-[2] flex-col gap-4 sm:gap-5">
        <p className="label-caps text-[12px] text-accent sm:text-[14px]">{t.eyebrow}</p>
        <h2 className="font-display text-[clamp(32px,6.5vw,56px)] font-black leading-[0.98] tracking-[-0.03em]">
          {t.title}
        </h2>
        <p className="max-w-[640px] text-[16px] leading-[1.6] text-cream-2 sm:text-[19px]">{t.text}</p>
      </div>
      <div className="flex min-w-0 flex-1 flex-col gap-3">
        <a href={site.telegram.url} className={`${btn} bg-cream text-ink hover:text-ink`}>
          {t.telegram}
        </a>
        {/* Кнопка почты появится, когда в content/site.ts будет настоящий email */}
        {isFilled(site.email) && (
          <a
            href={`mailto:${site.email}`}
            className={`${btn} border-2 border-cream hover:border-accent hover:text-accent`}
          >
            {t.email}
          </a>
        )}
      </div>
    </section>
  );
}
