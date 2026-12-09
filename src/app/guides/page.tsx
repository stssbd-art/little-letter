import type { Metadata } from "next";
import Link from "next/link";
import { PixelWindow } from "@/components/ui/PixelWindow";
import { PixelButton } from "@/components/ui/PixelButton";
import { PageHeader } from "@/components/layout/PageHeader";
import {
  CONTENT_UPDATED,
  formatContentDate,
} from "@/lib/content-updated";

export const metadata: Metadata = {
  title: "Guides — How to Send Letters, Cards & Mixtapes",
  description:
    "Practical guides for sending a warm email letter, digital greeting card, or romantic mixtape with Little Letter.",
  alternates: { canonical: "/guides" },
  openGraph: {
    title: "Guides — Little Letter",
    description:
      "How to send letters, digital cards, and mixtapes that feel handmade.",
    url: "/guides",
    type: "website",
  },
};

const GUIDES = [
  {
    href: "/guides/how-to-write-a-letter",
    title: "How to write a letter someone keeps",
    blurb:
      "One memory, one feeling, one wish — and why a specific line beats a shop-card greeting.",
  },
  {
    href: "/guides/what-to-write",
    title: "What to write when you don’t know what to say",
    blurb:
      "Starting points for birthdays, apologies, thank-yous, and missing someone, without a speech.",
  },
  {
    href: "/guides/how-to-sequence-a-mixtape",
    title: "How to sequence a mixtape",
    blurb:
      "Opener, middle, closer, and a dedication that tells them how to listen.",
  },
  {
    href: "/guides/how-to-send-a-little-letter",
    title: "How to send a Little Letter",
    blurb:
      "From picking an occasion to hitting send — a clear walkthrough of letters, cards, and mixtapes.",
  },
];

export default function GuidesPage() {
  return (
    <div className="mx-auto max-w-3xl space-y-6">
      <PageHeader title="Guides" readable>
        Plain-English help for sending something kind. Last updated{" "}
        {formatContentDate(CONTENT_UPDATED.guides)}.
      </PageHeader>

      <div className="space-y-4">
        {GUIDES.map((guide) => (
          <PixelWindow key={guide.href} title="guide.index" icon="📚">
            <h2 className="text-left font-display text-xl leading-snug text-[var(--ll-ink)] sm:text-2xl">
              <Link
                href={guide.href}
                className="text-[var(--ll-pink-deep)] underline decoration-2 underline-offset-4"
              >
                {guide.title}
              </Link>
            </h2>
            <p className="mt-3 text-left text-base leading-7 text-[var(--ll-ink)] sm:text-lg">
              {guide.blurb}
            </p>
            <div className="mt-4">
              <Link href={guide.href}>
                <PixelButton>Read guide</PixelButton>
              </Link>
            </div>
          </PixelWindow>
        ))}
      </div>
    </div>
  );
}
