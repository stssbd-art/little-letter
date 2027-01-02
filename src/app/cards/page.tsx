import type { Metadata } from "next";
import Link from "next/link";
import { PixelWindow } from "@/components/ui/PixelWindow";
import { CardsGallery } from "@/components/features/CardsGallery";
import { PageHeader } from "@/components/layout/PageHeader";
import { SITE_URL } from "@/lib/constants";
import { CARD_DESIGNS } from "@/lib/card-designs";
import { CARD_PRICE_LABEL } from "@/lib/usage-labels";
import {
  featuredOccasion,
  featuredOccasionHref,
  featuredOccasionLabel,
} from "@/lib/occasion-season";

export const metadata: Metadata = {
  title: "Send a Digital Greeting Card Online",
  description:
    `Browse illustrated e-cards for Valentine's Day, birthdays, thank you, Mother's Day and more. Pick a design, personalise, and email it. First card free, then ${CARD_PRICE_LABEL}.`,
  keywords: [
    "send a card online",
    "digital greeting card",
    "e-card",
    "birthday e-card",
    "new year e-card",
    "online greeting card",
    "paid digital greeting card",
  ],
  alternates: { canonical: "/cards" },
  openGraph: {
    title: "Digital Greeting Cards — Little Letter",
    description:
      "Pick from animated card designs and email a personal wish — like a cosy e-card site.",
    url: "/cards",
    type: "website",
    images: [
      {
        url: "/opengraph-image",
        width: 1200,
        height: 630,
        alt: "Browse digital greeting cards on Little Letter",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Digital Greeting Cards — Little Letter",
    description:
      `Pick from animated card designs and email a personal wish — first card free, then ${CARD_PRICE_LABEL}.`,
    images: ["/opengraph-image"],
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "CollectionPage",
  name: "Digital greeting cards",
  description:
    "Browse and send animated digital greeting cards by email for every occasion.",
  url: `${SITE_URL}/cards`,
  numberOfItems: CARD_DESIGNS.length,
};

export default async function CardsPage({
  searchParams,
}: {
  searchParams: Promise<{ occasion?: string }>;
}) {
  const { occasion } = await searchParams;
  const featured = featuredOccasion();
  const featuredLabel = featuredOccasionLabel(featured);

  return (
    <div className="mx-auto max-w-6xl space-y-6">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <PageHeader title="Send an e-card">
        Illustrated digital greeting cards — pick a design, write a wish, email
        it. Flip-open covers · first card free, then {CARD_PRICE_LABEL}.
      </PageHeader>

      <PixelWindow title="card_gallery.exe" icon="🎴">
        <p className="mb-5 font-display text-base leading-relaxed text-[var(--ll-ink)]">
          Each card has its own illustrated cover — balloons, rose gardens,
          starlit nights, and more. Tap one to open it, personalise the inside,
          and send by email. {featuredLabel} designs are featured first right
          now.{" "}
          <Link
            href={featuredOccasionHref(featured)}
            className="text-[var(--ll-pink-deep)] underline underline-offset-4"
          >
            Read {featuredLabel} ideas
          </Link>
          .
        </p>
        <CardsGallery initialOccasion={occasion} />
        <nav className="mt-8 border-t border-[var(--ll-lavender)] pt-5" aria-label="All e-card designs">
          <h2 className="font-display text-lg text-[var(--ll-ink)]">
            Every illustrated e-card
          </h2>
          <ul className="mt-3 grid gap-2 sm:grid-cols-2">
            {CARD_DESIGNS.map((design) => (
              <li key={design.id}>
                <Link
                  href={`/cards/${design.id}`}
                  className="text-sm text-[var(--ll-pink-deep)] underline-offset-2 hover:underline"
                >
                  {design.title}
                </Link>
                <span className="text-sm text-[var(--ll-muted)]">
                  {" "}
                  — {design.blurb}
                </span>
              </li>
            ))}
          </ul>
        </nav>
      </PixelWindow>
    </div>
  );
}
