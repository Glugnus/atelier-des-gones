import type { Locale } from "@/i18n/config";

export const PRODUCT_CATEGORIES = ["cuisine", "deco", "sport-auto"] as const;

export type ProductCategory = (typeof PRODUCT_CATEGORIES)[number];

export function isProductCategory(value: string): value is ProductCategory {
  return (PRODUCT_CATEGORIES as readonly string[]).includes(value);
}

export interface LocalizedText {
  fr: string;
  en: string;
}

export interface Product {
  id: string;
  slug: string;
  category: ProductCategory;
  name: LocalizedText;
  wood: LocalizedText;
  description: LocalizedText;
  dimensions: string;
  priceEur: number;
  stockQuantity: number;
  inStock: boolean;
  image: string;
}

export function formatPrice(amount: number, lang: Locale): string {
  return new Intl.NumberFormat(lang === "fr" ? "fr-FR" : "en-US", {
    style: "currency",
    currency: "EUR",
    maximumFractionDigits: 0,
  }).format(amount);
}
