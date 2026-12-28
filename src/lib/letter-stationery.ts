import type { MessageStyle, Occasion } from "@/types";

/**
 * Vintage letter stationery — paper, stamp & postmark.
 * Each look also carries a writing voice (merged Style + Stationery picker).
 * Envelope colour is always the classic cream/gold Little Letter look.
 */

/** Original cream & gold envelope — shared by every stationery option. */
export const CLASSIC_ENVELOPE = {
  envelopeBack: ["#fff6df", "#f6d58a", "#e4b05a"] as [string, string, string],
  envelopeFront: ["#f3cb72", "#d9a045"] as [string, string],
  envelopeFlap: ["#fff8e8", "#f0c96a"] as [string, string],
  envelopeStroke: "#8b5e34",
};
export type LetterStationeryId =
  | "classic-honey"
  | "cherry-blossom"
  | "art-deco-1920s"
  | "love-letter-1950s"
  | "strawberry-cloud"
  | "storybook"
  | "cottagecore"
  | "vintage-valentine"
  | "birthday-vintage"
  | "thank-you-friendship"
  | "childhood-nostalgia"
  | "moonlit-tea"
  | "halloween-lantern"
  | "halloween-ghost"
  | "halloween-bats"
  | "christmas-pine"
  | "christmas-snow"
  | "christmas-holly"
  | "christmas-cookie"
  | "christmas-santa"
  | "newyear-confetti"
  | "newyear-lantern"
  | "newyear-disco"
  | "midnight-rose"
  | "balloon-post"
  | "sorry-cloud"
  | "grad-scroll"
  | "dad-note"
  | "lucky-clover";

export type LetterStationeryDecor =
  | "none"
  | "blossom"
  | "deco"
  | "roses"
  | "berries"
  | "story"
  | "botanical"
  | "hearts"
  | "cake"
  | "birds"
  | "toys"
  | "moon"
  | "halloween"
  | "halloween-ghost"
  | "halloween-bats"
  | "christmas-pine"
  | "christmas-snow"
  | "christmas-holly"
  | "christmas-cookie"
  | "christmas-santa"
  | "newyear-confetti"
  | "newyear-lantern"
  | "newyear-disco"
  | "midnight-rose"
  | "balloon-post"
  | "sorry-cloud"
  | "grad-scroll"
  | "dad-note"
  | "lucky-clover";

/** Old picker IDs → current looks (saved drafts still open). */
const LEGACY_STATIONERY_IDS: Record<string, LetterStationeryId> = {
  "nostalgia-1970s": "strawberry-cloud",
  "christmas-vintage": "christmas-pine",
  "victorian-romance": "cherry-blossom",
};

export type LetterStationery = {
  id: LetterStationeryId;
  title: string;
  blurb: string;
  emoji: string;
  era: string;
  occasionHints: Occasion[];
  paperBg: string;
  paperBorder: string;
  ink: string;
  muted: string;
  /** Tailwind font utility already in the app */
  fontClass: "font-display" | "font-script" | "font-pixel";
  envelopeBack: [string, string, string];
  envelopeFront: [string, string];
  envelopeFlap: [string, string];
  envelopeStroke: string;
  sealEmoji: string;
  stampLabel: string;
  stampColors: { bg: string; ink: string; border: string };
  postmarkColor: string;
  decor: LetterStationeryDecor;
  /** Soft accent used in email theme merge */
  accent: string;
  /** Writing voice applied when this look is chosen (replaces separate Style picker) */
  writingStyle: MessageStyle;
};

