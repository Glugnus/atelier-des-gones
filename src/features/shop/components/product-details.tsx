import { Check, Package, ShieldCheck } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { AddToCartButton } from "@/features/cart/components/add-to-cart-button";
import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/get-dictionary";
import { formatPrice, type Product } from "../types";

interface ProductDetailsProps {
  product: Product;
  lang: Locale;
  copy: Dictionary["productDetail"];
  inStockLabel: string;
  outOfStockLabel: string;
}

export function ProductDetails({
  product,
  lang,
  copy,
  inStockLabel,
  outOfStockLabel,
}: ProductDetailsProps) {
  return (
    <div className="flex flex-col">
      <div>
        <Badge variant={product.inStock ? "pill" : "pill-dark"}>
          {product.inStock ? inStockLabel : outOfStockLabel}
        </Badge>
      </div>

      <h1 className="mt-4 font-serif text-3xl font-medium leading-tight tracking-tight text-ink sm:text-4xl lg:text-5xl">
        {product.name[lang]}
      </h1>

      <p className="mt-4 text-2xl font-semibold text-ink">
        {formatPrice(product.priceEur, lang)}
      </p>

      <p className="mt-6 text-base leading-relaxed text-ink-muted">
        {product.description[lang]}
      </p>

      {/* Caractéristiques */}
      <dl className="mt-8 divide-y divide-border border-y border-border text-sm">
        <div className="flex justify-between py-3.5">
          <dt className="text-ink-muted">{copy.woodLabel}</dt>
          <dd className="font-medium text-ink">{product.wood[lang]}</dd>
        </div>
        <div className="flex justify-between py-3.5">
          <dt className="text-ink-muted">{copy.dimensionsLabel}</dt>
          <dd className="font-medium text-ink">{product.dimensions}</dd>
        </div>
        <div className="flex justify-between py-3.5">
          <dt className="text-ink-muted">{copy.originLabel}</dt>
          <dd className="font-medium text-ink">{copy.originValue}</dd>
        </div>
      </dl>

      {/* Action panier */}
      <div className="mt-8">
        <AddToCartButton
          product={product}
          addToCartLabel={copy.addToCart}
          addedLabel={copy.addedToCart}
          outOfStockLabel={outOfStockLabel}
          maxStockLabel={copy.maxStockReached}
        />
      </div>

      {/* Réassurance courte */}
      <ul className="mt-6 space-y-2.5 text-xs text-ink-muted">
        <li className="flex items-center gap-2.5">
          <Package className="h-4 w-4 shrink-0 text-accent" strokeWidth={1.75} />
          {copy.shippingNote}
        </li>
        <li className="flex items-center gap-2.5">
          <Check className="h-4 w-4 shrink-0 text-accent" strokeWidth={1.75} />
          {copy.uniqueGrainNote}
        </li>
        <li className="flex items-center gap-2.5">
          <ShieldCheck className="h-4 w-4 shrink-0 text-accent" strokeWidth={1.75} />
          {copy.securePaymentNote}
        </li>
      </ul>
    </div>
  );
}
