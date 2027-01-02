"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { Logo, Mascot } from "@/components/ui/Logo";
import { PixelButton } from "@/components/ui/PixelButton";
import { RetroMp3Player } from "@/components/features/RetroMp3Player";
import { DailyQuote } from "@/components/features/DailyQuote";
import { CuteFact } from "@/components/features/CuteFact";
import { FortuneCookie } from "@/components/features/FortuneCookie";
import { VisitorCounter } from "@/components/features/VisitorCounter";
import { TodaysMood } from "@/components/features/TodaysMood";
import { Guestbook } from "@/components/features/Guestbook";
import { SITE_NAME } from "@/lib/constants";
import {
  featuredOccasion,
  featuredOccasionHref,
  featuredOccasionLabel,
} from "@/lib/occasion-season";

export function HomePage() {
  const featured = featuredOccasion();
  const featuredLabel = featuredOccasionLabel(featured);

  return (
    <div className="space-y-8 sm:space-y-14">
      <section className="relative flex min-h-[min(58vh,32rem)] flex-col items-center justify-center text-center sm:min-h-[min(70vh,40rem)]">
        <Logo size="lg" />
        <div className="mt-3 sm:mt-8">
          <Mascot />
        </div>
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="mt-3 max-w-xl space-y-2 px-1 text-center sm:mt-6 sm:space-y-3"
        >
          <h1 className="font-display text-xl leading-snug text-[var(--ll-ink)] sm:text-3xl">
            Send a free online letter or e-card in a minute
          </h1>
          <p className="font-display text-sm text-[var(--ll-muted)] sm:text-lg">
            {SITE_NAME} puts a warm note, an illustrated card, or a mixtape in
            their inbox. Letters are free. Your first e-card is free.
          </p>
        </motion.div>
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.35 }}
          className="mt-4 flex w-full max-w-sm flex-col items-stretch gap-2 sm:mt-8 sm:max-w-md sm:gap-3"
        >
          <Link href="/create" className="w-full">
            <PixelButton
              size="lg"
              className="w-full !min-h-14 !px-8 !text-base sm:!text-lg"
            >
              Send one free now
            </PixelButton>
          </Link>
          <div className="flex w-full flex-col gap-2 sm:flex-row sm:justify-center">
            <Link href="/cards" className="sm:w-auto">
              <PixelButton
                size="md"
                variant="secondary"
                className="w-full sm:w-auto sm:!min-h-12 sm:!px-7 sm:!text-base"
              >
                🎴 Send a Card
              </PixelButton>
            </Link>
            <Link href="/mixtape" className="sm:w-auto">
              <PixelButton
                size="md"
                variant="tape"
                className="w-full sm:w-auto sm:!min-h-12 sm:!px-7 sm:!text-base"
              >
                📼 Send a Mixtape
              </PixelButton>
            </Link>
          </div>
        </motion.div>
        <p className="mt-3 font-pixel text-[7px] leading-relaxed text-[var(--ll-muted)] sm:mt-4 sm:text-[9px]">
          Write a note · pick a card · burn a tape
        </p>

        <div className="mt-6 w-full max-w-lg sm:mt-10">
          <RetroMp3Player />
        </div>
      </section>

      <section className="mx-auto w-full max-w-2xl text-center">
        <div className="rounded-2xl border-2 border-[var(--ll-window-border)] bg-[var(--ll-window-bg)] px-5 py-6 text-left shadow-[4px_4px_0_var(--ll-window-shadow)] sm:px-8 sm:py-8">
          <h2 className="text-center text-2xl font-bold leading-snug text-[var(--ll-ink)] sm:text-3xl">
            A small place to say something real
          </h2>
          <div className="mx-auto mt-5 max-w-xl space-y-4 text-left text-base leading-7 text-[var(--ll-ink)] sm:text-lg sm:leading-8">
            <p>
              Little Letter sends three things by email: a personal letter, an
              illustrated digital card, and a short mixtape. The point is not a
              longer text. It is a note with a detail only you would include — a
              memory, an apology that names what happened, or a few songs in an
              order that means something.
            </p>
            <p>
              Letters are free to send. Your first mixtape is free, then £0.50.
              Your first e-card is free, then £0.50. You can write every word
              yourself, or edit a draft before it sends.
            </p>
          </div>
          <ul className="mx-auto mt-6 max-w-xl space-y-3 text-left text-base leading-7 text-[var(--ll-ink)] sm:text-lg">
            <li>
              <Link
                href="/send-a-letter-online"
                className="font-display text-[var(--ll-pink-deep)] underline decoration-2 underline-offset-4"
              >
                Send a letter online
              </Link>
              <span className="mt-0.5 block text-base leading-7 text-[var(--ll-muted)]">
                Free personal letters, delivered by email.
              </span>
            </li>
            <li>
              <Link
                href={featuredOccasionHref(featured)}
                className="font-display text-[var(--ll-pink-deep)] underline decoration-2 underline-offset-4"
              >
                {featuredLabel} cards and wishes
              </Link>
              <span className="mt-0.5 block text-base leading-7 text-[var(--ll-muted)]">
                The next occasion on the calendar, ready to send.
              </span>
            </li>
            <li>
              <Link
                href="/free-valentines-e-cards"
                className="font-display text-[var(--ll-pink-deep)] underline decoration-2 underline-offset-4"
              >
                Free Valentine&apos;s e-cards
              </Link>
            </li>
            <li>
              <Link
                href="/free-birthday-e-cards"
                className="font-display text-[var(--ll-pink-deep)] underline decoration-2 underline-offset-4"
              >
                Free birthday e-cards
              </Link>
            </li>
            <li>
              <Link
                href="/online-thank-you-cards"
                className="font-display text-[var(--ll-pink-deep)] underline decoration-2 underline-offset-4"
              >
                Online thank-you cards
              </Link>
            </li>
            <li>
              <Link
                href="/guides/how-to-write-a-letter"
                className="font-display text-[var(--ll-pink-deep)] underline decoration-2 underline-offset-4"
              >
                How to write a letter someone keeps
              </Link>
              <span className="mt-0.5 block text-base leading-7 text-[var(--ll-muted)]">
                One memory, one feeling, one wish.
              </span>
            </li>
            <li>
              <Link
                href="/guides/what-to-write"
                className="font-display text-[var(--ll-pink-deep)] underline decoration-2 underline-offset-4"
              >
                What to write when you don’t know what to say
              </Link>
              <span className="mt-0.5 block text-base leading-7 text-[var(--ll-muted)]">
                Birthdays, sorry, thank you, missing someone.
              </span>
            </li>
            <li>
              <Link
                href="/guides/how-to-sequence-a-mixtape"
                className="font-display text-[var(--ll-pink-deep)] underline decoration-2 underline-offset-4"
              >
                How to sequence a mixtape
              </Link>
              <span className="mt-0.5 block text-base leading-7 text-[var(--ll-muted)]">
                Opener, middle, closer, and a short dedication.
              </span>
            </li>
            <li>
              <Link
                href="/guides"
                className="font-display text-[var(--ll-pink-deep)] underline decoration-2 underline-offset-4"
              >
                All guides
              </Link>
              <span className="mt-0.5 block text-base leading-7 text-[var(--ll-muted)]">
                Including how sending actually works.
              </span>
            </li>
          </ul>
        </div>
      </section>

      <section className="grid gap-3 sm:gap-5 md:grid-cols-2">
        <DailyQuote />
        <CuteFact />
        <FortuneCookie />
        <VisitorCounter />
      </section>

      <TodaysMood />
      <Guestbook />
      <div className="flex justify-center">
        <Link href="/wall">
          <PixelButton variant="secondary" size="md" className="sm:!min-h-12 sm:!px-7 sm:!text-base">
            🧱 See shared peeks on The Wall
          </PixelButton>
        </Link>
      </div>
    </div>
  );
}
