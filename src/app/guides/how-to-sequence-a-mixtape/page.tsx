import type { Metadata } from "next";
import Link from "next/link";
import { GuideArticle } from "@/components/guides/GuideArticle";
import { PixelButton } from "@/components/ui/PixelButton";
import { PixelWindow } from "@/components/ui/PixelWindow";
import { CONTENT_UPDATED } from "@/lib/content-updated";

export const metadata: Metadata = {
  title: "How to Sequence a Mixtape",
  description:
    "How to order songs on a personal mixtape: an opener, a middle, and a closer — plus a dedication that isn’t just a playlist title.",
  alternates: { canonical: "/guides/how-to-sequence-a-mixtape" },
  openGraph: {
    title: "How to sequence a mixtape",
    description:
      "Order songs so a short mix feels like a note, not a shuffle.",
    url: "/guides/how-to-sequence-a-mixtape",
    type: "article",
  },
};

export default function HowToSequenceAMixtapePage() {
  return (
    <GuideArticle
      title="How to sequence a mixtape"
      updated={CONTENT_UPDATED.guides}
      lede="A mixtape is a letter made of songs. The order matters as much as the tracks. Six songs in a thoughtful line feel personal. The same six on shuffle feel like a queue."
      sections={[
        {
          heading: "Decide the mood before you pick hits",
          paragraphs: [
            "Start with the feeling you want them to have in the first minute: comfort, a grin, a bit of longing, courage before a big day. Then choose songs that serve that feeling. A famous chorus is optional. A song you both already know is often better, because it carries a memory the audio alone can’t.",
            "Little Letter mixes are short on purpose. You don’t need a full album. One to six songs is enough if each one has a job.",
          ],
        },
        {
          heading: "Give the first song an easy door",
          paragraphs: [
            "The opener should be listenable immediately — a clear melody, a voice they won’t skip, nothing that takes two minutes to arrive. It can be soft. It shouldn’t be a test. If the first track is the deepest or saddest song you own, some people never reach the rest.",
            "A good opener says “this is for you” without announcing it. Their favourite artist, a song from a trip, or something you played in the car together all work.",
          ],
        },
        {
          heading: "Put the point in the middle",
          paragraphs: [
            "Track two or three is where the mix can get more specific: the song that was on when something happened, or the one whose lyric you actually mean. Don’t stack three ballads unless that is the whole gift. A brighter song between heavier ones keeps the tape from sagging.",
            "If you only have two songs, make the second one the one you’d be sad if they missed. People often remember the last thing they heard, so the closer should be intentional too.",
          ],
        },
        {
          heading: "End on a line you could say out loud",
          paragraphs: [
            "The last song is the sign-off. Choose something that leaves the feeling you want them to keep: warmth, hope, a joke, quiet. Avoid ending on a track that cuts off emotionally unless that unfinished feeling is the message.",
            "Then write a dedication in plain language. “Side A” is cute. “For the drive to your mum’s, and the song we always rewind” tells them how to listen. One or two sentences is plenty. You don’t need to explain every track.",
          ],
        },
        {
          heading: "Listen through once before you send",
          paragraphs: [
            "Play the mix in order, the way they will. If two songs feel like the same mood twice, swap one. If a track is only there because it is popular and not because it belongs to them, take it out. A shorter tape with a reason beats a longer one that wanders.",
            "On this site the songs play through YouTube, with a soft fade between tracks. The link in the email is the cassette. The dedication is the handwriting on the label.",
          ],
        },
      ]}
      footer={
        <PixelWindow title="make_one.txt" icon="📼">
          <p className="mb-4 text-left text-base leading-7 text-[var(--ll-ink)] sm:text-lg">
            Build it on the{" "}
            <Link href="/mixtape" className="underline underline-offset-2">
              mixtape page
            </Link>
            . Your first mix is free. If you want words as well as songs, the{" "}
            <Link
              href="/guides/how-to-write-a-letter"
              className="underline underline-offset-2"
            >
              letter guide
            </Link>{" "}
            uses the same idea: one true detail beats a generic pile.
          </p>
          <Link href="/mixtape">
            <PixelButton>Make a mixtape</PixelButton>
          </Link>
        </PixelWindow>
      }
    />
  );
}
