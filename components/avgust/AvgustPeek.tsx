"use client";

import { useEffect, useState } from "react";
import { AvgustHead } from "./Avgust";

/** Через сколько экранов скролла Август выглядывает снова */
const SCREENS_BETWEEN = 2.5;
/** Сколько он торчит из-за края, мс */
const SHOW_MS = 2600;

/**
 * Август выглядывает из нижнего правого угла раз в пару экранов скролла
 * и прячется обратно. Для тех, кто просил меньше движения, не появляется.
 */
export function AvgustPeek() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let nextAt = window.innerHeight * SCREENS_BETWEEN;
    let hideTimer: ReturnType<typeof setTimeout> | undefined;

    const onScroll = () => {
      if (window.scrollY < nextAt) return;
      nextAt = window.scrollY + window.innerHeight * SCREENS_BETWEEN;
      setVisible(true);
      clearTimeout(hideTimer);
      hideTimer = setTimeout(() => setVisible(false), SHOW_MS);
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      clearTimeout(hideTimer);
    };
  }, []);

  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none fixed right-4 bottom-0 z-40 w-[110px] transition-transform duration-500 ease-out sm:right-8 sm:w-[150px] ${
        visible ? "translate-y-[22%]" : "translate-y-full"
      }`}
    >
      <AvgustHead withTongue={false} withPaws className="block w-full" />
    </div>
  );
}
