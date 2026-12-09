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
      <PageHeader title={title}>
        Written for people who actually send something. Last updated{" "}
        {formatContentDate(updated)}.
      </PageHeader>

      <PixelWindow title="guide.txt" icon="📚">
        <p className="ll-copy text-sm leading-relaxed text-[var(--ll-ink)]">
          {lede}
        </p>
        <p className="mt-3 text-sm leading-relaxed text-[var(--ll-muted)]">
          More help:{" "}
          <Link href="/guides" className="underline underline-offset-2">
            all guides
          </Link>
          {" · "}
          <Link href="/faq" className="underline underline-offset-2">
            FAQ
          </Link>
          {" · "}
          <Link href="/about" className="underline underline-offset-2">
            about the site
          </Link>
          .
        </p>
      </PixelWindow>

      {sections.map((section) => (
        <PixelWindow key={section.heading} title="guide.section" icon="✏️">
          <h2 className="font-display text-base text-[var(--ll-ink)]">
            {section.heading}
          </h2>
          <div className="mt-3 space-y-3">
            {section.paragraphs.map((paragraph, i) => (
              <div
                key={`${section.heading}-${i}`}
                className="ll-copy text-sm leading-relaxed text-[var(--ll-muted)]"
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
