import { NextResponse } from "next/server";
import { getProductBySlug } from "@/features/shop/api/products";
import { DEFAULT_LOCALE, hasLocale, type Locale } from "@/i18n/config";
import { getStripeClient } from "@/lib/stripe/client";

interface CheckoutItemInput {
  slug: string;
  quantity: number;
}

interface CheckoutRequestBody {
  items?: CheckoutItemInput[];
  lang?: string;
}

export async function POST(request: Request) {
  let body: CheckoutRequestBody;

  try {
    body = (await request.json()) as CheckoutRequestBody;
  } catch {
    return NextResponse.json({ error: "Invalid request body" }, { status: 400 });
  }

  const rawItems = Array.isArray(body.items) ? body.items : [];
  if (rawItems.length === 0) {
    return NextResponse.json({ error: "Cart is empty" }, { status: 400 });
  }

  const lang: Locale =
    body.lang && hasLocale(body.lang) ? body.lang : DEFAULT_LOCALE;

  const stripe = getStripeClient();
  if (!stripe) {
    return NextResponse.json(
      {
        demoMode: true,
        message:
          lang === "fr"
            ? "Mode démo : le paiement sécurisé Stripe sera actif dès que le compte Stripe de l'atelier sera connecté."
            : "Demo mode: Stripe Checkout will be live as soon as the workshop Stripe account is connected.",
      },
      { status: 200 }
    );
  }

  const siteUrl =
    process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/$/, "") ??
    "http://localhost:3000";

  const lineItems: {
    price_data: {
      currency: "eur";
      unit_amount: number;
      product_data: { name: string; description?: string };
    };
    quantity: number;
  }[] = [];

  const stockMetadata: { productId: string; quantity: number }[] = [];

  for (const item of rawItems) {
    const quantity = Math.floor(Number(item.quantity));
    if (!item.slug || quantity <= 0) {
      return NextResponse.json({ error: "Invalid cart item" }, { status: 400 });
    }

    const product = await getProductBySlug(item.slug);
    if (!product) {
      return NextResponse.json(
        { error: `Product not found: ${item.slug}` },
        { status: 404 }
      );
    }

    if (product.stockQuantity < quantity) {
      return NextResponse.json(
        {
          error:
            lang === "fr"
              ? `Stock insuffisant pour "${product.name.fr}" (${product.stockQuantity} disponible).`
              : `Insufficient stock for "${product.name.en}" (${product.stockQuantity} available).`,
        },
        { status: 409 }
      );
    }

    lineItems.push({
      price_data: {
        currency: "eur",
        unit_amount: Math.round(product.priceEur * 100),
        product_data: {
          name: product.name[lang],
          description: product.wood[lang],
        },
      },
      quantity,
    });

    stockMetadata.push({ productId: product.id, quantity });
  }

  try {
    const session = await stripe.checkout.sessions.create({
      mode: "payment",
      locale: lang,
      line_items: lineItems,
      shipping_address_collection: {
        allowed_countries: ["FR", "BE", "CH", "LU", "DE", "ES", "IT", "GB"],
      },
      metadata: {
        items: JSON.stringify(stockMetadata),
      },
      success_url: `${siteUrl}/${lang}/commande/confirmation?session_id={CHECKOUT_SESSION_ID}`,
      cancel_url: `${siteUrl}/${lang}/panier`,
    });

    return NextResponse.json({ url: session.url });
  } catch (error) {
    console.error("[Stripe] Checkout session error:", error);
    return NextResponse.json(
      { error: "Unable to create Stripe checkout session" },
      { status: 500 }
    );
  }
}
