import Stripe from "stripe";

let stripeInstance: Stripe | null = null;

export function getStripe(): Stripe {
  if (!stripeInstance) {
    const key = process.env.STRIPE_SECRET_KEY;
    if (!key) {
      throw new Error("STRIPE_SECRET_KEY is not configured");
    }
    stripeInstance = new Stripe(key, {
      apiVersion: "2024-12-18.acacia" as any,
      typescript: true,
    });
  }
  return stripeInstance;
}

// For convenience, lazy proxy
export const stripe = new Proxy({} as Stripe, {
  get(_, prop) {
    return (getStripe() as any)[prop];
  },
}) as Stripe;

export const PLANS = {
  free: {
    name: "Free",
    price: 0,
    priceId: "",  // free plan has no Stripe price
    credits: 50,
    features: [
      "50 AI credits / month",
      "Basic AI chat",
      "Community support",
    ],
  },
  pro: {
    name: "Pro",
    price: 29,
    priceId: process.env.STRIPE_PRICE_PRO_MONTHLY || "",
    credits: 500,
    features: [
      "500 AI credits / month",
      "Advanced AI models",
      "Priority support",
      "API access",
      "Usage analytics",
    ],
  },
} as const;

export type PlanKey = keyof typeof PLANS;

export async function createCheckoutSession({
  userId,
  email,
  priceId,
  successUrl,
  cancelUrl,
}: {
  userId: string;
  email: string;
  priceId: string;
  successUrl: string;
  cancelUrl: string;
}) {
  const s = getStripe();
  const customer = await s.customers.create({
    email,
    metadata: { userId },
  });

  const session = await s.checkout.sessions.create({
    customer: customer.id,
    line_items: [{ price: priceId, quantity: 1 }],
    mode: "subscription",
    success_url: successUrl,
    cancel_url: cancelUrl,
    metadata: { userId },
    allow_promotion_codes: true,
    billing_address_collection: "required",
  });

  return { url: session.url! };
}

export async function createCustomerPortalSession({
  customerId,
  returnUrl,
}: {
  customerId: string;
  returnUrl: string;
}) {
  const s = getStripe();
  const session = await s.billingPortal.sessions.create({
    customer: customerId,
    return_url: returnUrl,
  });
  return session.url;
}
