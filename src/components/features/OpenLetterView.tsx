"use client";

import { StationeryPaper } from "@/components/features/StationeryPaper";
import { ShareBar } from "@/components/features/ShareBar";
import { SendBackBar } from "@/components/features/SendBackBar";
import { PixelWindow } from "@/components/ui/PixelWindow";
import { OCCASIONS, SITE_URL } from "@/lib/constants";
import { getLetterStationery } from "@/lib/letter-stationery";
import type { LetterShare } from "@/lib/letter-link";

type Props = {
  letter: LetterShare;
  code: string;
};

export function OpenLetterView({ letter, code }: Props) {
  const occasionLabel = OCCASIONS.find((o) => o.value === letter.occasion)?.label;
  const stationery = getLetterStationery(letter.stationery);
  const shareUrl = `${SITE_URL}/letter/${encodeURIComponent(code)}`;

  return (
    <div className="mx-auto max-w-3xl space-y-6">
      <div className="text-center">
        <p className="font-pixel text-[9px] tracking-widest text-[var(--ll-pink-deep)]">
          A LETTER FOR YOU
        </p>
        <h1 className="mt-2 font-display text-2xl text-[var(--ll-ink)] sm:text-3xl">
          From {letter.from}
        </h1>
        <p className="mt-1 text-sm text-[var(--ll-muted)]">
          {occasionLabel ? `${occasionLabel} · ` : ""}
          For {letter.to}
        </p>
      </div>

      <StationeryPaper stationery={stationery}>
        <p className="font-display text-lg text-[var(--ll-ink)]">{letter.subject}</p>
        <div className="mt-4 whitespace-pre-wrap text-base leading-7 text-[var(--ll-ink)]">
          {letter.message}
        </div>
        <p className="mt-6 text-right font-display text-[var(--ll-ink)]">
          — {letter.from}
        </p>
      </StationeryPaper>

      <PixelWindow title="share_this_letter.lnk" icon="📣" liftOnHover={false}>
        <ShareBar
          url={shareUrl}
          title="A little letter for you"
          text={`${letter.from} sent ${letter.to} a little letter`}
          prominent
        />
      </PixelWindow>

      <SendBackBar
        kind="letter"
        fromName={letter.from}
        toName={letter.to}
        occasion={letter.occasion}
      />
    </div>
  );
}
