"use client";

import Link from "next/link";
import { ArrowLeft, ArrowRight, ShoppingBag } from "lucide-react";
import { ButtonLink } from "@/components/ui/button";
import { useCart } from "@/features/cart/context/cart-context";
import { withLocale, type Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/get-dictionary";
import { CartItemRow } from "./cart-item-row";
import { CartSummary } from "./cart-summary";

interface CartViewProps {
  lang: Locale;
  copy: Dictionary["cartPage"];
}

export function CartView({ lang, copy }: CartViewProps) {
  const { items, subtotalEur, updateQuantity, removeItem } = useCart();

  if (items.length === 0) {
    return (
      <div className="mt-10 rounded-2xl border border-border bg-surface p-10 text-center sm:p-14">
        <ShoppingBag
          className="mx-auto h-10 w-10 text-ink-muted/60"
          strokeWidth={1.5}
        />
        <h2 className="mt-4 font-serif text-2xl font-medium text-ink">
          {copy.emptyTitle}
        </h2>
        <p className="mx-auto mt-2 max-w-md text-sm leading-relaxed text-ink-muted">
          {copy.emptyDescription}
        </p>
        <ButtonLink
          href={withLocale(lang, "/boutique")}
          variant="primary"
          className="mt-7"
        >
          {copy.browseShop}
          <ArrowRight className="h-4 w-4" strokeWidth={1.75} />
        </ButtonLink>
      </div>
    );
  }

  return (
    <div className="mt-10 grid grid-cols-1 items-start gap-12 lg:grid-cols-12">
      <div className="lg:col-span-7">
        <ul className="divide-y divide-border border-y border-border">
          {items.map(({ product, quantity }) => (
            <CartItemRow
              key={product.id}
              product={product}
              quantity={quantity}
              lang={lang}
              removeLabel={copy.remove}
              onDecrement={() => updateQuantity(product.id, quantity - 1)}
              onIncrement={() => updateQuantity(product.id, quantity + 1)}
              onRemove={() => removeItem(product.id)}
            />
          ))}
        </ul>

        <Link
          href={withLocale(lang, "/boutique")}
          className="mt-6 inline-flex items-center gap-2 text-xs font-medium uppercase tracking-[0.16em] text-ink-muted transition-colors hover:text-ink"
        >
          <ArrowLeft className="h-3.5 w-3.5" strokeWidth={1.75} />
          {copy.continueShopping}
        </Link>
      </div>

      <div className="lg:col-span-5">
        <CartSummary
          items={items}
          subtotalEur={subtotalEur}
          lang={lang}
          copy={copy}
        />
      </div>
    </div>
  );
}
