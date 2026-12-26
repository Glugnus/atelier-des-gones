import Link from "next/link";
import { withLocale, type Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/get-dictionary";
import type { ProductCategory } from "../types";

interface CategoryFiltersProps {
  lang: Locale;
  activeCategory?: ProductCategory;
  labels: Dictionary["shop"]["categories"];
}

export function CategoryFilters({
  lang,
  activeCategory,
  labels,
}: CategoryFiltersProps) {
  const filters: { key?: ProductCategory; label: string }[] = [
    { label: labels.all },
    { key: "cuisine", label: labels.cuisine },
    { key: "deco", label: labels.deco },
    { key: "sport-auto", label: labels["sport-auto"] },
  ];

  return (
    <nav aria-label={labels.ariaLabel} className="flex flex-wrap gap-2.5">
      {filters.map(({ key, label }) => {
        const isActive = key === activeCategory;
        const href = key
          ? withLocale(lang, `/boutique?categorie=${key}`)
          : withLocale(lang, "/boutique");

        return (
          <Link
            key={label}
            href={href}
            aria-current={isActive ? "page" : undefined}
            className={`rounded-full px-4 py-2 text-xs font-medium tracking-wide transition-colors ${
              isActive
                ? "bg-ink text-canvas"
                : "border border-border bg-surface text-ink-muted hover:border-ink/30 hover:text-ink"
            }`}
          >
            {label}
          </Link>
        );
      })}
    </nav>
  );
}
