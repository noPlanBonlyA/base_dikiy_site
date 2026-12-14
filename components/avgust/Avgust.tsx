/**
 * Пёс Август — охрана базы.
 * Пока нарисован условно. Когда будет фото настоящего Августа — перерисуем похоже.
 */

/** Голова Августа (на 404 вместо нуля) */
export function AvgustHead({
  className = "",
  withTongue = true,
  withPaws = false,
  label,
}: {
  className?: string;
  withTongue?: boolean;
  withPaws?: boolean;
  /** Если задан — картинка озвучивается, иначе скрыта от скринридеров */
  label?: string;
}) {
  return (
    <svg
      viewBox="0 0 200 200"
      className={className}
      {...(label ? { role: "img", "aria-label": label } : { "aria-hidden": true })}
    >
      <path d="M48 58 C20 60 14 118 34 132 C46 140 56 120 58 96 Z" fill="#7A5A3A" />
      <path d="M152 58 C180 60 186 118 166 132 C154 140 144 120 142 96 Z" fill="#7A5A3A" />
      <ellipse cx="100" cy="100" rx="58" ry="62" fill="#C9935A" />
      <ellipse cx="100" cy="128" rx="34" ry="26" fill="#F3EEE3" />
      <circle cx="78" cy="92" r="8" fill="#0C0B0A" />
      <circle cx="122" cy="92" r="8" fill="#0C0B0A" />
      <circle cx="80" cy="89" r="2.5" fill="#F3EEE3" />
      <circle cx="124" cy="89" r="2.5" fill="#F3EEE3" />
      <ellipse cx="100" cy="116" rx="13" ry="9" fill="#0C0B0A" />
      {withTongue && (
        <>
          <path d="M100 125 V134 M88 136 C94 142 106 142 112 136" stroke="#0C0B0A" strokeWidth="4" fill="none" strokeLinecap="round" />
          <path d="M94 140 C94 158 106 158 106 140 Z" fill="#FF4F8B" />
        </>
      )}
      {withPaws && (
        <>
          <ellipse cx="62" cy="182" rx="18" ry="12" fill="#C9935A" />
          <ellipse cx="138" cy="182" rx="18" ry="12" fill="#C9935A" />
        </>
      )}
    </svg>
  );
}

/** Круглый стикер «АВГУСТ ОДОБРИЛ» для лучших букетов */
export function ApprovedSticker({ className = "" }: { className?: string }) {
  return (
    <div
      className={`flex size-[104px] rotate-12 flex-col items-center justify-center gap-0.5 rounded-full bg-accent text-on-accent shadow-[0_8px_24px_rgba(0,0,0,0.4)] sm:size-32 ${className}`}
    >
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className="size-8 sm:size-10">
        <circle cx="12" cy="15" r="4" />
        <circle cx="6" cy="9" r="2" />
        <circle cx="10" cy="5.5" r="2" />
        <circle cx="14" cy="5.5" r="2" />
        <circle cx="18" cy="9" r="2" />
      </svg>
      <span className="text-center font-display text-[11px] leading-[1.1] font-black sm:text-[13px]">
        АВГУСТ
        <br />
        ОДОБРИЛ
      </span>
    </div>
  );
}