export const LETTER_STATIONERY: LetterStationery[] = [
  {
    id: "classic-honey",
    title: "Classic Honey",
    blurb: "The original cream & gold Little Letter look",
    emoji: "💌",
    era: "Little Letter",
    occasionHints: [],
    paperBg: "#fffefb",
    paperBorder: "#cbb892",
    ink: "#3d2f22",
    muted: "#7a654f",
    fontClass: "font-display",
    ...CLASSIC_ENVELOPE,
    sealEmoji: "❤️",
    stampLabel: "70p",
    stampColors: { bg: "#fff8e8", ink: "#8b5e34", border: "#8b5e34" },
    postmarkColor: "rgba(139,94,52,0.55)",
    decor: "none",
    accent: "#8b5e34",
    writingStyle: "cute",
  },
  {
    id: "cherry-blossom",
    title: "Cherry Blossom",
    blurb: "Soft petals, spring air & a whisper of pink",
    emoji: "🌸",
    era: "Spring",
    occasionHints: ["love", "wedding", "valentines-day", "mothers-day", "thinking-of-you"],
    paperBg: "#fff8fb",
    paperBorder: "#e8a8b8",
    ink: "#4a3040",
    muted: "#9a7080",
    fontClass: "font-script",
    ...CLASSIC_ENVELOPE,
    sealEmoji: "💮",
    stampLabel: "春",
    stampColors: { bg: "#fff0f4", ink: "#c07088", border: "#c07088" },
    postmarkColor: "rgba(192,112,136,0.45)",
    decor: "blossom",
    accent: "#c07088",
    writingStyle: "romantic",
  },
  {
    id: "art-deco-1920s",
    title: "1920s Art Deco",
    blurb: "Geometric borders & glamorous muted gold",
    emoji: "🥂",
    era: "1920s",
    occasionHints: ["love", "congratulations", "wedding", "promotion"],
    paperBg: "#f4efe4",
    paperBorder: "#2a2a2a",
    ink: "#1a1a1a",
    muted: "#5a5a5a",
    fontClass: "font-pixel",
    ...CLASSIC_ENVELOPE,
    sealEmoji: "◆",
    stampLabel: "2d",
    stampColors: { bg: "#f4efe4", ink: "#2a2a2a", border: "#2a2a2a" },
    postmarkColor: "rgba(40,40,40,0.55)",
    decor: "deco",
    accent: "#8a7a40",
    writingStyle: "poetic",
  },
  {
    id: "love-letter-1950s",
    title: "1950s Love Letter",
    blurb: "Soft paper, tiny roses & authentic postmarks",
    emoji: "🌹",
    era: "1950s",
    occasionHints: ["love", "valentines-day", "thinking-of-you"],
    paperBg: "#fff8f4",
    paperBorder: "#d9899a",
    ink: "#4a3038",
    muted: "#8a5a66",
    fontClass: "font-script",
    ...CLASSIC_ENVELOPE,
    sealEmoji: "💋",
    stampLabel: "3¢",
    stampColors: { bg: "#fff5f2", ink: "#8a4050", border: "#8a4050" },
    postmarkColor: "rgba(120,50,60,0.5)",
    decor: "roses",
    accent: "#a34d62",
    writingStyle: "romantic",
  },
  {
    id: "strawberry-cloud",
    title: "Strawberry Cloud",
    blurb: "Puffy clouds, tiny berries & candy-pink daydreams",
    emoji: "🍓",
    era: "Daydream",
    occasionHints: ["friendship", "thinking-of-you", "thank-you", "birthday"],
    paperBg: "#fff6f8",
    paperBorder: "#e8a8b4",
    ink: "#5a3040",
    muted: "#9a6070",
    fontClass: "font-display",
    ...CLASSIC_ENVELOPE,
    sealEmoji: "☁️",
    stampLabel: "♡",
    stampColors: { bg: "#fff0f4", ink: "#c05068", border: "#c05068" },
    postmarkColor: "rgba(192,80,104,0.45)",
    decor: "berries",
    accent: "#d4687a",
    writingStyle: "cute",
  },
  {
    id: "storybook",
    title: "Storybook Sky",
    blurb: "Clouds, stars & once-upon-a-letter charm",
    emoji: "📖",
    era: "Storybook",
    occasionHints: ["birthday", "friendship", "thinking-of-you", "good-luck"],
    paperBg: "#fffaf0",
    paperBorder: "#7a9ab0",
    ink: "#3d3a50",
    muted: "#6a6880",
    fontClass: "font-display",
    ...CLASSIC_ENVELOPE,
    sealEmoji: "⭐",
    stampLabel: "5p",
    stampColors: { bg: "#f4f8fc", ink: "#405870", border: "#405870" },
    postmarkColor: "rgba(60,80,100,0.5)",
    decor: "story",
    accent: "#5070a0",
    writingStyle: "whimsical",
  },
  {
    id: "cottagecore",
    title: "Cottagecore",
    blurb: "Pressed flowers, kraft paper & butterflies",
    emoji: "🦋",
    era: "Cottage",
    occasionHints: ["thank-you", "friendship", "mothers-day", "thinking-of-you"],
    paperBg: "#f5ecd8",
    paperBorder: "#8a9a60",
    ink: "#3d3a28",
    muted: "#6a6848",
    fontClass: "font-script",
    ...CLASSIC_ENVELOPE,
    sealEmoji: "🌿",
    stampLabel: "4p",
    stampColors: { bg: "#f2f0e0", ink: "#4a5830", border: "#4a5830" },
    postmarkColor: "rgba(70,80,40,0.5)",
    decor: "botanical",
    accent: "#6a8040",
    writingStyle: "cute",
  },
  {
    id: "vintage-valentine",
    title: "Soft Valentine",
    blurb: "Hearts, ribbons & a blush of cream paper",
    emoji: "💘",
    era: "Valentine",
    occasionHints: ["valentines-day", "love"],
    paperBg: "#fff5f2",
    paperBorder: "#c04050",
    ink: "#4a2028",
    muted: "#8a4850",
    fontClass: "font-script",
    ...CLASSIC_ENVELOPE,
    sealEmoji: "💝",
    stampLabel: "♥",
    stampColors: { bg: "#fff5f2", ink: "#8a4050", border: "#8a4050" },
    postmarkColor: "rgba(140,30,40,0.5)",
    decor: "hearts",
    accent: "#c04050",
    writingStyle: "romantic",
  },
  {
    id: "birthday-vintage",
    title: "Party Cake",
    blurb: "Tiny cakes, balloons & sprinkle-day cheer",
    emoji: "🎂",
    era: "Party",
    occasionHints: ["birthday"],
    paperBg: "#fffaf0",
    paperBorder: "#e8a05a",
    ink: "#3d2f22",
    muted: "#8b5e34",
    fontClass: "font-display",
    ...CLASSIC_ENVELOPE,
    sealEmoji: "🎈",
    stampLabel: "HBD",
    stampColors: { bg: "#fff8e8", ink: "#8b5e34", border: "#8b5e34" },
    postmarkColor: "rgba(139,94,52,0.55)",
    decor: "cake",
    accent: "#b85c38",
    writingStyle: "funny",
  },
  {
    id: "thank-you-friendship",
    title: "Friendship Post",
    blurb: "Little birds, tiny envelopes & warm thank-yous",
    emoji: "🕊️",
    era: "Friendship",
    occasionHints: ["thank-you", "friendship", "thinking-of-you"],
    paperBg: "#f8faf2",
    paperBorder: "#a3b875",
    ink: "#3d2f22",
    muted: "#6f8a45",
    fontClass: "font-display",
    ...CLASSIC_ENVELOPE,
    sealEmoji: "🤝",
    stampLabel: "TY",
    stampColors: { bg: "#f4f8ec", ink: "#5a7038", border: "#5a7038" },
    postmarkColor: "rgba(90,110,50,0.5)",
    decor: "birds",
    accent: "#6f8a45",
    writingStyle: "encouraging",
  },
  {
    id: "childhood-nostalgia",
    title: "Teddy Starlight",
    blurb: "Teddy bears, tiny stars & soft playroom magic",
    emoji: "🧸",
    era: "Playroom",
    occasionHints: ["birthday", "friendship", "thinking-of-you", "good-luck"],
    paperBg: "#fff8f0",
    paperBorder: "#e8a878",
    ink: "#4a3828",
    muted: "#8a6848",
    fontClass: "font-display",
    ...CLASSIC_ENVELOPE,
    sealEmoji: "🌟",
    stampLabel: "PLAY",
    stampColors: { bg: "#fff6ec", ink: "#8a5030", border: "#8a5030" },
    postmarkColor: "rgba(130,80,40,0.5)",
    decor: "toys",
    accent: "#c07040",
    writingStyle: "whimsical",
  },
  {
    id: "moonlit-tea",
    title: "Moonlit Tea",
    blurb: "Warm tea, sleepy stars & a soft twilight glow",
    emoji: "🫖",
    era: "Twilight",
    occasionHints: ["thinking-of-you", "love", "friendship", "thank-you", "good-luck"],
    paperBg: "#f7f5fc",
    paperBorder: "#a8a4c8",
    ink: "#3a3858",
    muted: "#6e6a90",
    fontClass: "font-script",
    ...CLASSIC_ENVELOPE,
    sealEmoji: "🌙",
    stampLabel: "☾",
    stampColors: { bg: "#f0eef8", ink: "#5a5688", border: "#5a5688" },
    postmarkColor: "rgba(90,86,136,0.45)",
    decor: "moon",
    accent: "#6b6f9e",
    writingStyle: "whimsical",
  },
  {
    id: "halloween-lantern",
    title: "Pumpkin Night",
    blurb: "Lanterns, little ghosts & an orange moon",
    emoji: "🎃",
    era: "Halloween",
    occasionHints: ["halloween"],
    paperBg: "#fff6ea",
    paperBorder: "#e07a18",
    ink: "#3a2418",
    muted: "#8a5030",
    fontClass: "font-display",
    ...CLASSIC_ENVELOPE,
    sealEmoji: "🎃",
    stampLabel: "BOO",
    stampColors: { bg: "#fff1dc", ink: "#c45a12", border: "#c45a12" },
    postmarkColor: "rgba(196,90,18,0.5)",
    decor: "halloween",
    accent: "#e07a18",
    writingStyle: "whimsical",
  },
  {
    id: "halloween-ghost",
    title: "Ghost Post",
    blurb: "A pale moon, a friendly ghost & soft lilac paper",
    emoji: "👻",
    era: "Halloween",
    occasionHints: ["halloween"],
    paperBg: "#f8f4ff",
    paperBorder: "#b79ad4",
    ink: "#2e2438",
    muted: "#6a5880",
    fontClass: "font-script",
    ...CLASSIC_ENVELOPE,
    sealEmoji: "👻",
    stampLabel: "BOO",
    stampColors: { bg: "#f4ecff", ink: "#7a4ea8", border: "#7a4ea8" },
    postmarkColor: "rgba(122,78,168,0.45)",
    decor: "halloween-ghost",
    accent: "#7a4ea8",
    writingStyle: "cute",
  },
  {
    id: "halloween-bats",
    title: "Bat Moon",
    blurb: "A dark sky, an orange moon & little bats",
    emoji: "🦇",
    era: "Halloween",
    occasionHints: ["halloween"],
    paperBg: "#f7f1e8",
    paperBorder: "#3d2458",
    ink: "#241830",
    muted: "#5a4868",
    fontClass: "font-display",
    ...CLASSIC_ENVELOPE,
    sealEmoji: "🦇",
    stampLabel: "NIGHT",
    stampColors: { bg: "#2a1840", ink: "#ffb347", border: "#ffb347" },
    postmarkColor: "rgba(61,36,88,0.5)",
    decor: "halloween-bats",
    accent: "#e08a20",
    writingStyle: "whimsical",
  },
  {
    id: "christmas-pine",
    title: "Pine & Gold",
    blurb: "Evergreen branches, soft gold & winter light",
    emoji: "🎄",
    era: "Christmas",
    occasionHints: ["christmas"],
    paperBg: "#f7f3ea",
    paperBorder: "#2f6b4a",
    ink: "#243428",
    muted: "#5a6e5e",
    fontClass: "font-display",
    ...CLASSIC_ENVELOPE,
    sealEmoji: "🎄",
    stampLabel: "NOEL",
    stampColors: { bg: "#eef6f0", ink: "#2f6b4a", border: "#2f6b4a" },
    postmarkColor: "rgba(47,107,74,0.45)",
    decor: "christmas-pine",
    accent: "#2f6b4a",
    writingStyle: "whimsical",
  },
  {
    id: "christmas-snow",
    title: "Snowfall Post",
    blurb: "Icy blues, soft flakes & a quiet winter sky",
    emoji: "❄️",
    era: "Christmas",
    occasionHints: ["christmas"],
    paperBg: "#f4f8fc",
    paperBorder: "#7aa0c4",
    ink: "#243448",
    muted: "#5a7088",
    fontClass: "font-script",
    ...CLASSIC_ENVELOPE,
    sealEmoji: "❄️",
    stampLabel: "SNOW",
    stampColors: { bg: "#eef5fb", ink: "#4a6e90", border: "#4a6e90" },
    postmarkColor: "rgba(74,110,144,0.45)",
    decor: "christmas-snow",
    accent: "#4a6e90",
    writingStyle: "poetic",
  },
  {
    id: "christmas-holly",
    title: "Holly Berry",
    blurb: "Red berries, green leaves & merry ribbon",
    emoji: "❤️",
    era: "Christmas",
    occasionHints: ["christmas"],
    paperBg: "#fff5f2",
    paperBorder: "#c45a48",
    ink: "#3a2418",
    muted: "#8a5848",
    fontClass: "font-display",
    ...CLASSIC_ENVELOPE,
    sealEmoji: "🎀",
    stampLabel: "JOY",
    stampColors: { bg: "#fff0ec", ink: "#c45a48", border: "#c45a48" },
    postmarkColor: "rgba(196,90,72,0.45)",
    decor: "christmas-holly",
    accent: "#c45a48",
    writingStyle: "cute",
  },
  {
    id: "christmas-cookie",
    title: "Gingerbread Mail",
    blurb: "Warm spice, icing sugar & bakery cheer",
    emoji: "🍪",
    era: "Christmas",
    occasionHints: ["christmas"],
    paperBg: "#fff6ea",
    paperBorder: "#b87840",
    ink: "#3d2a18",
    muted: "#8a6040",
    fontClass: "font-script",
    ...CLASSIC_ENVELOPE,
    sealEmoji: "🍪",
    stampLabel: "BAKE",
    stampColors: { bg: "#fff1dc", ink: "#8b5e34", border: "#8b5e34" },
    postmarkColor: "rgba(139,94,52,0.45)",
    decor: "christmas-cookie",
    accent: "#b87840",
    writingStyle: "funny",
  },
  {
    id: "christmas-santa",
    title: "Santa's Desk",
    blurb: "Red velvet, soft snow & a jolly wink",
    emoji: "🎅",
    era: "Christmas",
    occasionHints: ["christmas"],
    paperBg: "#fff6f0",
    paperBorder: "#c45a48",
    ink: "#2a1810",
    muted: "#7a5040",
    fontClass: "font-display",
    ...CLASSIC_ENVELOPE,
    sealEmoji: "🎅",
    stampLabel: "HOHO",
    stampColors: { bg: "#fff0e8", ink: "#c45a48", border: "#c45a48" },
    postmarkColor: "rgba(196,90,72,0.45)",
    decor: "christmas-santa",
    accent: "#c45a48",
    writingStyle: "funny",
  },
  {
    id: "newyear-confetti",
    title: "Gold Confetti",
    blurb: "Cream paper, falling gold bits & a midnight cheer",
    emoji: "🎊",
    era: "New Year",
    occasionHints: ["new-year"],
    paperBg: "#fff8ee",
    paperBorder: "#d4a84a",
    ink: "#2a2418",
    muted: "#6b5a40",
    fontClass: "font-display",
    ...CLASSIC_ENVELOPE,
    sealEmoji: "🎊",
    stampLabel: "NYE",
    stampColors: { bg: "#fff4d8", ink: "#c48a28", border: "#d4a84a" },
    postmarkColor: "rgba(196,138,40,0.45)",
    decor: "newyear-confetti",
    accent: "#d4a84a",
    writingStyle: "cute",
  },
  {
    id: "newyear-lantern",
    title: "Lantern Post",
    blurb: "Warm peach paper with floating wish lanterns",
    emoji: "🏮",
    era: "New Year",
    occasionHints: ["new-year"],
    paperBg: "#fff6ea",
    paperBorder: "#e08a48",
    ink: "#2e2418",
    muted: "#6e5840",
    fontClass: "font-display",
    ...CLASSIC_ENVELOPE,
    sealEmoji: "🏮",
    stampLabel: "WISH",
    stampColors: { bg: "#fff0e0", ink: "#d47838", border: "#e08a48" },
    postmarkColor: "rgba(212,120,56,0.45)",
    decor: "newyear-lantern",
    accent: "#e08a48",
    writingStyle: "poetic",
  },
  {
    id: "newyear-disco",
    title: "Disco Sparkle",
    blurb: "Pale lilac paper, glitter dots & a tiny disco ball",
    emoji: "🪩",
    era: "New Year",
    occasionHints: ["new-year"],
    paperBg: "#fbf6ff",
    paperBorder: "#c070d0",
    ink: "#2c2038",
    muted: "#6a5078",
    fontClass: "font-display",
    ...CLASSIC_ENVELOPE,
    sealEmoji: "🪩",
    stampLabel: "POP",
    stampColors: { bg: "#f8eeff", ink: "#b050c8", border: "#c070d0" },
    postmarkColor: "rgba(176,80,200,0.4)",
    decor: "newyear-disco",
    accent: "#c070d0",
    writingStyle: "funny",
  },
  {
    id: "midnight-rose",
    title: "Midnight Rose",
    blurb: "Deep rose paper, a gold moon & a quiet love note",
    emoji: "🌹",
    era: "Midnight",
    occasionHints: ["love", "valentines-day", "new-year", "thinking-of-you"],
    paperBg: "#fff4f6",
    paperBorder: "#c05070",
    ink: "#3a2030",
    muted: "#8a5060",
    fontClass: "font-script",
    ...CLASSIC_ENVELOPE,
    sealEmoji: "💗",
    stampLabel: "LOVE",
    stampColors: { bg: "#fff0f4", ink: "#c05070", border: "#c05070" },
    postmarkColor: "rgba(192,80,112,0.45)",
    decor: "midnight-rose",
    accent: "#c05070",
    writingStyle: "romantic",
  },
  {
    id: "balloon-post",
    title: "Balloon Post",
    blurb: "Sky-blue paper, floating balloons & birthday wishes",
    emoji: "🎈",
    era: "Party",
    occasionHints: ["birthday", "congratulations"],
    paperBg: "#f4f9ff",
    paperBorder: "#6aa8e0",
    ink: "#243448",
    muted: "#5a7898",
    fontClass: "font-display",
    ...CLASSIC_ENVELOPE,
    sealEmoji: "🎈",
    stampLabel: "YAY",
    stampColors: { bg: "#eef6ff", ink: "#3d78b0", border: "#3d78b0" },
    postmarkColor: "rgba(61,120,176,0.45)",
    decor: "balloon-post",
    accent: "#4a90c8",
    writingStyle: "cute",
  },
  {
    id: "sorry-cloud",
    title: "Soft Sorry",
    blurb: "Pale cloud paper, a small dove & a gentle apology",
    emoji: "🕊️",
    era: "Sorry",
    occasionHints: ["sorry", "thinking-of-you"],
    paperBg: "#f7f8fb",
    paperBorder: "#9aa8c0",
    ink: "#2e3444",
    muted: "#6a7488",
    fontClass: "font-script",
    ...CLASSIC_ENVELOPE,
    sealEmoji: "🤍",
    stampLabel: "SORRY",
    stampColors: { bg: "#f2f4f8", ink: "#5a6880", border: "#5a6880" },
    postmarkColor: "rgba(90,104,128,0.45)",
    decor: "sorry-cloud",
    accent: "#6a7c98",
    writingStyle: "poetic",
  },
  {
    id: "grad-scroll",
    title: "Cap & Scroll",
    blurb: "Cream paper, a gold tassel & proud graduation cheer",
    emoji: "🎓",
    era: "Graduation",
    occasionHints: ["graduation", "congratulations", "promotion"],
    paperBg: "#fffaf0",
    paperBorder: "#c4a050",
    ink: "#2e2818",
    muted: "#7a6840",
    fontClass: "font-display",
    ...CLASSIC_ENVELOPE,
    sealEmoji: "🎓",
    stampLabel: "GRAD",
    stampColors: { bg: "#fff6dc", ink: "#8a7030", border: "#8a7030" },
    postmarkColor: "rgba(138,112,48,0.45)",
    decor: "grad-scroll",
    accent: "#b8923a",
    writingStyle: "encouraging",
  },
  {
    id: "dad-note",
    title: "Dad's Note",
    blurb: "Warm kraft paper, a little tie & a proud hello",
    emoji: "👔",
    era: "Family",
    occasionHints: ["fathers-day", "thank-you", "birthday"],
    paperBg: "#f6efe4",
    paperBorder: "#8a6848",
    ink: "#3a2c20",
    muted: "#7a6048",
    fontClass: "font-display",
    ...CLASSIC_ENVELOPE,
    sealEmoji: "👔",
    stampLabel: "DAD",
    stampColors: { bg: "#f4eadc", ink: "#6a4c34", border: "#6a4c34" },
    postmarkColor: "rgba(106,76,52,0.45)",
    decor: "dad-note",
    accent: "#8a6848",
    writingStyle: "funny",
  },
  {
    id: "lucky-clover",
    title: "Lucky Clover",
    blurb: "Fresh green paper, tiny clovers & good-luck wishes",
    emoji: "🍀",
    era: "Luck",
    occasionHints: ["good-luck", "promotion", "graduation"],
    paperBg: "#f4faf0",
    paperBorder: "#6a9a58",
    ink: "#243820",
    muted: "#5a7850",
    fontClass: "font-display",
    ...CLASSIC_ENVELOPE,
    sealEmoji: "🍀",
    stampLabel: "LUCK",
    stampColors: { bg: "#eef6e8", ink: "#3d6a38", border: "#3d6a38" },
    postmarkColor: "rgba(61,106,56,0.45)",
    decor: "lucky-clover",
    accent: "#4e8a48",
    writingStyle: "encouraging",
  },
];

