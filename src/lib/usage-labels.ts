/** Client-safe pricing (no DB / Stripe / Node-only imports). */

import { unitPrice, type MoneyRegion } from "@/lib/region-price";

/** Letters are free. The price constants stay for older paid credits only. */
export const LETTERS_ARE_FREE = true;
export const FREE_LETTERS = 1;
export const LETTER_PRICE_LABEL = "£0.50";
export const LETTER_PRICE_PENCE = 50;

/** E-cards: first one free, then £0.50. */
export const CARDS_ARE_FREE = false;
export const FREE_CARDS = 1;
export const CARD_PRICE_LABEL = "£0.50";
export const CARD_PRICE_PENCE = 50;

/** Mixtapes: first one free, then the same local price as an extra letter. */
export const FREE_MIXTAPES = 1;
export const MIX_ONE_SONG_LABEL = "£0.50";
export const MIX_MULTI_SONG_LABEL = "£0.50";
export const MIX_ONE_SONG_PENCE = 50;
export const MIX_MULTI_SONG_PENCE = 50;

export type CheckoutKind = "letter" | "mixtape" | "card";

export function letterPrice(region: MoneyRegion = "usd") {
  const price = unitPrice(region);
  return {
    currency: price.currency,
    amount: price.amount,
    pence: price.amount,
    label: price.label,
    name: "Little Letter send",
    description: "Send one extra little letter by email",
  };
}

/** Extra mixtapes are a flat local price, whatever the song count. */
export function mixtapePrice(_trackCount = 1, region: MoneyRegion = "usd") {
  const price = unitPrice(region);
  return {
    currency: price.currency,
    amount: price.amount,
    pence: price.amount,
    label: price.label,
    name: "Little Letter mixtape",
    description: "Send one extra mixtape by email",
  };
}

export function isDemoMode() {
  return process.env.DEMO_MODE?.trim() === "true";
}
