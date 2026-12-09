import Link from "next/link";
import type { ReactNode } from "react";
import { PageHeader } from "@/components/layout/PageHeader";
import { PixelWindow } from "@/components/ui/PixelWindow";
import { formatContentDate } from "@/lib/content-updated";

export type GuideSection = {
  heading: string;
  paragraphs: ReactNode[];
};

export function GuideArticle({
  title,
  lede,
  updated,
  sections,
  footer,
}: {
  title: string;
  lede: string;
  updated: string;
  sections: GuideSection[];
  footer?: ReactNode;
}) {
  return (
    <div className="mx-auto max-w-3xl space-y-6">
      <PageHeader title={title} readable>
        Written for people who actually send something. Last updated{" "}
        {formatContentDate(updated)}.
      </PageHeader>

      <PixelWindow title="guide.txt" icon="📚">
        <p className="text-left font-display text-base leading-7 text-[var(--ll-ink)] sm:text-lg sm:leading-8">
          {lede}
        </p>
        <p className="mt-4 text-left text-base leading-7 text-[var(--ll-ink)]">
          More help:{" "}
          <Link href="/guides" className="text-[var(--ll-pink-deep)] underline underline-offset-4">
            all guides
          </Link>
          {" · "}
          <Link href="/faq" className="text-[var(--ll-pink-deep)] underline underline-offset-4">
            FAQ
          </Link>
          {" · "}
          <Link href="/about" className="text-[var(--ll-pink-deep)] underline underline-offset-4">
            about the site
          </Link>
          .
        </p>
      </PixelWindow>

      {sections.map((section) => (
        <PixelWindow key={section.heading} title="guide.section" icon="✏️">
          <h2 className="text-left font-display text-xl leading-snug text-[var(--ll-ink)] sm:text-2xl">
            {section.heading}
          </h2>
          <div className="mt-4 space-y-4">
            {section.paragraphs.map((paragraph, i) => (
              <div
                key={`${section.heading}-${i}`}
                className="text-left text-base leading-7 text-[var(--ll-ink)] sm:text-lg sm:leading-8"
              >
                {paragraph}
              </div>
            ))}
          </div>
        </PixelWindow>
      ))}

      {footer}
    </div>
  );
}
