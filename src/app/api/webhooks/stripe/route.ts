import { revalidatePath } from "next/cache";
import { NextResponse } from "next/server";
import { createClient } from "next-sanity";
import type Stripe from "stripe";
import { sanityEnv } from "@/lib/sanity/env";
import { getStripeClient } from "@/lib/stripe/client";

interface StockMetadataItem {
  productId: string;
  quantity: number;
}

function getSanityWriteClient() {
  const token = process.env.SANITY_API_WRITE_TOKEN;
  if (!token || !sanityEnv.projectId) return null;

  return createClient({
    projectId: sanityEnv.projectId,
    dataset: sanityEnv.dataset,
    apiVersion: sanityEnv.apiVersion,
    useCdn: false,
    token,
  });
}

export async function POST(request: Request) {
  const stripe = getStripeClient();
  const webhookSecret = process.env.STRIPE_WEBHOOK_SECRET;

  if (!stripe || !webhookSecret) {
    return NextResponse.json(
      { error: "Stripe webhook is not configured" },
      { status: 503 }
    );
  }

  const signature = request.headers.get("stripe-signature");
  if (!signature) {
    return NextResponse.json(
      { error: "Missing stripe-signature header" },
      { status: 400 }
    );
  }

  const payload = await request.text();
  let event: Stripe.Event;

  try {
    event = stripe.webhooks.constructEvent(payload, signature, webhookSecret);
  } catch (error) {
    console.error("[Stripe Webhook] Invalid signature:", error);
    return NextResponse.json({ error: "Invalid signature" }, { status: 400 });
  }

  if (event.type === "checkout.session.completed") {
    const session = event.data.object as Stripe.Checkout.Session;
    const rawItems = session.metadata?.items;

    if (rawItems) {
      const writeClient = getSanityWriteClient();
      if (writeClient) {
        try {
          const items = JSON.parse(rawItems) as StockMetadataItem[];

          for (const item of items) {
            if (!item.productId || item.quantity <= 0) continue;

            const current = await writeClient.fetch<{ stockQuantity?: number } | null>(
              `*[_id == $id][0]{ stockQuantity }`,
              { id: item.productId }
            );

            if (typeof current?.stockQuantity === "number") {
              const nextStock = Math.max(0, current.stockQuantity - item.quantity);
              await writeClient
                .patch(item.productId)
                .set({ stockQuantity: nextStock })
                .commit();
            }
          }

          revalidatePath("/fr", "layout");
          revalidatePath("/en", "layout");
        } catch (error) {
          console.error("[Stripe Webhook] Failed to decrement Sanity stock:", error);
        }
      }
    }
  }

  return NextResponse.json({ received: true });
}
