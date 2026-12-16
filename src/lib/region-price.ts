/** Local price for an extra letter or mixtape. One unit of the local currency. */

export type MoneyRegion = "usd" | "eur" | "gbp";

const UK = new Set(["GB", "GG", "IM", "JE"]);

/** Europe, excluding the UK, is charged in euro — including countries that use another currency at home. */
const EUROPE = new Set([
  "AD",
  "AL",
  "AT",
  "AX",
  "BA",
  "BE",
  "BG",
  "BY",
  "CH",
  "CY",
  "CZ",
  "DE",
  "DK",
  "EE",
  "ES",
  "FI",
  "FO",
  "FR",
  "GI",
  "GR",
  "HR",
  "HU",
  "IE",
  "IS",
  "IT",
  "LI",
  "LT",
  "LU",
  "LV",
  "MC",
  "MD",
  "ME",
  "MK",
  "MT",
  "NL",
  "NO",
  "PL",
  "PT",
  "RO",
  "RS",
  "SE",
  "SI",
  "SK",
  "SM",
  "UA",
  "VA",
  "XK",
]);

/** UK shops in the Awin offers deliver to the UK, the Crown Dependencies, and Ireland. */
export function isUkGiftShopper(country: string | null | undefined): boolean {
  const code = (country || "").trim().toUpperCase();
  return UK.has(code) || code === "IE";
}

export function regionForCountry(country: string | null | undefined): MoneyRegion {
  const code = (country || "").trim().toUpperCase();
  if (UK.has(code)) return "gbp";
  if (EUROPE.has(code)) return "eur";
  return "usd";
}

export function unitPrice(_region: MoneyRegion = "gbp") {
  return { region: "gbp" as const, currency: "gbp" as const, amount: 50, label: "£0.50" };
}

export const LOCAL_PRICE_NOTE = "£0.50";
