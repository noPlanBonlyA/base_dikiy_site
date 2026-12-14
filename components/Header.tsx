"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { nav, site } from "@/content/site";
import { Logo } from "./Logo";
import { ArrowRight, Burger, Close } from "./icons";

export function Header() {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();
  // Текущий раздел подчёркиваем (только для настоящих страниц, не для якорей)
  const isCurrent = (href: string) => href === pathname;
  const burgerRef = useRef<HTMLButtonElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);

  // Пока меню открыто: блокируем прокрутку страницы, Esc закрывает
  useEffect(() => {
    if (!open) return;
    const burger = burgerRef.current;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeRef.current?.focus();

    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKey);
      burger?.focus();
    };
  }, [open]);

  const close = () => setOpen(false);

  return (
    <header className="container-site flex items-center justify-between gap-5 py-[18px] lg:py-6">
      <Link
        href="/"
        className="text-[18px] text-cream no-underline lg:text-[22px]"
        aria-label={`${site.name}, на главную`}
      >
        <Logo />
      </Link>

      {/* Десктоп */}
      <nav aria-label="Главное меню" className="hidden lg:block">
        <ul className="flex flex-wrap gap-7 text-[15px] font-semibold">
          {nav.map((item) => (
            <li key={item.href}>
              <Link
                href={item.href}
                aria-current={isCurrent(item.href) ? "page" : undefined}
                className="link-hover no-underline decoration-2 underline-offset-[6px] aria-[current=page]:underline"
              >
                {item.label}
              </Link>
            </li>
          ))}
        </ul>
      </nav>

      <Link
        href="/#order"
        className="hidden min-h-11 items-center gap-2.5 rounded-full bg-accent px-[22px] text-[15px] font-extrabold text-on-accent no-underline transition-transform hover:-translate-y-0.5 lg:inline-flex"
      >
        Хочу букет
        <ArrowRight size={18} />
      </Link>

      {/* Мобильный бургер */}
      <button
        ref={burgerRef}
        type="button"
        aria-label="Открыть меню"
        aria-expanded={open}
        aria-controls="mobile-menu"
        onClick={() => setOpen(true)}
        className="flex size-11 items-center justify-center rounded-full border-2 border-line-strong text-cream lg:hidden"
      >
        <Burger />
      </button>

      {open && (
        <div
          id="mobile-menu"
          role="dialog"
          aria-modal="true"
          aria-label="Меню"
          className="fixed inset-0 z-50 flex flex-col overflow-y-auto bg-ink lg:hidden"
        >
          <div className="container-site flex items-center justify-between py-[18px]">
            <Link href="/" onClick={close} className="text-[18px] no-underline">
              <Logo />
            </Link>
            <button
              ref={closeRef}
              type="button"
              aria-label="Закрыть меню"
              onClick={close}
              className="flex size-11 items-center justify-center rounded-full border-2 border-line-strong text-cream"
            >
              <Close />
            </button>
          </div>

          <nav aria-label="Главное меню" className="container-site flex-1 pt-6">
            <ul className="flex flex-col gap-1">
              {nav.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    onClick={close}
                    aria-current={isCurrent(item.href) ? "page" : undefined}
                    className="link-hover block py-2 font-display text-[clamp(24px,7.4vw,36px)] font-black uppercase leading-[1.05] tracking-[-0.03em] no-underline aria-[current=page]:text-accent"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div className="container-site flex flex-col gap-4 pt-8 pb-8">
            <Link
              href="/#order"
              onClick={close}
              className="inline-flex min-h-[58px] items-center justify-center gap-2.5 rounded-full bg-accent px-7 text-[16px] font-extrabold text-on-accent no-underline"
            >
              Хочу букет
              <ArrowRight size={18} />
            </Link>
            <a
              href={site.telegram.url}
              className="link-hover text-[16px] font-bold"
            >
              Telegram @{site.telegram.handle}
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
