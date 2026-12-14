import { home } from "@/content/home";

function Star() {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={3}
      strokeLinecap="round"
      aria-hidden="true"
      className="size-[0.8em] shrink-0"
    >
      <path d="M12 2v20M2 12h20M4.9 4.9l14.2 14.2M19.1 4.9 4.9 19.1" />
    </svg>
  );
}

/** Одна «порция» строки: слова повторены, чтобы заполнить даже широкий экран */
function Run() {
  const words = [...home.marquee, ...home.marquee, ...home.marquee];
  return (
    <div className="flex shrink-0 items-center gap-[22px] pr-[22px] sm:gap-10 sm:pr-10">
      {words.map((w, i) => (
        <span key={i} className="flex items-center gap-[22px] sm:gap-10">
          {w}
          <Star />
        </span>
      ))}
    </div>
  );
}

/** Бегущая строка ДИКО ✺ ЯРКО ✺ ПО-БРАТСКИ ✺ ЗАБИРАЙ */
export function Marquee() {
  return (
    <div
      aria-hidden="true"
      className="relative -mx-10 my-2 -rotate-2 overflow-hidden bg-accent py-3 text-on-accent sm:my-0 sm:-rotate-[1.2deg] sm:py-[18px]"
    >
      <div className="flex w-max animate-marquee font-display text-[22px] font-black tracking-[-0.01em] whitespace-nowrap motion-reduce:animate-none sm:text-[34px]">
        <Run />
        <Run />
      </div>
    </div>
  );
}
