import Link from "next/link";
import { PixelButton } from "@/components/ui/PixelButton";
import { PixelWindow } from "@/components/ui/PixelWindow";
import { PageHeader } from "@/components/layout/PageHeader";
import { SITE_URL } from "@/lib/constants";

export type SeoLandingData = {
  slug: string;
  emoji: string;
  title: string;
  metaDescription: string;
  h1: string;
  tagline: string;
  intro: string;
  body: string[];
  bullets: string[];
  ctaHref: string;
  ctaLabel: string;
  related: { href: string; label: string }[];
};

export function SeoLanding({ page }: { page: SeoLandingData }) {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "WebPage",
    name: page.title,
    description: page.metaDescription,
    url: `${SITE_URL}/${page.slug}`,
    isPartOf: {
      "@type": "WebSite",
      name: "Little Letter",
      url: SITE_URL,
    },
  };

  return (
    <div className="mx-auto max-w-3xl space-y-6">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <div className="space-y-3 text-left">
        <p className="text-4xl" aria-hidden>
          {page.emoji}
        </p>
        <PageHeader title={page.h1} readable>
          {page.tagline}
        </PageHeader>
      </div>
      <PixelWindow title={`${page.slug}.txt`} icon={page.emoji}>
        <div className="space-y-4 text-left text-base leading-7 text-[var(--ll-ink)] sm:text-lg sm:leading-8">
          <p>{page.intro}</p>
          {page.body.map((paragraph) => (
            <p key={paragraph.slice(0, 28)}>{paragraph}</p>
          ))}
          <ul className="list-disc space-y-2 pl-5">
            {page.bullets.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </div>
      </PixelWindow>
      <div className="flex flex-wrap gap-3">
        <Link href={page.ctaHref}>
          <PixelButton size="lg">{page.ctaLabel}</PixelButton>
        </Link>
        <Link href="/cards">
          <PixelButton variant="secondary">Browse e-cards</PixelButton>
        </Link>
        <Link href="/create">
          <PixelButton variant="ghost">Write a free letter</PixelButton>
        </Link>
      </div>
      <section className="rounded-2xl border-2 border-[var(--ll-lavender)] bg-white/40 p-5 dark:bg-white/5">
        <h2 className="font-display text-lg text-[var(--ll-ink)]">
          More ways to send
        </h2>
        <ul className="mt-3 flex flex-wrap gap-2">
          {page.related.map((item) => (
            <li key={item.href}>
              <Link
                href={item.href}
                className="inline-flex rounded-full border border-[var(--ll-lavender)] bg-white/70 px-3 py-1 text-sm text-[var(--ll-ink)] hover:border-[var(--ll-pink-deep)] dark:bg-white/10"
              >
                {item.label}
              </Link>
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}
