"use client";

import { EndPageAd } from "@/components/ads/EndPageAd";
import { useCookieConsent } from "@/components/providers/CookieConsentProvider";

type Props = {
  client: string;
  slot: string;
};

/**
 * The ad unit stays in the page for Google’s review crawler.
 * Until “Accept all”, the request is non-personalized.
 */
export function EndPageAdConsent({ client, slot }: Props) {
  const { ready, marketingAllowed } = useCookieConsent();
  return (
    <EndPageAd
      client={client}
      slot={slot}
      ready={ready}
      nonPersonalized={!marketingAllowed}
    />
  );
}
