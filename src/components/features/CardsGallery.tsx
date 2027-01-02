"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { GreetingCard } from "@/components/features/GreetingCard";
import { OccasionPicker } from "@/components/features/OccasionPicker";
import {
  CARD_DESIGNS,
  designsForOccasion,
  sortGalleryDesigns,
} from "@/lib/card-designs";
import { OCCASIONS } from "@/lib/constants";
import {
  featuredOccasion,
  featuredOccasionHref,
  featuredOccasionLabel,
  isEvergreenOccasion,
  isOutOfSeason,
} from "@/lib/occasion-season";
import type { Occasion } from "@/types";
import { useSound } from "@/components/providers/SoundProvider";

type Filter = Occasion | "all";

export function CardsGallery({
  initialOccasion,
}: {
  initialOccasion?: string;
}) {
  const { play } = useSound();
  const occasionParam = initialOccasion;
  const initialFilter: Filter =
    occasionParam && OCCASIONS.some((o) => o.value === occasionParam)
      ? (occasionParam as Occasion)
      : "all";
  const [filter, setFilter] = useState<Filter>(initialFilter);
  const featured = featuredOccasion();
  const featuredLabel = featuredOccasionLabel(featured);

  const designs = useMemo(() => {
    const list = designsForOccasion(filter);
    if (filter !== "all") return list;
    return sortGalleryDesigns(
      list,
      featured,
      isOutOfSeason,
      isEvergreenOccasion
    );
  }, [filter, featured]);

  const featuredOccasionMeta = OCCASIONS.find((o) => o.value === featured);
  const filters: { value: Filter; label: string; emoji: string }[] = [
    { value: "all", label: "All cards", emoji: "✨" },
    ...(featuredOccasionMeta
      ? [
          {
            value: featuredOccasionMeta.value,
            label: featuredOccasionMeta.label,
            emoji: featuredOccasionMeta.emoji,
          },
        ]
      : []),
    ...OCCASIONS.filter(
      (o) => o.value !== featured && isEvergreenOccasion(o.value)
    ).map((o) => ({
      value: o.value,
      label: o.label,
      emoji: o.emoji,
    })),
    ...OCCASIONS.filter(
      (o) => o.value !== featured && !isEvergreenOccasion(o.value)
    ).map((o) => ({
      value: o.value,
      label: o.label,
      emoji: o.emoji,
    })),
  ];

  const options = filters.flatMap((f) => {
    const count =
      f.value === "all" ? CARD_DESIGNS.length : designsForOccasion(f.value).length;
    if (f.value !== "all" && count === 0) return [];
    return [
      {
        value: f.value,
        label: f.label,
        emoji: f.emoji,
        hint: `${count} card${count === 1 ? "" : "s"}`,
      },
    ];
  });
  const current =
    options.find((option) => option.value === filter) ?? options[0]!;

  return (
    <div className="space-y-5">
      <OccasionPicker
        label="Show cards for"
        current={current}
        options={options}
        onSelect={(value) => {
          play("click");
          setFilter(value as Filter);
        }}
      />

      <p className="text-sm text-[var(--ll-muted)]">
        {designs.length} illustrated e-card{designs.length === 1 ? "" : "s"}
        {filter === "all"
          ? ` — ${featuredLabel} designs first, then everyday cards. Seasonal designs stay available in their filters.`
          : " — each shows a big preview so you can see the style before you personalise."}
      </p>

      {filter === "all" ? (
        <p className="text-sm text-[var(--ll-ink)]">
          Coming up next:{" "}
          <Link
            href={featuredOccasionHref(featured)}
            className="font-display text-[var(--ll-pink-deep)] underline decoration-2 underline-offset-4"
          >
            {featuredLabel}
          </Link>
          . Birthday, thank-you, love and friendship cards stay easy to browse
          whatever the date.
        </p>
      ) : null}

      <ul className="grid grid-cols-1 gap-6 lg:grid-cols-2 lg:gap-8">
        {designs.map((design, index) => {
          const occasion = OCCASIONS.find((o) => o.value === design.occasion);
          return (
            <motion.li
              key={design.id}
              initial={{ opacity: 0, y: 22, rotate: -1.5 }}
              animate={{ opacity: 1, y: 0, rotate: 0 }}
              transition={{
                delay: Math.min(index * 0.045, 0.5),
                type: "spring",
                stiffness: 260,
                damping: 22,
              }}
            >
              <Link
                href={`/cards/${design.id}`}
                onClick={() => play("click")}
                className="group block rounded-2xl outline-offset-4 transition focus-visible:outline focus-visible:outline-2 focus-visible:outline-[var(--ll-pink-deep)]"
                aria-label={`Personalise and send ${design.title} digital greeting card`}
              >
                <GreetingCard designId={design.id} compact />
                <p className="mt-2 text-center text-xs text-[var(--ll-muted)]">
                  {occasion?.emoji} {occasion?.label}
                  <span className="ml-2 text-[var(--ll-pink-deep)]">Open</span>
                </p>
                <p className="sr-only">
                  {design.title}. {design.blurb}
                </p>
              </Link>
            </motion.li>
          );
        })}
      </ul>
    </div>
  );
}
