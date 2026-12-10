import Stripe from "stripe";
import { SITE_URL } from "@/lib/constants";
import {
  CARD_PRICE_LABEL,
  CARD_PRICE_PENCE,
  letterPrice,
  mixtapePrice,
  type CheckoutKind,
} from "@/lib/usage-labels";
import { readRequestOrigin } from "@/lib/request-origin";

let stripeSingleton: Stripe | null = null;

export function getStripe() {
  const key = process.env.STRIPE_SECRET_KEY;
  if (!key) return null;
  if (!stripeSingleton) {
    stripeSingleton = new Stripe(key, {
      // Prefer failing fast over multi-second retry stalls on checkout.
      maxNetworkRetries: 1,
      timeout: 12_000,
      typescript: true,
    });
  }
  return stripeSingleton;
}

export function isStripeConfigured() {
  return Boolean(process.env.STRIPE_SECRET_KEY);
}

function priceIdFor(kind: CheckoutKind): string | undefined {
  /* Letters and mixtapes are priced in code at £0.50. Cards may use a Stripe price id. */
  if (kind === "card") return process.env.STRIPE_PRICE_CARD?.trim() || undefined;
  return undefined;
}

export async function createSendCheckoutSession(opts: {
  clientId?: string;
  returnPath?: string;
  kind?: CheckoutKind;
  trackCount?: number;
  senderEmail?: string;
}) {
  const stripe = getStripe();
  if (!stripe) {
    throw new Error("Stripe is not configured yet.");
  }

  const kind: CheckoutKind =
    opts.kind === "mixtape"
      ? "mixtape"
      : opts.kind === "card"
        ? "card"
        : "letter";
  const returnPath = opts.returnPath ?? "/preview";
  const base = SITE_URL;
  const safePath = returnPath.startsWith("/") ? returnPath : `/${returnPath}`;

  const trackCount = Math.max(1, Math.floor(opts.trackCount ?? 1));
  const origin = await readRequestOrigin();
  const mix = mixtapePrice(trackCount, origin.region);
  const letter = letterPrice(origin.region);
  const senderEmail = (opts.senderEmail || "").trim().toLowerCase();

  const product =
    kind === "mixtape"
      ? mix
      : kind === "card"
        ? {
            currency: "gbp" as const,
            amount: CARD_PRICE_PENCE,
            label: CARD_PRICE_LABEL,
            name: "Little Letter e-card",
            description: "Send one digital greeting card by email",
          }
        : letter;

  const priceId = priceIdFor(kind);
  const lineItem: Stripe.Checkout.SessionCreateParams.LineItem = priceId
    ? { quantity: 1, price: priceId }
    : {
        quantity: 1,
        price_data: {
          currency: product.currency,
          unit_amount: product.amount,
          product_data: {
            name: product.name,
            description: product.description,
          },
        },
      };

  return stripe.checkout.sessions.create({
    mode: "payment",
    // Skip slow automatic payment-method discovery — card (+ wallets) is enough.
    payment_method_types: ["card"],
    customer_email: senderEmail || undefined,
    success_url: `${base}${safePath}?paid=1&session_id={CHECKOUT_SESSION_ID}`,
    cancel_url: `${base}${safePath}?cancelled=1`,
    line_items: [lineItem],
    metadata: {
      clientId: opts.clientId ?? "browser",
      product:
        kind === "mixtape"
          ? "little-letter-mixtape"
          : kind === "card"
            ? "little-letter-card"
            : "little-letter-send",
      kind,
      trackCount: String(kind === "mixtape" ? trackCount : 0),
      priceLabel: product.label,
      senderEmail: senderEmail || "",
    },
  });
}

export async function verifyPaidCheckoutSession(sessionId: string) {
  const stripe = getStripe();
  if (!stripe) {
    throw new Error("Stripe is not configured yet.");
  }

  const session = await stripe.checkout.sessions.retrieve(sessionId);
  if (session.payment_status !== "paid") {
    throw new Error("Payment is not complete yet.");
  }

  return { session };
}
