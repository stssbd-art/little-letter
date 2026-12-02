/** Romantic favourites — verified playable YouTube embeds. */
export type MixTrack = {
  id: string;
  title: string;
  artist: string;
  year: string;
  youtubeId: string;
  mood?: "romantic" | "upbeat" | "soft";
};

/** Homepage player, for the season. The mixtape crate stays the usual list. */
export const CHRISTMAS_TRACKS: MixTrack[] = [
  {
    id: "all-i-want",
    title: "All I Want for Christmas Is You",
    artist: "Mariah Carey",
    year: "1994",
    mood: "upbeat",
    youtubeId: "yXQViqx6GMY",
  },
  {
    id: "last-christmas",
    title: "Last Christmas",
    artist: "Wham!",
    year: "1984",
    mood: "soft",
    youtubeId: "E8gmARGvPlI",
  },
  {
    id: "rockin-tree",
    title: "Rockin' Around the Christmas Tree",
    artist: "Brenda Lee",
    year: "1958",
    mood: "upbeat",
    youtubeId: "TFsZy9t-qDc",
  },
  {
    id: "wonderful-time",
    title: "It's the Most Wonderful Time of the Year",
    artist: "Andy Williams",
    year: "1963",
    mood: "upbeat",
    youtubeId: "cbZTfrhcamA",
  },
  {
    id: "let-it-snow",
    title: "Let It Snow",
    artist: "Dean Martin",
    year: "1959",
    mood: "soft",
    youtubeId: "mN7LW0Y00kE",
  },
  {
    id: "white-christmas",
    title: "White Christmas",
    artist: "Bing Crosby",
    year: "1947",
    mood: "soft",
    youtubeId: "IOkyBqGw2Wg",
  },
  {
    id: "feliz-navidad",
    title: "Feliz Navidad",
    artist: "José Feliciano",
    year: "1970",
    mood: "upbeat",
    youtubeId: "N8NcQzMQN_U",
  },
];

