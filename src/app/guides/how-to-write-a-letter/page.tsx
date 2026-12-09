import type { Metadata } from "next";
import Link from "next/link";
import { GuideArticle } from "@/components/guides/GuideArticle";
import { PixelButton } from "@/components/ui/PixelButton";
import { PixelWindow } from "@/components/ui/PixelWindow";
import { CONTENT_UPDATED } from "@/lib/content-updated";

export const metadata: Metadata = {
  title: "How to Write a Letter Someone Keeps",
  description:
    "A practical way to write a short personal letter: one memory, one feeling, one wish — and why specific beats generic.",
  alternates: { canonical: "/guides/how-to-write-a-letter" },
  openGraph: {
    title: "How to write a letter someone keeps",
    description:
      "A short structure for personal letters that sound like you, not a shop card.",
    url: "/guides/how-to-write-a-letter",
    type: "article",
  },
};

export default function HowToWriteALetterPage() {
  return (
    <GuideArticle
      title="How to write a letter someone keeps"
      updated={CONTENT_UPDATED.guides}
      lede="Most notes fail because they could have been sent to anyone. A letter people save usually has one true detail, a feeling you actually mean, and a wish that fits that person. You do not need to be a writer. You need to be specific."
      sections={[
        {
          heading: "Start smaller than you think",
          paragraphs: [
            "A text can be one line. A letter should be a little longer, but not an essay. Four to eight sentences is a good size for email: enough to feel considered, short enough that they’ll read it on a phone.",
            "If you are stuck, write the letter as if you were talking to them across a table. Then delete the throat-clearing. “I hope this email finds you well” can go. So can “I just wanted to reach out.” Start on the thing you came to say.",
          ],
        },
        {
          heading: "Use one memory, not a mood board",
          paragraphs: [
            "Generic lines are easy to skim: “you’re amazing,” “thanks for everything,” “happy birthday, have a great one.” They are not wrong. They are just interchangeable.",
            "Pick one scene you both recognise. The bus you missed together. The soup they brought when you were ill. The song that was on in their kitchen. Describe it in plain words, then say what it meant. That single scene does more work than five compliments.",
          ],
        },
        {
          heading: "A simple shape that always works",
          paragraphs: [
            "Greeting, using their name. One memory or one fact only they would know. One sentence about how you feel, without stacking adjectives. One wish that matches their actual life (the exam, the new flat, the quiet week). Your name.",
            "Read it aloud once. If a sentence sounds like a greeting-card rack, replace it with something you would say in person. If you would be embarrassed to say it out loud, it probably isn’t your voice — and that’s fine to cut.",
          ],
        },
        {
          heading: "When a draft is useful, and when it isn’t",
          paragraphs: [
            "On Little Letter you can write the whole note yourself, or ask for a draft from the occasion and a few details. A draft helps when you know the feeling and can’t find the first sentence. It does not help if you paste it unchanged and it doesn’t mention anything real.",
            "If you use a draft, add one line that only you could have written, then delete anything that feels too shiny. The recipient should hear you, not a template.",
          ],
        },
        {
          heading: "A weak line and a stronger one",
          paragraphs: [
            "Weak: “Happy birthday! Wishing you all the happiness in the world.” Stronger: “Happy birthday. I still think about the year you taught yourself to cook and burnt the first three dinners on purpose so the fourth one felt like a victory. I hope this year gives you one of those.”",
            "Weak: “Sorry if I upset you.” Stronger: “I’m sorry I cancelled on Thursday and then went quiet. That was rude. I’ll reply the same day next time, even if the answer is just that I need a night in.”",
          ],
        },
      ]}
      footer={
        <PixelWindow title="try_it.txt" icon="✉️">
          <p className="mb-4 text-left text-base leading-7 text-[var(--ll-ink)] sm:text-lg">
            You can write it yourself on the{" "}
            <Link href="/create" className="underline underline-offset-2">
              letter page
            </Link>
            , or look at{" "}
            <Link href="/occasions" className="underline underline-offset-2">
              occasions
            </Link>{" "}
            if you want a starting point for birthdays, apologies, and the rest.
          </p>
          <Link href="/create">
            <PixelButton>Write a letter</PixelButton>
          </Link>
        </PixelWindow>
      }
    />
  );
}
