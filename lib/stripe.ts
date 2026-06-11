import Stripe from "stripe";

/**
 * Client do Stripe (server-side). Use apenas em Server Actions,
 * Route Handlers ou webhooks — nunca no browser.
 */
let stripeClient: Stripe | null = null;

export function getStripe(): Stripe {
  if (!stripeClient) {
    const key = process.env.STRIPE_SECRET_KEY;
    if (!key) {
      throw new Error("STRIPE_SECRET_KEY não configurada no .env.local");
    }
    stripeClient = new Stripe(key);
  }
  return stripeClient;
}

/** Planos do SetupForge */
export const PLANS = {
  free: {
    name: "Grid Livre",
    price: 0,
    aiAnalysesPerMonth: 3,
  },
  pro: {
    name: "Pole Position",
    price: 24,
    priceId: process.env.STRIPE_PRICE_ID_PRO ?? "",
    aiAnalysesPerMonth: Infinity,
  },
} as const;
