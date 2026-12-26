import Stripe from "stripe";

const stripeSecretKey = process.env.STRIPE_SECRET_KEY ?? "";

export const isStripeConfigured = Boolean(stripeSecretKey);

let cachedStripe: Stripe | null = null;

export function getStripeClient(): Stripe | null {
  if (!isStripeConfigured) return null;

  if (!cachedStripe) {
    cachedStripe = new Stripe(stripeSecretKey);
  }

  return cachedStripe;
}
