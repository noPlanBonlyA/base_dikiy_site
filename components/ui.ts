/**
 * Общие классы кнопок и заголовков, чтобы не повторять их по всему сайту.
 */

const pill =
  "inline-flex items-center justify-center gap-2.5 rounded-full font-extrabold no-underline transition-transform hover:-translate-y-0.5";

/** Жёлтая кнопка */
export const btnPrimary = `${pill} min-h-[58px] px-8 text-[17px] sm:min-h-[60px] sm:text-[18px] bg-accent text-on-accent hover:text-on-accent`;

/** Прозрачная кнопка с кремовой обводкой */
export const btnSecondary = `${pill} min-h-[58px] px-8 text-[17px] sm:min-h-[60px] sm:text-[18px] border-2 border-cream text-cream hover:text-accent hover:border-accent`;

/** Кремовая кнопка */
export const btnLight = `${pill} min-h-[48px] px-[22px] text-[15px] sm:min-h-[56px] sm:px-7 sm:text-[17px] bg-cream text-ink hover:text-ink`;

/** Заголовок секции (H2) */
export const h2 =
  "font-display font-black leading-[0.95] tracking-[-0.03em] text-[clamp(36px,8vw,64px)]";
