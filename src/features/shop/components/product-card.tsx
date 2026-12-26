import Image from "next/image";
import Link from "next/link";
import { Badge } from "@/components/ui/badge";
import { withLocale, type Locale } from "@/i18n/config";
import { formatPrice, type Product } from "../types";

interface ProductCardProps {
  product: Product;
  lang: Locale;
  inStockLabel: string;
  outOfStockLabel: string;
}

export function ProductCard({
  product,
  lang,
  inStockLabel,
  outOfStockLabel,
}: ProductCardProps) {
  return (
    <Link
      href={withLocale(lang, `/boutique/${product.slug}`)}
      className="group flex flex-col"
    >
      <div className="relative aspect-[4/5] w-full overflow-hidden rounded-2xl border border-border bg-surface-muted">
        <Image
          src={product.image}
          alt={product.name[lang]}
          fill
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
          className="object-cover transition-transform duration-500 group-hover:scale-105"
        />

        <div className="absolute left-3.5 top-3.5">
          <Badge variant={product.inStock ? "pill" : "pill-dark"}>
            {product.inStock ? inStockLabel : outOfStockLabel}
          </Badge>
        </div>
      </div>

      <div className="mt-4 flex items-start justify-between gap-3">
        <div>
          <h3 className="font-serif text-xl font-medium leading-snug text-ink transition-colors group-hover:text-accent">
            {product.name[lang]}
          </h3>
          <p className="mt-1 text-xs text-ink-muted">{product.wood[lang]}</p>
        </div>
        <span className="shrink-0 text-sm font-semibold text-ink">
          {formatPrice(product.priceEur, lang)}
        </span>
      </div>
    </Link>
  );
}
