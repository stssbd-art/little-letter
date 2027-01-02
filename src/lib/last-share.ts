export const LAST_SHARE_KEY = "little-letter-last-share";

export type LastShare = {
  kind: "letter" | "card" | "mixtape";
  url: string;
  title: string;
  text: string;
};

export function saveLastShare(share: LastShare) {
  try {
    sessionStorage.setItem(LAST_SHARE_KEY, JSON.stringify(share));
  } catch {
    /* ignore */
  }
}

export function loadLastShare(): LastShare | null {
  try {
    const raw = sessionStorage.getItem(LAST_SHARE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as LastShare;
    if (!parsed?.url || !parsed.kind) return null;
    return parsed;
  } catch {
    return null;
  }
}
