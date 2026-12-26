"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { LOCALES, type Locale } from "@/i18n/config";

interface LanguageSwitcherProps {
  currentLang: Locale;
}

export function LanguageSwitcher({ currentLang }: LanguageSwitcherProps) {
  const pathname = usePathname();

  function getHref(targetLang: Locale) {
    if (!pathname) return `/${targetLang}`;
    const segments = pathname.split("/");
    segments[1] = targetLang;
    return segments.join("/") || `/${targetLang}`;
  }

  return (
    <div
      aria-label="Language switcher"
      className="inline-flex items-center rounded-full border border-border bg-surface p-0.5 text-[11px] font-medium"
    >
      {LOCALES.map((locale) => {
        const isActive = locale === currentLang;
        return (
          <Link
            key={locale}
            href={getHref(locale)}
            aria-current={isActive ? "page" : undefined}
            className={`rounded-full px-2.5 py-1 uppercase transition-colors ${
              isActive
                ? "bg-ink text-canvas"
                : "text-ink-muted hover:text-ink"
            }`}
          >
            {locale}
          </Link>
        );
      })}
    </div>
  );
}
