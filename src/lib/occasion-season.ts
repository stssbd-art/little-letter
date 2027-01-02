import type { Occasion } from "@/types";

export type DatedOccasion =
  | "new-year"
  | "valentines-day"
  | "mothers-day"
  | "easter"
  | "fathers-day"
  | "halloween"
  | "christmas";

export type FeaturedOccasion = DatedOccasion;

const EVERGREEN: Occasion[] = [
  "birthday",
  "love",
  "friendship",
  "good-luck",
  "thinking-of-you",
  "thank-you",
  "congratulations",
  "sorry",
  "wedding",
  "graduation",
  "promotion",
];

function utcDate(year: number, month: number, day: number) {
  return new Date(Date.UTC(year, month - 1, day));
}

function ymd(date: Date) {
  return {
    year: date.getUTCFullYear(),
    month: date.getUTCMonth() + 1,
    day: date.getUTCDate(),
  };
}

function compareYmd(
  a: { year: number; month: number; day: number },
  b: { year: number; month: number; day: number }
) {
  if (a.year !== b.year) return a.year - b.year;
  if (a.month !== b.month) return a.month - b.month;
  return a.day - b.day;
}

/** Anonymous Gregorian algorithm — Easter Sunday. */
export function easterSunday(year: number): Date {
  const a = year % 19;
  const b = Math.floor(year / 100);
  const c = year % 100;
  const d = Math.floor(b / 4);
  const e = b % 4;
  const f = Math.floor((b + 8) / 25);
  const g = Math.floor((b - f + 1) / 3);
  const h = (19 * a + b - d - g + 15) % 30;
  const i = Math.floor(c / 4);
  const k = c % 4;
  const l = (32 + 2 * e + 2 * i - h - k) % 7;
  const m = Math.floor((a + 11 * h + 22 * l) / 451);
  const month = Math.floor((h + l - 7 * m + 114) / 31);
  const day = ((h + l - 7 * m + 114) % 31) + 1;
  return utcDate(year, month, day);
}

function addDays(date: Date, days: number) {
  return new Date(date.getTime() + days * 86_400_000);
}

/** UK Mothering Sunday — three weeks before Easter. */
export function ukMothersDay(year: number): Date {
  return addDays(easterSunday(year), -21);
}

/** UK Father's Day — third Sunday in June. */
export function ukFathersDay(year: number): Date {
  const june1 = utcDate(year, 6, 1);
  const weekday = june1.getUTCDay();
  const firstSunday = weekday === 0 ? 1 : 8 - weekday;
  return utcDate(year, 6, firstSunday + 14);
}

export function occasionDate(occasion: DatedOccasion, year: number): Date {
  switch (occasion) {
    case "new-year":
      return utcDate(year, 1, 1);
    case "valentines-day":
      return utcDate(year, 2, 14);
    case "mothers-day":
      return ukMothersDay(year);
    case "easter":
      return easterSunday(year);
    case "fathers-day":
      return ukFathersDay(year);
    case "halloween":
      return utcDate(year, 10, 31);
    case "christmas":
      return utcDate(year, 12, 25);
  }
}

const DATED: DatedOccasion[] = [
  "new-year",
  "valentines-day",
  "mothers-day",
  "easter",
  "fathers-day",
  "halloween",
  "christmas",
];

export function featuredOccasion(now = new Date()): FeaturedOccasion {
  const today = ymd(now);
  const candidates: { occasion: DatedOccasion; date: Date }[] = [];
  for (const year of [today.year, today.year + 1]) {
    for (const occasion of DATED) {
      candidates.push({ occasion, date: occasionDate(occasion, year) });
    }
  }
  candidates.sort((a, b) => a.date.getTime() - b.date.getTime());
  const next = candidates.find((item) => compareYmd(ymd(item.date), today) >= 0);
  return next?.occasion ?? "valentines-day";
}

export function isEvergreenOccasion(occasion: Occasion): boolean {
  return EVERGREEN.includes(occasion);
}

export function isOutOfSeason(occasion: Occasion, now = new Date()): boolean {
  const { year, month, day } = ymd(now);
  if (occasion === "christmas") {
    return !(month === 12 || (month === 11 && day >= 15));
  }
  if (occasion === "halloween") {
    return !(month === 10 || (month === 11 && day <= 2));
  }
  if (occasion === "new-year") {
    const inWindow =
      (month === 12 && day >= 26) || (month === 1 && day <= 15);
    return !inWindow;
  }
  if (occasion === "valentines-day") {
    return !(month === 1 || (month === 2 && day <= 16));
  }
  if (occasion === "mothers-day") {
    const start = ymd(addDays(ukMothersDay(year), -28));
    const end = ymd(addDays(ukMothersDay(year), 2));
    const today = { year, month, day };
    return compareYmd(today, start) < 0 || compareYmd(today, end) > 0;
  }
  if (occasion === "fathers-day") {
    const fathers = ukFathersDay(year);
    const start = ymd(addDays(fathers, -28));
    const end = ymd(addDays(fathers, 2));
    const today = { year, month, day };
    return compareYmd(today, start) < 0 || compareYmd(today, end) > 0;
  }
  return false;
}

export function featuredOccasionLabel(occasion: FeaturedOccasion): string {
  switch (occasion) {
    case "new-year":
      return "New Year";
    case "valentines-day":
      return "Valentine's Day";
    case "mothers-day":
      return "Mother's Day";
    case "easter":
      return "Easter";
    case "fathers-day":
      return "Father's Day";
    case "halloween":
      return "Halloween";
    case "christmas":
      return "Christmas";
  }
}

export function featuredOccasionHref(occasion: FeaturedOccasion): string {
  if (occasion === "easter") return "/easter";
  return `/${occasion}`;
}