const BY_ID = Object.fromEntries(
  LETTER_STATIONERY.map((s) => [s.id, s])
) as Record<LetterStationeryId, LetterStationery>;

export function isLetterStationeryId(value: string): boolean {
  return value in BY_ID || value in LEGACY_STATIONERY_IDS;
}

export function resolveLetterStationeryId(
  id: string | undefined | null
): LetterStationeryId {
  if (!id) return "classic-honey";
  if (id in LEGACY_STATIONERY_IDS) return LEGACY_STATIONERY_IDS[id]!;
  if (id in BY_ID) return id as LetterStationeryId;
  return "classic-honey";
}

export function getLetterStationery(
  id: string | undefined | null
): LetterStationery {
  const base = BY_ID[resolveLetterStationeryId(id)];
  /* Always keep the cream/gold envelope — themes only change paper & stamp. */
  return { ...base, ...CLASSIC_ENVELOPE };
}

/** Looks tagged for this occasion only. Classic honey if nothing is tagged. */
export function stationeryForOccasion(
  occasion: Occasion | undefined
): LetterStationery[] {
  const classic = BY_ID["classic-honey"];
  if (!occasion) return [classic];
  const matched = LETTER_STATIONERY.filter((s) =>
    s.occasionHints.includes(occasion)
  );
  return matched.length > 0 ? matched : [classic];
}

/** Writing voice bundled with a stationery look. */
export function writingStyleForStationery(
  id: string | undefined | null
): MessageStyle {
  return getLetterStationery(id).writingStyle;
}
