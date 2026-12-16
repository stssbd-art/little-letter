"use client";

import type { Occasion } from "@/types";
import { giftPitch } from "@/lib/success-gift";
import { cn } from "@/lib/utils";

export function SuccessGiftOffer({
  occasion,
  kind,
  recipientName,
}: {
  occasion?: Occasion | null;
  kind: "letter" | "card" | "mixtape";
  recipientName?: string;
}) {
  const pitch = giftPitch({ occasion, kind, recipientName });
  const { offer } = pitch;

  return (
    <a
      href={offer.href}
      target="_blank"
      rel="sponsored noopener noreferrer"
      className={cn(
        "mt-6 flex w-full max-w-md items-center gap-3 rounded-xl border-2 px-3 py-4 text-left transition hover:brightness-110",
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
      <span className="min-w-0 flex-1">
        <span className={cn("block font-pixel text-[8px] tracking-widest", offer.tone.muted)}>
          SPONSORED
        </span>
        <span className={cn("mt-1 block font-display text-lg leading-snug", offer.tone.title)}>
          {pitch.headline}
        </span>
        <span className={cn("mt-1 block text-sm leading-5", offer.tone.muted)}>{pitch.line}</span>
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
  );
}
