import type { Metadata } from "next";
import { promises as fs } from "fs";
import path from "path";
import Link from "next/link";
import { notFound } from "next/navigation";
import { CardComposeForm } from "@/components/features/CardComposeForm";
import { PageHeader } from "@/components/layout/PageHeader";
import {
  CARD_DESIGNS,
  getCardDesign,
  isCardDesignId,
} from "@/lib/card-designs";
import { SITE_NAME, SITE_URL } from "@/lib/constants";
import { CARD_PRICE_LABEL } from "@/lib/usage-labels";

type Props = {
  params: Promise<{ designId: string }>;
  searchParams: Promise<{ to?: string; from?: string }>;
};

export function generateStaticParams() {
  return CARD_DESIGNS.map((d) => ({ designId: d.id }));
}

async function cardCoverImageUrl(designId: string): Promise<string> {
  const file = path.join(process.cwd(), "public", "ecards", `${designId}.png`);
  try {
    await fs.access(file);
    return `${SITE_URL}/ecards/${designId}.png`;
  } catch {
    return `${SITE_URL}/opengraph-image`;
  }
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { designId } = await params;
  if (!isCardDesignId(designId)) {
    return { title: "Card not found" };
  }
  const design = getCardDesign(designId);
  const imageUrl = await cardCoverImageUrl(design.id);
  const title = `${design.title} — Digital Greeting Card`;
  const description = `${design.blurb}. Personalise and email this digital greeting card with ${SITE_NAME}. First card free, then ${CARD_PRICE_LABEL}.`;
  return {
    title,
    description,
    keywords: [
      design.title,
      "digital greeting card",
      "e-card",
      "send card online",
      design.occasion,
    ],
    alternates: { canonical: `/cards/${design.id}` },
    openGraph: {
      title: `${design.title} — ${SITE_NAME}`,
      description: design.blurb,
      url: `/cards/${design.id}`,
      type: "website",
      images: [
        {
          url: imageUrl,
          width: 1200,
          height: 630,
          alt: `${design.title} digital greeting card cover`,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: `${design.title} — ${SITE_NAME}`,
      description: design.blurb,
      images: [imageUrl],
    },
  };
}

export default async function CardDesignPage({ params, searchParams }: Props) {
  const { designId } = await params;
  const query = await searchParams;
  if (!isCardDesignId(designId)) notFound();
  const design = getCardDesign(designId);
  const imageUrl = await cardCoverImageUrl(design.id);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "Product",
            name: design.title,
            description: design.blurb,
            url: `${SITE_URL}/cards/${design.id}`,
            image: imageUrl,
            brand: {
              "@type": "Brand",
              name: SITE_NAME,
            },
            category: "Digital greeting card",
            offers: {
              "@type": "Offer",
              url: `${SITE_URL}/cards/${design.id}`,
              price: "0.50",
              priceCurrency: "GBP",
              availability: "https://schema.org/InStock",
            },
          }),
        }}
      />
      <div className="mx-auto max-w-6xl space-y-6">
        <PageHeader title={`${design.emoji} ${design.title}`}>
          {design.blurb}. Personalise this digital card and send it by email —
          first card free, then {CARD_PRICE_LABEL}.
        </PageHeader>
        <CardComposeForm
          designId={design.id}
          initialTo={query.to?.trim()}
          initialFrom={query.from?.trim()}
        />
        <nav aria-label="More e-cards">
          <h2 className="font-display text-lg text-[var(--ll-ink)]">
            More cards you can send
          </h2>
          <ul className="mt-3 flex flex-wrap gap-2">
            {CARD_DESIGNS.filter((item) => item.id !== design.id)
              .slice(0, 8)
              .map((item) => (
                <li key={item.id}>
                  <Link
                    href={`/cards/${item.id}`}
                    className="inline-flex rounded-full border border-[var(--ll-lavender)] bg-white/70 px-3 py-1 text-sm text-[var(--ll-ink)] hover:border-[var(--ll-pink-deep)] dark:bg-white/10"
                  >
                    {item.emoji} {item.title}
                  </Link>
                </li>
              ))}
            <li>
              <Link
                href="/cards"
                className="inline-flex rounded-full border border-dashed border-[var(--ll-lavender)] px-3 py-1 text-sm text-[var(--ll-muted)]"
              >
                All cards
              </Link>
            </li>
          </ul>
        </nav>
      </div>
    </>
  );
}
