import type { Occasion } from "@/types";
import { AFFILIATE_OFFERS, type AffiliateOffer } from "@/lib/affiliates";

export type GiftPitch = {
  offer: AffiliateOffer;
  headline: string;
  line: string;
};

function offer(id: string): AffiliateOffer {
  return AFFILIATE_OFFERS.find((item) => item.id === id) ?? AFFILIATE_OFFERS[0];
}

function christmasSeason(now: Date) {
  return now.getMonth() === 11 && now.getDate() <= 26;
}

/** One gift that fits the note they just sent. */
export function giftPitch(opts: {
  occasion?: Occasion | null;
  kind: "letter" | "card" | "mixtape";
  recipientName?: string;
  now?: Date;
}): GiftPitch {
  const name = opts.recipientName?.trim();
  const who = name ? ` for ${name}` : "";
  const now = opts.now ?? new Date();

  if (opts.kind === "card") {
    return {
      offer: offer("dean-morris"),
      headline: `Send a paper card${who} as well?`,
      line: "The animated card is on its way. Dean Morris Cards has a printed one they can keep.",
    };
  }

  switch (opts.occasion) {
    case "birthday":
      return {
        offer: offer("cadbury"),
        headline: `Add a birthday treat${who}`,
        line: "The letter is on its way. Cadbury Gifts Direct can send a box of chocolate to their door.",
      };
    case "christmas":
      return {
        offer: offer("cadbury"),
        headline: `Add a Christmas box${who}`,
        line: "The message is sent. Cadbury Gifts Direct can send the chocolate.",
      };
    case "new-year":
      return {
        offer: offer("cadbury"),
        headline: `Add a New Year treat${who}`,
        line: "The midnight note is sent. Cadbury Gifts Direct can send a box of chocolate.",
      };
    case "love":
    case "valentines-day":
      return {
        offer: offer("cadbury"),
        headline: `Send chocolate${who}`,
        line: "A love note lands softer with a box from Cadbury.",
      };
    case "wedding":
      return {
        offer: offer("vintage-wine"),
        headline: name ? `A wedding bottle for ${name}` : "A bottle for the wedding",
        line: "The note is sent. Vintage Wine Gifts can send a bottle to their door.",
      };
    case "fathers-day":
      return {
        offer: offer("vintage-wine"),
        headline: name ? `A bottle for ${name}` : "Something for Dad to open",
        line: "The letter is on its way. Vintage Wine Gifts ships a bottle to go with it.",
      };
    case "mothers-day":
      return {
        offer: offer("happy-days"),
        headline: name ? `A keepsake for ${name}` : "A keepsake for Mum",
        line: "The letter is sent. Happy Days Factory makes a gift she can keep.",
      };
    case "thank-you":
      return {
        offer: offer("cadbury"),
        headline: `Add a thank-you they can unwrap${who}`,
        line: "The words are sent. Cadbury can send the chocolate.",
      };
    case "graduation":
    case "congratulations":
    case "promotion":
    case "good-luck":
      return {
        offer: offer("happy-days"),
        headline: `Mark it with a real gift${who}`,
        line: "The message is on its way. Happy Days Factory makes a keepsake to go with it.",
      };
    default:
      if (christmasSeason(now)) {
        return {
          offer: offer("cadbury"),
          headline: `Add a Christmas box${who}`,
          line: "The message is sent. Cadbury Gifts Direct can send the chocolate.",
        };
      }
      return {
        offer: offer("cadbury"),
        headline: opts.kind === "mixtape" ? `Add a gift to the mix${who}` : `Send a gift they can open${who}`,
        line:
          opts.kind === "mixtape"
            ? "The songs are on their way. Cadbury Gifts Direct can send chocolate to their door."
            : "The message is on its way. Cadbury Gifts Direct can send chocolate to their door.",
      };
  }
}
