"use client";

import { useState } from "react";
import Link from "next/link";
import { Menu, ShoppingBag, X } from "lucide-react";
import { BrandLogo } from "@/components/ui/brand-logo";
import { ButtonLink } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { LanguageSwitcher } from "@/components/ui/language-switcher";
import { useCart } from "@/features/cart/context/cart-context";
import { withLocale, type Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/get-dictionary";
import { getMainNavLinks } from "./navigation-links";

interface HeaderProps {
  lang: Locale;
  brand: Dictionary["brand"];
  nav: Dictionary["nav"];
}

export function Header({ lang, brand, nav }: HeaderProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const { totalItems: cartCount } = useCart();
  const navLinks = getMainNavLinks(lang, nav);

  return (
    <header className="sticky top-0 z-50 border-b border-border bg-canvas/90 backdrop-blur-md">
      <Container className="flex h-20 items-center justify-between">
        <BrandLogo
          lang={lang}
          subtitle={brand.subtitle}
          logoAlt={brand.logoAlt}
          priority
          onClick={() => setMobileOpen(false)}
        />

        <nav aria-label="Navigation principale" className="hidden items-center gap-8 md:flex">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="text-sm font-medium text-ink-muted transition-colors hover:text-ink"
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-2.5 sm:gap-3">
          <div className="hidden sm:block">
            <LanguageSwitcher currentLang={lang} />
          </div>

          <ButtonLink
            href={withLocale(lang, "/sur-mesure#devis")}
            variant="outline"
            size="sm"
            className="hidden lg:inline-flex"
          >
            {nav.quoteCta}
          </ButtonLink>

          <Link
            href={withLocale(lang, "/panier")}
            aria-label={`${nav.cartLabel} (${cartCount})`}
            className="relative inline-flex h-10 w-10 items-center justify-center rounded-full border border-border bg-surface text-ink transition-colors hover:border-ink/30"
          >
            <ShoppingBag className="h-4 w-4" strokeWidth={1.75} />
            <span className="absolute -right-1 -top-1 flex h-5 min-w-5 items-center justify-center rounded-full bg-accent px-1 text-[11px] font-semibold text-canvas">
              {cartCount}
            </span>
          </Link>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? nav.closeMenu : nav.openMenu}
            aria-expanded={mobileOpen}
            className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-border bg-surface text-ink md:hidden"
          >
            {mobileOpen ? (
              <X className="h-5 w-5" strokeWidth={1.75} />
            ) : (
              <Menu className="h-5 w-5" strokeWidth={1.75} />
            )}
          </button>
        </div>
      </Container>

      {mobileOpen && (
        <nav
          aria-label="Navigation mobile"
          className="border-t border-border bg-canvas px-4 pb-6 pt-4 md:hidden"
        >
          <ul className="flex flex-col gap-2">
            {navLinks.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  onClick={() => setMobileOpen(false)}
                  className="block rounded-lg px-3 py-2.5 text-base font-medium text-ink transition-colors hover:bg-surface-muted"
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
          <div className="mt-4 flex items-center justify-between border-t border-border pt-4">
            <LanguageSwitcher currentLang={lang} />
            <ButtonLink
              href={withLocale(lang, "/sur-mesure#devis")}
              size="sm"
              onClick={() => setMobileOpen(false)}
            >
              {nav.quoteCtaMobile}
            </ButtonLink>
          </div>
        </nav>
      )}
    </header>
  );
}
