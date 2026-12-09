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

export function regionForCountry(country: string | null | undefined): MoneyRegion {
  const code = (country || "").trim().toUpperCase();
  if (UK.has(code)) return "gbp";
  if (EUROPE.has(code)) return "eur";
  return "usd";
}

export function unitPrice(region: MoneyRegion = "usd") {
  if (region === "gbp") {
    return { region, currency: "gbp" as const, amount: 100, label: "£1" };
  }
  if (region === "eur") {
    return { region, currency: "eur" as const, amount: 100, label: "€1" };
  }
  return { region, currency: "usd" as const, amount: 100, label: "$1" };
}

export const LOCAL_PRICE_NOTE = "$1 in America, £1 in the UK, or €1 in Europe";
