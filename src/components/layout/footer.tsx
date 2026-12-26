import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { BrandLogo } from "@/components/ui/brand-logo";
import { Button } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/get-dictionary";
import { FooterLinkColumn } from "./footer-link-column";
import {
  getFooterAtelierLinks,
  getFooterLegalLinks,
  getFooterShopLinks,
  SOCIAL_LINKS,
} from "./navigation-links";

interface FooterProps {
  lang: Locale;
  brand: Dictionary["brand"];
  footer: Dictionary["footer"];
}

export function Footer({ lang, brand, footer }: FooterProps) {
  const shopLinks = getFooterShopLinks(lang, footer.shopLinks);
  const atelierLinks = getFooterAtelierLinks(lang, footer.atelierLinks);
  const legalLinks = getFooterLegalLinks(lang, footer.legalLinks);

  return (
    <footer className="border-t border-canvas/10 bg-ink text-canvas">
      <Container className="py-16">
        <div className="grid grid-cols-1 gap-12 md:grid-cols-2 lg:grid-cols-12">
          {/* Identité & réseaux */}
          <div className="lg:col-span-4">
            <BrandLogo
              lang={lang}
              variant="dark"
              subtitle={brand.footerSubtitle}
              logoAlt={brand.logoAlt}
            />
            <p className="mt-5 max-w-sm text-sm leading-relaxed text-canvas/70">
              {footer.description}
            </p>
            <div className="mt-6 flex flex-wrap items-center gap-x-4 gap-y-2 text-xs font-medium tracking-wide text-canvas/70">
              {SOCIAL_LINKS.map((social, index) => (
                <span key={social.label} className="inline-flex items-center gap-4">
                  {index > 0 && (
                    <span aria-hidden="true" className="text-canvas/25">
                      ·
                    </span>
                  )}
                  <a
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="transition-colors hover:text-gold"
                  >
                    {social.label}
                  </a>
                </span>
              ))}
            </div>
          </div>

          <FooterLinkColumn heading={footer.shopHeading} links={shopLinks} />
          <FooterLinkColumn heading={footer.atelierHeading} links={atelierLinks} />

          {/* Newsletter */}
          <div className="lg:col-span-4">
            <h2 className="text-xs font-semibold uppercase tracking-[0.18em] text-gold">
              {footer.newsletterHeading}
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-canvas/70">
              {footer.newsletterDescription}
            </p>
            <form action="#" className="mt-5 flex flex-col gap-2.5 sm:flex-row">
              <label htmlFor="footer-newsletter" className="sr-only">
                {footer.newsletterLabel}
              </label>
              <input
                id="footer-newsletter"
                type="email"
                name="email"
                placeholder={footer.newsletterPlaceholder}
                required
                className="w-full rounded-full border border-canvas/15 bg-canvas/5 px-4 py-2.5 text-sm text-canvas placeholder:text-canvas/40 focus:border-gold focus:outline-none"
              />
              <Button
                type="submit"
                variant="gold"
                size="sm"
                className="shrink-0 px-5 py-2.5 text-sm"
              >
                {footer.newsletterCta}
                <ArrowRight className="h-4 w-4" strokeWidth={1.75} />
              </Button>
            </form>
          </div>
        </div>

        <div className="mt-14 flex flex-col items-center justify-between gap-4 border-t border-canvas/10 pt-8 text-xs text-canvas/50 sm:flex-row">
          <p>
            © {new Date().getFullYear()} {footer.rights}
          </p>
          <div className="flex flex-wrap items-center gap-6">
            {legalLinks.map((link) => (
              <Link key={link.href} href={link.href} className="transition-colors hover:text-canvas">
                {link.label}
              </Link>
            ))}
          </div>
        </div>
      </Container>
    </footer>
  );
}
