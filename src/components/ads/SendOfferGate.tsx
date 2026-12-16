"use client";

import { useEffect, useId, useState } from "react";
import { useRouter } from "next/navigation";
import { AFFILIATE_OFFERS, type AffiliateOffer } from "@/lib/affiliates";
import { PixelButton } from "@/components/ui/PixelButton";
import { cn } from "@/lib/utils";

type SendKind = "letter" | "card";

type PendingSend = {
  href: string;
  kind: SendKind;
};

const OFFER_BY_KIND: Record<SendKind, string> = {
  letter: "cadbury",
  card: "dean-morris",
};

function offerFor(kind: SendKind): AffiliateOffer {
  const id = OFFER_BY_KIND[kind];
  return AFFILIATE_OFFERS.find((offer) => offer.id === id) ?? AFFILIATE_OFFERS[0];
}

function sendKind(pathname: string): SendKind | null {
  if (pathname === "/create" || pathname.startsWith("/create/")) return "letter";
  if (pathname === "/cards" || pathname.startsWith("/cards/")) return "card";
  return null;
}

function seenKey(kind: SendKind) {
  return `ll-send-offer-${kind}`;
}

/** First click toward a letter or card shows one Awin offer, then continues. */
export function SendOfferGate() {
  const router = useRouter();
  const titleId = useId();
  const [pending, setPending] = useState<PendingSend | null>(null);

  useEffect(() => {
    function onClick(event: MouseEvent) {
      if (event.defaultPrevented) return;
      if (event.button !== 0) return;
      if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;

      const anchor = (event.target as Element | null)?.closest?.("a");
      if (!anchor) return;
      const raw = anchor.getAttribute("href");
      if (!raw || raw.startsWith("#") || raw.startsWith("mailto:") || raw.startsWith("tel:")) {
        return;
      }

      let url: URL;
      try {
        url = new URL(raw, window.location.href);
      } catch {
        return;
      }
      if (url.origin !== window.location.origin) return;

      const kind = sendKind(url.pathname);
      if (!kind) return;
      if (sendKind(window.location.pathname) === kind) return;

      try {
        if (sessionStorage.getItem(seenKey(kind)) === "1") return;
      } catch {
        /* private mode — still show the offer */
      }

      event.preventDefault();
      event.stopPropagation();
      setPending({ href: `${url.pathname}${url.search}${url.hash}`, kind });
    }

    document.addEventListener("click", onClick, true);
    return () => document.removeEventListener("click", onClick, true);
  }, []);

  useEffect(() => {
    if (!pending) return;
    function onKey(event: KeyboardEvent) {
      if (event.key === "Escape") {
        event.preventDefault();
        continueSend();
      }
    }
    document.addEventListener("keydown", onKey);
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = previous;
    };
  }, [pending]);

  function continueSend() {
    if (!pending) return;
    try {
      sessionStorage.setItem(seenKey(pending.kind), "1");
    } catch {
      /* ignore */
    }
    const href = pending.href;
    setPending(null);
    router.push(href);
  }

  if (!pending) return null;

  const offer = offerFor(pending.kind);
  const continueLabel =
    pending.kind === "letter" ? "Continue to your letter" : "Continue to your card";

  return (
    <div
      className="fixed inset-0 z-[70] flex items-end justify-center bg-[#2a2118]/55 p-3 backdrop-blur-[2px] sm:items-center sm:p-6"
      role="presentation"
      onClick={continueSend}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
        className="w-full max-w-md rounded-2xl border-[3px] border-[var(--ll-window-border)] bg-[var(--ll-window-bg)] p-4 shadow-[6px_6px_0_var(--ll-pink-shadow)] sm:p-5"
        onClick={(event) => event.stopPropagation()}
      >
        <p className="font-pixel text-[8px] tracking-widest text-[var(--ll-muted)]">
          SPONSORED
        </p>
        <h2 id={titleId} className="mt-2 font-display text-xl text-[var(--ll-ink)] sm:text-2xl">
          {pending.kind === "letter"
            ? "Send a gift with your letter?"
            : "Want a printed card as well?"}
        </h2>
        <a
          href={offer.href}
          target="_blank"
          rel="sponsored noopener noreferrer"
          className={cn(
            "mt-4 flex items-center gap-3 rounded-xl border-2 px-3 py-4 transition hover:brightness-110",
            offer.tone.border,
            offer.tone.bg
          )}
        >
          <span
            className={cn(
              "flex h-14 w-14 shrink-0 items-center justify-center rounded-lg text-3xl",
              offer.tone.iconBg
            )}
            aria-hidden
          >
            {offer.emoji}
          </span>
          <span className="min-w-0 flex-1 text-left">
            <span className={cn("block font-display text-lg", offer.tone.title)}>
              {offer.label}
            </span>
            <span className={cn("mt-1 block text-sm leading-5", offer.tone.muted)}>
              {offer.blurb}
            </span>
          </span>
          <span
            className={cn(
              "shrink-0 rounded-lg border px-2.5 py-2 font-pixel text-[8px]",
              offer.tone.title,
              offer.tone.ctaBorder,
              offer.tone.ctaBg
            )}
          >
            SHOP →
          </span>
        </a>
        <PixelButton type="button" className="mt-4 w-full" onClick={continueSend}>
          {continueLabel}
        </PixelButton>
      </div>
    </div>
  );
}
