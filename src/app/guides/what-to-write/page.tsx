import type { Metadata } from "next";
import Link from "next/link";
import { GuideArticle } from "@/components/guides/GuideArticle";
import { PixelButton } from "@/components/ui/PixelButton";
import { PixelWindow } from "@/components/ui/PixelWindow";
import { CONTENT_UPDATED } from "@/lib/content-updated";

export const metadata: Metadata = {
  title: "What to Write When You Don’t Know What to Say",
  description:
    "Plain starting lines for birthdays, apologies, thank-yous, long distance, and the days when a text feels too small.",
  alternates: { canonical: "/guides/what-to-write" },
  openGraph: {
    title: "What to write when you don’t know what to say",
    description:
      "Starting points for real notes — birthdays, sorry, thank you, and missing someone.",
    url: "/guides/what-to-write",
    type: "article",
  },
};

export default function WhatToWritePage() {
  return (
    <GuideArticle
      title="What to write when you don’t know what to say"
      updated={CONTENT_UPDATED.guides}
      lede="Blank pages happen because you want the note to be worthy of the person. You don’t have to invent a speech. You have to tell the truth in a few sentences. These are starting points, not scripts — swap in a detail that belongs to your life."
      sections={[
        {
          heading: "A birthday when you aren’t that close",
          paragraphs: [
            "You don’t owe a stranger a love letter. Wish them well, mention one decent thing you’ve actually seen them do, and stop. “Happy birthday. I liked how you handled the meeting last week — calm, and you still made room for other people. Hope today is easy.” That is complete.",
            "If you are close, add a memory instead of more praise. Closeness shows up as detail, not as bigger words.",
          ],
        },
        {
          heading: "Sorry, without a defence",
          paragraphs: [
            "Write three beats: what you did, that it hurt them or was unfair, and what you will do next. Then stop. Do not explain your stress unless they asked. Do not ask them to comfort you for apologising.",
            "A usable shape: “I interrupted you twice on Sunday and then acted like it was nothing. That wasn’t fair. Next time I’ll let you finish, and if I disagree I’ll say so after.” Send it when you mean the last part.",
          ],
        },
        {
          heading: "Thank you that names the thing",
          paragraphs: [
            "Say the gift or the favour, the moment it helped, and that you noticed. “Thank you for the train fare when I was short. I got home. I haven’t forgotten.” People remember being seen more than they remember being called kind in the abstract.",
          ],
        },
        {
          heading: "Long distance, or just missing them",
          paragraphs: [
            "You can say you miss them without turning it into pressure. Mention a small thing you wish you could share today — a meal, a street, a joke — and one thing you hope for them where they are. “I walked past the bakery and thought of your order. I hope the new city is being kind. I miss you, and I’m not asking you to fix that from there.”",
            "A song can carry the rest. A short mixtape plus two sentences often says more than a long letter you don’t believe.",
          ],
        },
        {
          heading: "If you still hate every sentence",
          paragraphs: [
            "Write the blunt version in your notes app: “I’m glad you exist,” “I messed up,” “Thank you for the lift.” Then add one concrete detail and their name. That is a letter. You can type it on the create page yourself, or use a draft and replace the shiny lines with your blunt ones.",
            "Occasion pages on this site also include a writing note for birthdays, apologies, weddings, and the rest — use them as a prompt, not as the message.",
          ],
        },
      ]}
      footer={
        <PixelWindow title="next.txt" icon="💌">
          <p className="mb-4 text-left text-base leading-7 text-[var(--ll-ink)] sm:text-lg">
            Browse{" "}
            <Link href="/occasions" className="underline underline-offset-2">
              occasions
            </Link>{" "}
            for a prompt, read{" "}
            <Link
              href="/guides/how-to-write-a-letter"
              className="underline underline-offset-2"
            >
              how to write a letter
            </Link>
            , or start on{" "}
            <Link href="/create" className="underline underline-offset-2">
              Create
            </Link>
            .
          </p>
          <div className="flex flex-wrap gap-3">
            <Link href="/create">
              <PixelButton>Start a letter</PixelButton>
            </Link>
            <Link href="/occasions">
              <PixelButton variant="secondary">Browse occasions</PixelButton>
            </Link>
          </div>
        </PixelWindow>
      }
    />
  );
}
