import Image from "next/image";
import Link from "next/link";
import { Minus, Plus, Trash2 } from "lucide-react";
import { formatPrice, type Product } from "@/features/shop/types";
import { withLocale, type Locale } from "@/i18n/config";

interface CartItemRowProps {
  product: Product;
  quantity: number;
  lang: Locale;
  removeLabel: string;
  onDecrement: () => void;
  onIncrement: () => void;
  onRemove: () => void;
}

export function CartItemRow({
  product,
  quantity,
  lang,
  removeLabel,
  onDecrement,
  onIncrement,
  onRemove,
}: CartItemRowProps) {
  const atMaxStock = quantity >= product.stockQuantity;

  return (
    <li className="flex gap-5 py-6">
      <Link
        href={withLocale(lang, `/boutique/${product.slug}`)}
        className="relative h-28 w-24 shrink-0 overflow-hidden rounded-xl border border-border bg-surface-muted"
      >
        <Image
          src={product.image}
          alt={product.name[lang]}
          fill
          sizes="96px"
          className="object-cover"
        />
      </Link>

      <div className="flex flex-1 flex-col justify-between">
        <div className="flex items-start justify-between gap-4">
          <div>
            <Link
              href={withLocale(lang, `/boutique/${product.slug}`)}
              className="font-serif text-xl font-medium text-ink transition-colors hover:text-accent"
            >
              {product.name[lang]}
            </Link>
            <p className="mt-1 text-xs text-ink-muted">{product.wood[lang]}</p>
          </div>
          <span className="shrink-0 text-sm font-semibold text-ink">
            {formatPrice(product.priceEur * quantity, lang)}
          </span>
        </div>

        <div className="mt-4 flex items-center justify-between">
          <div className="inline-flex items-center rounded-full border border-border bg-surface">
            <button
              type="button"
              aria-label="-"
              onClick={onDecrement}
              className="inline-flex h-8 w-8 cursor-pointer items-center justify-center text-ink-muted transition-colors hover:text-ink"
            >
              <Minus className="h-3.5 w-3.5" strokeWidth={1.75} />
            </button>
            <span className="min-w-6 text-center text-xs font-medium text-ink">
              {quantity}
            </span>
            <button
              type="button"
              aria-label="+"
              disabled={atMaxStock}
              onClick={onIncrement}
              className="inline-flex h-8 w-8 cursor-pointer items-center justify-center text-ink-muted transition-colors hover:text-ink disabled:cursor-not-allowed disabled:opacity-35"
            >
              <Plus className="h-3.5 w-3.5" strokeWidth={1.75} />
            </button>
          </div>

          <button
            type="button"
            onClick={onRemove}
            className="inline-flex cursor-pointer items-center gap-1.5 text-xs text-ink-muted transition-colors hover:text-ink"
          >
            <Trash2 className="h-3.5 w-3.5" strokeWidth={1.75} />
            {removeLabel}
          </button>
        </div>
      </div>
    </li>
  );
}
