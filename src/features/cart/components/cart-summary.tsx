"use client";

import { useState } from "react";
import { ArrowRight, Info, ShieldCheck } from "lucide-react";
import { Button } from "@/components/ui/button";
import type { CartItem } from "@/features/cart/context/cart-context";
import { formatPrice } from "@/features/shop/types";
import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/get-dictionary";

interface CartSummaryProps {
  items: CartItem[];
  subtotalEur: number;
  lang: Locale;
  copy: Dictionary["cartPage"];
}

interface CheckoutResponse {
  url?: string;
  demoMode?: boolean;
  message?: string;
  error?: string;
}

export function CartSummary({
  items,
  subtotalEur,
  lang,
  copy,
}: CartSummaryProps) {
  const [loading, setLoading] = useState(false);
  const [notice, setNotice] = useState<{
    type: "demo" | "error";
    text: string;
  } | null>(null);

  async function handleCheckout() {
    setLoading(true);
    setNotice(null);

    try {
      const response = await fetch("/api/checkout", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          lang,
          items: items.map(({ product, quantity }) => ({
            slug: product.slug,
            quantity,
          })),
        }),
      });

      const data = (await response.json()) as CheckoutResponse;

      if (data.url) {
        window.location.href = data.url;
        return;
      }

      if (data.demoMode && data.message) {
        setNotice({ type: "demo", text: data.message });
        return;
      }

      setNotice({
        type: "error",
        text: data.error ?? copy.checkoutError,
      });
    } catch {
      setNotice({ type: "error", text: copy.checkoutError });
    } finally {
      setLoading(false);
    }
  }

  return (
    <aside className="rounded-2xl border border-border bg-surface p-6 sm:p-8">
      <h2 className="font-serif text-2xl font-medium text-ink">
        {copy.summaryTitle}
      </h2>

      <dl className="mt-6 space-y-3.5 border-b border-border pb-6 text-sm">
        <div className="flex justify-between">
          <dt className="text-ink-muted">{copy.subtotalLabel}</dt>
          <dd className="font-medium text-ink">
            {formatPrice(subtotalEur, lang)}
          </dd>
        </div>
        <div className="flex justify-between">
          <dt className="text-ink-muted">{copy.shippingLabel}</dt>
          <dd className="text-ink-muted">{copy.shippingValue}</dd>
        </div>
      </dl>

      <div className="mt-6 flex items-baseline justify-between">
        <span className="text-sm font-semibold text-ink">{copy.totalLabel}</span>
        <span className="text-xl font-semibold text-ink">
          {formatPrice(subtotalEur, lang)}
        </span>
      </div>

      <Button
        type="button"
        variant="primary"
        disabled={loading}
        onClick={handleCheckout}
        className="mt-6 w-full py-4 disabled:opacity-60"
      >
        {loading ? copy.checkoutLoading : copy.checkoutCta}
        <ArrowRight className="h-4 w-4" strokeWidth={1.75} />
      </Button>

      {notice && (
        <div
          role="status"
          className={`mt-4 flex items-start gap-2.5 rounded-xl border p-3.5 text-xs leading-relaxed ${
            notice.type === "demo"
              ? "border-gold/40 bg-canvas text-ink"
              : "border-red-300 bg-red-50 text-red-900"
          }`}
        >
          <Info className="mt-0.5 h-4 w-4 shrink-0 text-gold" strokeWidth={1.75} />
          <p>{notice.text}</p>
        </div>
      )}

      <p className="mt-4 flex items-center justify-center gap-2 text-xs text-ink-muted">
        <ShieldCheck className="h-4 w-4 shrink-0 text-accent" strokeWidth={1.75} />
        {copy.secureNote}
      </p>
    </aside>
  );
}
