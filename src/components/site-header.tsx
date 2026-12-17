"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { ArrowUpRight, CloseIcon, MenuIcon } from "@/components/icons";

const NAV_ITEMS = [
  { href: "/services", label: "Услуги" },
  { href: "/cases", label: "Кейсы" },
  { href: "/articles", label: "Статьи" },
  { href: "/knowledge", label: "База знаний" },
  { href: "/blog", label: "Блог" },
];

function LogoMark() {
  return (
    <svg viewBox="0 0 36 36" className="h-10 w-10 text-accent" fill="none" aria-hidden="true">
      <rect x="1" y="1" width="34" height="34" rx="9" stroke="currentColor" strokeWidth="1.6" />
      <path d="M10 12.5 18 18l8-5.5M10 23.5 18 18l8 5.5" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
      <circle cx="10" cy="12.5" r="2" fill="currentColor" />
      <circle cx="10" cy="23.5" r="2" fill="currentColor" />
      <circle cx="26" cy="12.5" r="2" fill="currentColor" />
      <circle cx="26" cy="23.5" r="2" fill="currentColor" />
      <circle cx="18" cy="18" r="2.6" fill="currentColor" />
    </svg>
  );
}

export function SiteHeader() {
  const pathname = usePathname();
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    setIsOpen(false);
  }, [pathname]);

  const isActive = (href: string) => {
    const base = href.split("#")[0];
    if (base === "/" || base === "") {
      return false;
    }
    return pathname === base || pathname.startsWith(`${base}/`);
  };

  return (
    <header className="sticky top-0 z-50 border-b border-line bg-surface">
      <div className="shell flex h-[72px] lg:h-20 items-center justify-between gap-6">
        <Link href="/" className="group flex items-center gap-3" aria-label="AI Consult — на главную">
          <LogoMark />
          <span className="text-2xl font-extrabold tracking-tight text-ink">AI Consult</span>
        </Link>

        <nav className="hidden items-center gap-1 lg:flex" aria-label="Основная навигация">
          {NAV_ITEMS.map((item) => {
            const active = isActive(item.href);
            return (
              <Link
                key={item.href}
                href={item.href}
                aria-current={active ? "page" : undefined}
                className={`relative rounded-full px-4 py-2 text-[15px] font-semibold transition-colors duration-200 ${
                  active ? "text-accent" : "text-muted hover:text-ink"
                }`}
              >
                {item.label}
                {active && (
                  <span className="absolute inset-x-4 -bottom-0.5 h-px bg-accent" />
                )}
              </Link>
            );
          })}
        </nav>
        <div className="hidden lg:block">
          <Link href="/services#contact" className="btn-primary !px-5 !py-2.5 text-sm">
            Обсудить проект <ArrowUpRight className="h-5 w-5" />
          </Link>
        </div>

        <button
          type="button"
          onClick={() => setIsOpen((value) => !value)}
          className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-line text-ink transition hover:border-accent hover:text-accent lg:hidden"
          aria-expanded={isOpen}
          aria-controls={isOpen ? "mobile-menu" : undefined}
          aria-label={isOpen ? "Закрыть меню" : "Открыть меню"}
        >
          {isOpen ? <CloseIcon className="h-5 w-5" /> : <MenuIcon className="h-5 w-5" />}
        </button>
      </div>

      {isOpen && (
        <div id="mobile-menu" className="max-h-[calc(100dvh-72px)] overflow-y-auto border-t border-line bg-surface lg:hidden">
          <nav className="shell flex flex-col py-4" aria-label="Мобильная навигация">
            {NAV_ITEMS.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setIsOpen(false)}
                className="border-b border-line py-4 text-base text-copy transition hover:text-accent"
              >
                {item.label}
              </Link>
            ))}
            <Link href="/services#contact" onClick={() => setIsOpen(false)} className="btn-primary mt-5 w-full">
              Обсудить проект
            </Link>
          </nav>
        </div>
      )}
    </header>
  );
}
