import { headers } from "next/headers";
import { regionForCountry, unitPrice, type MoneyRegion } from "@/lib/region-price";

export type RequestOrigin = {
  ip: string;
  country: string;
  region: MoneyRegion;
};

/** Visitor IP and country from the platform. Vercel sets these; they are not taken from the page. */
export async function readRequestOrigin(): Promise<RequestOrigin> {
  const h = await headers();
  const country = (h.get("x-vercel-ip-country") || "").trim().toUpperCase();
  const raw =
    h.get("x-vercel-forwarded-for") ||
    h.get("x-real-ip") ||
    h.get("x-forwarded-for") ||
    "";
  const ip = raw.split(",")[0]?.trim() || "";
  return { ip, country, region: regionForCountry(country) };
}

export async function currentUnitPrice() {
  const origin = await readRequestOrigin();
  return unitPrice(origin.region);
}
