import { withLocale, type Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/get-dictionary";

export interface NavLinkItem {
  href: string;
  label: string;
}

export function getMainNavLinks(
  lang: Locale,
  nav: Dictionary["nav"]
): NavLinkItem[] {
  return [
    { href: withLocale(lang, "/boutique"), label: nav.shop },
    { href: withLocale(lang, "/sur-mesure"), label: nav.bespoke },
    { href: withLocale(lang, "/boutique?categorie=sport-auto"), label: nav.motorsport },
    { href: withLocale(lang, "/atelier"), label: nav.atelier },
  ];
}

export function getFooterShopLinks(
  lang: Locale,
  links: Dictionary["footer"]["shopLinks"]
): NavLinkItem[] {
  return [
    { href: withLocale(lang, "/boutique"), label: links.all },
    { href: withLocale(lang, "/boutique?categorie=cuisine"), label: links.kitchen },
    { href: withLocale(lang, "/boutique?categorie=deco"), label: links.decor },
    { href: withLocale(lang, "/boutique?categorie=sport-auto"), label: links.motorsport },
  ];
}

export function getFooterAtelierLinks(
  lang: Locale,
  links: Dictionary["footer"]["atelierLinks"]
): NavLinkItem[] {
  return [
    { href: withLocale(lang, "/sur-mesure"), label: links.bespoke },
    { href: withLocale(lang, "/sur-mesure#devis"), label: links.quote },
    { href: withLocale(lang, "/atelier"), label: links.story },
    { href: withLocale(lang, "/livraison-retours"), label: links.shipping },
  ];
}

export function getFooterLegalLinks(
  lang: Locale,
  links: Dictionary["footer"]["legalLinks"]
): NavLinkItem[] {
  return [
    { href: withLocale(lang, "/mentions-legales"), label: links.legal },
    { href: withLocale(lang, "/cgv"), label: links.terms },
    { href: withLocale(lang, "/confidentialite"), label: links.privacy },
  ];
}

export const SOCIAL_LINKS: NavLinkItem[] = [
  { href: "https://instagram.com", label: "Instagram" },
  { href: "https://facebook.com", label: "Facebook" },
  { href: "https://pinterest.com", label: "Pinterest" },
];
