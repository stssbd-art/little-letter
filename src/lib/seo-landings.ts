import type { SeoLandingData } from "@/components/features/SeoLanding";

const relatedBase = [
  { href: "/cards", label: "All e-cards" },
  { href: "/create", label: "Write a letter" },
  { href: "/mixtape", label: "Send a mixtape" },
  { href: "/occasions", label: "Every occasion" },
];

export const SEO_LANDINGS: Record<string, SeoLandingData> = {
  "free-valentines-e-cards": {
    slug: "free-valentines-e-cards",
    emoji: "💝",
    title: "Free Valentine's E-Cards — Send Online",
    metaDescription:
      "Send a free Valentine's e-card online. Illustrated designs for romance, friendship, long-distance love and secret admirers. First card free, then £0.50.",
    h1: "Free Valentine's e-cards you can send today",
    tagline: "Pick a design, write a line only you would write, and email it.",
    intro:
      "Valentine's Day is 14 February. Little Letter lets you send an illustrated e-card by email — romantic, cute, funny, long-distance, Galentine's, or from a secret admirer. Your first e-card is free.",
    body: [
      "A good Valentine note is specific. Name the joke, the walk, or the way they make ordinary Tuesdays easier. The card carries the picture; your sentence carries the feeling.",
      "If you are far apart, say so plainly. Distance is easier to bear when someone names it and still chooses you.",
    ],
    bullets: [
      "Letters stay free if you would rather write a longer note.",
      "The first e-card is free, then each extra card is £0.50.",
      "They open an animated card on the website from the email link.",
    ],
    ctaHref: "/cards?occasion=valentines-day",
    ctaLabel: "💝 Browse Valentine's cards",
    related: [
      { href: "/valentines-day", label: "Valentine's Day wishes" },
      { href: "/love", label: "Love letters" },
      { href: "/friendship", label: "Friendship notes" },
      ...relatedBase,
    ],
  },
  "free-birthday-e-cards": {
    slug: "free-birthday-e-cards",
    emoji: "🎂",
    title: "Free Birthday E-Cards — Send Online",
    metaDescription:
      "Send a free birthday e-card online. Illustrated birthday designs, a personal wish, and email delivery. First card free, then £0.50. Letters are free.",
    h1: "Free birthday e-cards, sent by email",
    tagline: "Balloons, cake, cupcakes — then a wish that sounds like you.",
    intro:
      "Skip the scramble for a stamp. Choose an illustrated birthday card, write a short wish, and send it to their inbox. Your first e-card is free. A birthday letter is free every time.",
    body: [
      "The best birthday lines mention one real thing: a shared year, a brave try, or the cake they always pick. Generic cheer is easy to forget.",
      "You can send on the morning of the day, or write tonight and keep the preview until you are ready.",
    ],
    bullets: [
      "Browse birthday designs, then personalise the inside.",
      "First e-card free, then £0.50. Letters are free.",
      "They get an email with a button to open the animated card.",
    ],
    ctaHref: "/cards?occasion=birthday",
    ctaLabel: "🎂 Browse birthday cards",
    related: [
      { href: "/birthday", label: "Birthday wishes" },
      { href: "/congratulations", label: "Congratulations" },
      ...relatedBase,
    ],
  },
  "online-thank-you-cards": {
    slug: "online-thank-you-cards",
    emoji: "🌻",
    title: "Online Thank-You Cards — Send by Email",
    metaDescription:
      "Send an online thank-you card or free thank-you letter by email. Name what they did, then send a note they can keep.",
    h1: "Online thank-you cards that say what they did",
    tagline: "Gratitude lands better when it points at a real act.",
    intro:
      "A thank-you text disappears. An online thank-you card or letter gives the kindness a proper landing: what they did, what it changed, and that you noticed.",
    body: [
      "Use the sunflower card for a bright thank-you, or write a free letter if you need more room. Either way, skip “thanks for everything” if you can name the actual help.",
      "This works for gifts, favours, hosting, and the quiet support people rarely hear about.",
    ],
    bullets: [
      "Letters are free to send.",
      "The first e-card is free, then £0.50.",
      "Write it yourself, or start from a draft and edit every line.",
    ],
    ctaHref: "/cards?occasion=thank-you",
    ctaLabel: "🌻 Browse thank-you cards",
    related: [
      { href: "/thank-you", label: "Thank-you wishes" },
      { href: "/send-a-letter-online", label: "Send a letter online" },
      ...relatedBase,
    ],
  },
  "send-a-letter-online": {
    slug: "send-a-letter-online",
    emoji: "✉️",
    title: "Send a Letter Online — Free Email Letters",
    metaDescription:
      "Send a letter online for free. Write a personal email letter with Little Letter — birthdays, thank-yous, love notes, and just-because messages.",
    h1: "Send a letter online, free",
    tagline: "A personal email letter with a sealed-note feel.",
    intro:
      "Little Letter is for the message that deserves more than a chat bubble. Write a letter, preview the stationery, and send it by email. Letters are free.",
    body: [
      "You can write every word yourself. If you get stuck, describe the person and the occasion, then edit the draft until it sounds like you.",
      "Add a spoken voice note if you want them to hear you. The letter still arrives as a note they can read in their own time.",
    ],
    bullets: [
      "Letters are free to send.",
      "Your first e-card is free, then £0.50, if you want a picture on the front.",
      "Recipient and sender emails are required so the letter can be delivered.",
    ],
    ctaHref: "/create",
    ctaLabel: "✉️ Send one free now",
    related: [
      { href: "/guides/how-to-write-a-letter", label: "How to write a letter" },
      { href: "/guides/what-to-write", label: "What to write" },
      ...relatedBase,
    ],
  },
  easter: {
    slug: "easter",
    emoji: "🐣",
    title: "Send an Easter Card & Letter Online",
    metaDescription:
      "Send an Easter card or free letter online. A warm spring note by email for family and friends — letters are free.",
    h1: "Send an Easter card or letter online",
    tagline: "A spring note for the people you want at the table.",
    intro:
      "Easter is a good excuse for a short, kind letter: who you are thinking of, a shared meal, or a wish for a gentle weekend. Letters are free. You can also send an illustrated e-card.",
    body: [
      "Keep it personal rather than decorative. One memory from a past spring is warmer than a paragraph of seasonal words.",
      "If you cannot visit, a letter still arrives the same day.",
    ],
    bullets: [
      "Letters are free.",
      "First e-card free, then £0.50.",
      "Write a thinking-of-you or family note if Easter is not quite the word you want.",
    ],
    ctaHref: "/create?occasion=thinking-of-you",
    ctaLabel: "✉️ Write an Easter letter",
    related: [
      { href: "/mothers-day", label: "Mother's Day" },
      { href: "/thinking-of-you", label: "Thinking of you" },
      ...relatedBase,
    ],
  },
};

export const SEO_LANDING_LIST = Object.values(SEO_LANDINGS);

export function getSeoLanding(slug: string): SeoLandingData | null {
  return SEO_LANDINGS[slug] ?? null;
}