export const MIX_TRACKS: MixTrack[] = [
  {
    id: "alice",
    title: "Alice",
    artist: "Calema",
    year: "2024",
    mood: "romantic",
    youtubeId: "Fzl5kg8kV3c",
  },
  {
    id: "long-distance-love",
    title: "Long Distance Love",
    artist: "Coke Studio Bangla",
    year: "2025",
    mood: "romantic",
    youtubeId: "sqJ2QhjBQaw",
  },
  {
    id: "tomar-jonno",
    title: "Tomar Jonno (Nilche Tara)",
    artist: "Arnob",
    year: "2006",
    mood: "romantic",
    youtubeId: "Zv9PcTG7mAc",
  },
  {
    id: "truly-madly",
    title: "Truly Madly Deeply",
    artist: "Savage Garden",
    year: "1997",
    mood: "romantic",
    youtubeId: "WQnAxOQxQIU",
  },
  {
    id: "iris",
    title: "Iris",
    artist: "Goo Goo Dolls",
    year: "1998",
    mood: "romantic",
    youtubeId: "NdYWuo9OFAw",
  },
  {
    id: "kiss-from-a-rose",
    title: "Kiss From A Rose",
    artist: "Seal",
    year: "1994",
    mood: "romantic",
    youtubeId: "hDd2G_V1rzc",
  },
  {
    id: "my-heart-will-go-on",
    title: "My Heart Will Go On",
    artist: "Céline Dion",
    year: "1997",
    mood: "romantic",
    youtubeId: "9bFHsd3o1w0",
  },
  {
    id: "unbreak-my-heart",
    title: "Un-Break My Heart",
    artist: "Toni Braxton",
    year: "1996",
    mood: "romantic",
    youtubeId: "p2Rch6WvPJE",
  },
  {
    id: "always-love-you",
    title: "I Will Always Love You",
    artist: "Whitney Houston",
    year: "1992",
    mood: "romantic",
    youtubeId: "3JWTaaS7LdU",
  },
  {
    id: "everything-i-do",
    title: "(Everything I Do) I Do It for You",
    artist: "Bryan Adams",
    year: "1991",
    mood: "romantic",
    youtubeId: "Y0pdQU87dc8",
  },
  {
    id: "your-song",
    title: "Your Song",
    artist: "Elton John",
    year: "1970",
    mood: "romantic",
    youtubeId: "CrznwpD-2tk",
  },
  {
    id: "all-of-me",
    title: "All of Me",
    artist: "John Legend",
    year: "2013",
    mood: "romantic",
    youtubeId: "450p7goxZqg",
  },
  {
    id: "thinking-out-loud",
    title: "Thinking Out Loud",
    artist: "Ed Sheeran",
    year: "2014",
    mood: "romantic",
    youtubeId: "lp-EO5I60KA",
  },
  {
    id: "thousand-years",
    title: "A Thousand Years",
    artist: "Christina Perri",
    year: "2011",
    mood: "romantic",
    youtubeId: "rtOvBOTyX00",
  },
  {
    id: "just-the-way",
    title: "Just the Way You Are",
    artist: "Bruno Mars",
    year: "2010",
    mood: "romantic",
    youtubeId: "LjhCEhWiKXk",
  },
  {
    id: "know-love",
    title: "I Want to Know What Love Is",
    artist: "Foreigner",
    year: "1984",
    mood: "romantic",
    youtubeId: "r3Pr1_v7hsw",
  },
  {
    id: "chasing-cars",
    title: "Chasing Cars",
    artist: "Snow Patrol",
    year: "2006",
    mood: "soft",
    youtubeId: "GemKqzILV4w",
  },
  {
    id: "how-long",
    title: "How Long Will I Love You",
    artist: "Ellie Goulding",
    year: "2013",
    mood: "romantic",
    youtubeId: "an4ySOlsUMY",
  },
  {
    id: "runaway-aurora",
    title: "Runaway",
    artist: "AURORA",
    year: "2015",
    mood: "soft",
    youtubeId: "d_HlPboLRL8",
  },
];

export const MAX_MIXTAPE_TRACKS = 6;
export const MIN_MIXTAPE_TRACKS = 1;

export function youtubeTrackId(youtubeId: string) {
  return `yt:${youtubeId}`;
}

export function isCustomTrackId(id: string) {
  return id.startsWith("yt:");
}

export function parseYoutubeIdFromTrackId(id: string) {
  return id.startsWith("yt:") ? id.slice(3) : null;
}

export function isValidYoutubeId(id: string) {
  return /^[\w-]{6,20}$/.test(id);
}

export function getTracksByIds(ids: string[], extras?: MixTrack[]): MixTrack[] {
  const extraTracks = extras ?? [];
  return ids
    .map((id) => {
      const catalog = MIX_TRACKS.find((t) => t.id === id);
      if (catalog) return catalog;

      const extra = extraTracks.find(
        (t) => t.id === id || youtubeTrackId(t.youtubeId) === id
      );
      if (extra && isValidYoutubeId(extra.youtubeId)) {
        return {
          id: extra.id.startsWith("yt:") ? extra.id : youtubeTrackId(extra.youtubeId),
          title: extra.title,
          artist: extra.artist,
          year: extra.year || "",
          youtubeId: extra.youtubeId,
        };
      }

      const youtubeId = parseYoutubeIdFromTrackId(id);
      if (youtubeId && isValidYoutubeId(youtubeId)) {
        return {
          id,
          title: "YouTube song",
          artist: "YouTube",
          year: "",
          youtubeId,
        };
      }

      return undefined;
    })
    .filter((t): t is MixTrack => Boolean(t));
}

export function youtubeWatchUrl(youtubeId: string) {
  return `https://www.youtube.com/watch?v=${youtubeId}`;
}
