"use client";

import { motion } from "framer-motion";
import type { LetterStationery } from "@/lib/letter-stationery";
import { cn } from "@/lib/utils";

type Props = {
  stationery: LetterStationery;
  subject?: string;
  children: React.ReactNode;
  className?: string;
  showChrome?: boolean;
  compact?: boolean;
};

/** Bold vintage artwork — each decor reads as a different paper world. */
function StationeryArt({
  decor,
  accent,
  border,
  compact,
}: {
  decor: LetterStationery["decor"];
  accent: string;
  border: string;
  compact?: boolean;
}) {
  const size = compact ? "text-lg" : "text-2xl sm:text-3xl";

  if (decor === "none") {
    return (
      <div className="pointer-events-none absolute inset-0" aria-hidden>
        <div
          className="absolute inset-x-0 top-0 h-3"
          style={{
            background: `repeating-linear-gradient(90deg, ${accent} 0 10px, ${border} 10px 20px)`,
            opacity: 0.55,
          }}
        />
        <div
          className="absolute inset-x-0 bottom-0 h-3"
          style={{
            background: `repeating-linear-gradient(90deg, ${border} 0 10px, ${accent} 10px 20px)`,
            opacity: 0.55,
          }}
        />
        <span className={cn("absolute left-3 top-5 opacity-80", size)}>💌</span>
        <span className={cn("absolute right-3 top-5 opacity-80", size)}>✨</span>
        <span className={cn("absolute bottom-4 left-3 opacity-70", size)}>✦</span>
        <span className={cn("absolute bottom-4 right-3 opacity-70", size)}>✦</span>
      </div>
    );
  }

  if (decor === "blossom") {
    return (
      <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden>
        <div
          className="absolute inset-0 opacity-45"
          style={{
            backgroundImage: `radial-gradient(circle at 16% 18%, #ffe4ec 0 18px, transparent 19px),
              radial-gradient(circle at 84% 14%, #fff 0 14px, transparent 15px),
              radial-gradient(circle at 72% 62%, #ffe8f0 0 22px, transparent 23px),
              radial-gradient(circle at 28% 72%, #ffd6e4 0 12px, transparent 13px),
              radial-gradient(circle at 50% 40%, ${accent}22 0 40px, transparent 41px)`,
          }}
        />
        <span className={cn("absolute left-3 top-3", size)}>🌸</span>
        <span className={cn("absolute right-3 top-4", size)}>🌸</span>
        <span className={cn("absolute bottom-3 left-3", size)}>💮</span>
        <span className={cn("absolute bottom-4 right-3", size)}>✨</span>
        <span className="absolute left-[22%] top-[48%] text-3xl opacity-15 sm:text-4xl">✿</span>
        <span className="absolute right-[18%] top-[58%] text-2xl opacity-10">✿</span>
        <span className="absolute left-1/2 top-2 -translate-x-1/2 text-xs opacity-85 sm:text-sm">
          cherry blossom · soft spring
        </span>
      </div>
    );
  }

  if (decor === "deco") {
    return (
      <div className="pointer-events-none absolute inset-0" aria-hidden>
        <svg className="absolute inset-0 h-full w-full" preserveAspectRatio="none">
          <rect x="2%" y="2%" width="96%" height="96%" fill="none" stroke={border} strokeWidth="3" />
          <rect x="4%" y="4%" width="92%" height="92%" fill="none" stroke={accent} strokeWidth="1.5" />
          <polygon points="20,8 40,8 30,22" fill={accent} opacity="0.55" />
          <polygon points="60,8 80,8 70,22" fill={border} opacity="0.45" />
          <polygon points="20,92 40,92 30,78" fill={border} opacity="0.45" />
          <polygon points="60,92 80,92 70,78" fill={accent} opacity="0.55" />
          <line x1="8%" y1="50%" x2="92%" y2="50%" stroke={accent} strokeWidth="1" opacity="0.25" />
        </svg>
        <span className={cn("absolute left-3 top-6 opacity-90", size)}>◆</span>
        <span className={cn("absolute right-3 top-6 opacity-90", size)}>◆</span>
        <span className={cn("absolute bottom-5 left-3 opacity-80", size)}>◇</span>
        <span className={cn("absolute bottom-5 right-3 opacity-80", size)}>◇</span>
        <span className="absolute left-1/2 top-2 -translate-x-1/2 font-pixel text-[8px] tracking-widest opacity-80 sm:text-[9px]">
          1920 · ART DECO · GLAM
        </span>
      </div>
    );
  }

  if (decor === "roses") {
    return (
      <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden>
        <div
          className="absolute inset-0 opacity-40"
          style={{
            backgroundImage: `repeating-linear-gradient(transparent, transparent 26px, ${border}55 26px, ${border}55 27px)`,
          }}
        />
        <span className={cn("absolute -left-1 top-2 rotate-[-12deg]", size)}>🌹</span>
        <span className={cn("absolute -right-1 top-4 rotate-[14deg]", size)}>🌹</span>
        <span className={cn("absolute bottom-2 left-2 rotate-[8deg]", size)}>🥀</span>
        <span className={cn("absolute bottom-3 right-1 rotate-[-10deg]", size)}>💋</span>
        <span className="absolute left-[18%] top-[40%] text-4xl opacity-15 sm:text-5xl">♡</span>
        <span className="absolute right-[20%] top-[55%] text-3xl opacity-10">♡</span>
        <span className="absolute left-1/2 top-2 -translate-x-1/2 text-xs opacity-80 sm:text-sm">
          ♥ 1950s love letter ♥
        </span>
      </div>
    );
  }

  if (decor === "berries") {
    return (
      <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden>
        <div
          className="absolute inset-0 opacity-40"
          style={{
            backgroundImage: `radial-gradient(circle at 18% 22%, #ffe0e8 0 28px, transparent 29px),
              radial-gradient(circle at 82% 18%, #fff 0 22px, transparent 23px),
              radial-gradient(circle at 70% 70%, #ffe8ee 0 34px, transparent 35px),
              radial-gradient(circle at 25% 78%, #fff 0 20px, transparent 21px)`,
          }}
        />
        <span className={cn("absolute left-3 top-3", size)}>🍓</span>
        <span className={cn("absolute right-3 top-4", size)}>☁️</span>
        <span className={cn("absolute bottom-4 left-4", size)}>🌸</span>
        <span className={cn("absolute bottom-4 right-3", size)}>✨</span>
        <span className="absolute left-1/2 top-2 -translate-x-1/2 text-xs opacity-85 sm:text-sm">
          strawberry cloud mail
        </span>
      </div>
    );
  }

  if (decor === "story") {
    return (
      <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden>
        <div
          className="absolute inset-0"
          style={{
            backgroundImage: `repeating-linear-gradient(transparent, transparent 28px, ${border}66 28px, ${border}66 29px)`,
          }}
        />
        <div
          className="absolute bottom-0 top-0 w-1 left-[12%]"
          style={{ backgroundColor: `${accent}66` }}
        />
        <span className={cn("absolute right-3 top-3", size)}>☁️</span>
        <span className={cn("absolute right-10 top-8 text-lg opacity-80", size)}>⭐</span>
        <span className={cn("absolute left-3 bottom-4", size)}>🌙</span>
        <span className={cn("absolute right-4 bottom-5", size)}>📖</span>
        <span className="absolute left-1/2 top-2 -translate-x-1/2 text-xs opacity-75 sm:text-sm">
          Once upon a letter…
        </span>
      </div>
    );
  }

  if (decor === "botanical") {
    return (
      <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden>
        <svg className="absolute inset-0 h-full w-full opacity-50" viewBox="0 0 200 260" preserveAspectRatio="xMidYMid slice">
          <path d="M20 40 C40 20, 60 30, 50 60 C70 50, 80 70, 55 85" fill="none" stroke={accent} strokeWidth="2" />
          <path d="M180 50 C160 30, 140 40, 150 70 C130 60, 120 90, 155 100" fill="none" stroke={border} strokeWidth="2" />
          <ellipse cx="35" cy="55" rx="10" ry="16" fill={accent} opacity="0.35" transform="rotate(-30 35 55)" />
          <ellipse cx="165" cy="70" rx="11" ry="17" fill={border} opacity="0.3" transform="rotate(25 165 70)" />
          <ellipse cx="40" cy="200" rx="12" ry="18" fill={accent} opacity="0.28" transform="rotate(20 40 200)" />
          <ellipse cx="170" cy="210" rx="10" ry="15" fill={border} opacity="0.28" transform="rotate(-15 170 210)" />
        </svg>
        <span className={cn("absolute left-2 top-3", size)}>🦋</span>
        <span className={cn("absolute right-2 top-4", size)}>🌿</span>
        <span className={cn("absolute bottom-3 left-3", size)}>🌸</span>
        <span className={cn("absolute bottom-3 right-2", size)}>🍃</span>
        <span className="absolute left-1/2 top-2 -translate-x-1/2 text-xs opacity-80 sm:text-sm">
          pressed flowers · cottage
        </span>
      </div>
    );
  }

  if (decor === "hearts") {
    return (
      <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden>
        <div
          className="absolute inset-0 opacity-30"
          style={{
            backgroundImage: `radial-gradient(circle at 20% 25%, ${accent} 0 6px, transparent 7px),
              radial-gradient(circle at 55% 40%, ${accent} 0 8px, transparent 9px),
              radial-gradient(circle at 80% 22%, ${accent} 0 5px, transparent 6px),
              radial-gradient(circle at 30% 70%, ${accent} 0 7px, transparent 8px),
              radial-gradient(circle at 75% 75%, ${accent} 0 9px, transparent 10px)`,
          }}
        />
        <span className={cn("absolute left-2 top-2", size)}>💘</span>
        <span className={cn("absolute right-2 top-3", size)}>💝</span>
        <span className={cn("absolute bottom-3 left-3", size)}>♡</span>
        <span className={cn("absolute bottom-3 right-3", size)}>♥</span>
        <span className="absolute left-1/2 top-[42%] -translate-x-1/2 text-6xl opacity-10 sm:text-7xl">
          ♥
        </span>
        <span className="absolute left-1/2 top-2 -translate-x-1/2 text-xs opacity-85 sm:text-sm">
          be my valentine
        </span>
      </div>
    );
  }

  if (decor === "cake") {
    return (
      <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden>
        <div
          className="absolute inset-0"
          style={{
            backgroundImage: `radial-gradient(circle at 15% 20%, #f6d58a 0 5px, transparent 6px),
              radial-gradient(circle at 40% 12%, #e8b4a8 0 4px, transparent 5px),
              radial-gradient(circle at 70% 18%, #c5d4a0 0 5px, transparent 6px),
              radial-gradient(circle at 88% 35%, #f6d58a 0 4px, transparent 5px),
              radial-gradient(circle at 22% 60%, #e8b4a8 0 4px, transparent 5px),
              radial-gradient(circle at 60% 70%, #c5d4a0 0 5px, transparent 6px),
              radial-gradient(circle at 85% 80%, #f6d58a 0 4px, transparent 5px)`,
          }}
        />
        <span className={cn("absolute left-2 top-3", size)}>🎂</span>
        <span className={cn("absolute right-2 top-3", size)}>🎈</span>
        <span className={cn("absolute bottom-3 left-3", size)}>🎁</span>
        <span className={cn("absolute bottom-3 right-2", size)}>✨</span>
        <span className="absolute left-1/2 top-2 -translate-x-1/2 text-xs opacity-85 sm:text-sm">
          happy birthday · vintage card
        </span>
      </div>
    );
  }

  if (decor === "birds") {
    return (
      <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden>
        <div
          className="absolute inset-2 rounded-xl border-2 border-dashed opacity-50"
          style={{ borderColor: accent }}
        />
        <span className={cn("absolute left-3 top-3", size)}>🕊️</span>
        <span className={cn("absolute right-3 top-4", size)}>✉️</span>
        <span className={cn("absolute bottom-4 left-3", size)}>💌</span>
        <span className={cn("absolute bottom-4 right-3", size)}>🕊️</span>
        <span className="absolute left-1/2 top-2 -translate-x-1/2 text-xs opacity-80 sm:text-sm">
          thank you · friendship post
        </span>
      </div>
    );
  }

  if (decor === "toys") {
    return (
      <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden>
        <div
          className="absolute inset-0 opacity-25"
          style={{
            backgroundImage: `repeating-linear-gradient(45deg, ${accent}55 0 12px, transparent 12px 24px)`,
          }}
        />
        <span className={cn("absolute left-2 top-2", size)}>🧸</span>
        <span className={cn("absolute right-2 top-3", size)}>🏠</span>
        <span className={cn("absolute bottom-3 left-3", size)}>⭐</span>
        <span className={cn("absolute bottom-3 right-2", size)}>🌟</span>
        <span className="absolute left-1/2 top-2 -translate-x-1/2 text-xs opacity-85 sm:text-sm">
          teddy starlight
        </span>
      </div>
    );
  }

  if (decor === "moon") {
    return (
      <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden>
        <div
          className="absolute inset-0 opacity-50"
          style={{
            backgroundImage: `radial-gradient(circle at 78% 16%, #fff8d8 0 26px, transparent 28px),
              radial-gradient(circle at 18% 28%, #e8e4f8 0 14px, transparent 15px),
              radial-gradient(circle at 30% 72%, #ddd8f4 0 10px, transparent 11px),
              radial-gradient(circle at 70% 78%, #ebe6fa 0 12px, transparent 13px)`,
          }}
        />
        <span className={cn("absolute left-3 top-3", size)}>🫖</span>
        <span className={cn("absolute right-3 top-3", size)}>🌙</span>
        <span className={cn("absolute bottom-4 left-4", size)}>⭐</span>
        <span className={cn("absolute bottom-4 right-3", size)}>✨</span>
        <span className="absolute left-1/2 top-2 -translate-x-1/2 text-xs opacity-85 sm:text-sm">
          moonlit tea · soft twilight
        </span>
      </div>
    );
  }

  if (decor === "halloween") {
    return (
      <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden>
        <div
          className="absolute inset-0 opacity-55"
          style={{
            backgroundImage: `radial-gradient(circle at 78% 18%, #ffd27a 0 22px, transparent 24px),
              radial-gradient(circle at 18% 78%, #ffb347 0 16px, transparent 17px),
              radial-gradient(circle at 50% 40%, ${accent}22 0 48px, transparent 49px)`,
          }}
        />
        <span className={cn("absolute left-3 top-3", size)}>🎃</span>
        <span className={cn("absolute right-3 top-3", size)}>👻</span>
        <span className={cn("absolute bottom-4 left-4", size)}>🦇</span>
        <span className={cn("absolute bottom-4 right-3", size)}>🍬</span>
        <span className="absolute left-1/2 top-2 -translate-x-1/2 text-xs opacity-85 sm:text-sm">
          pumpkin night · happy halloween
        </span>
      </div>
    );
  }

  if (decor === "halloween-ghost") {
    return (
      <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden>
        <div
          className="absolute inset-0 opacity-50"
          style={{
            backgroundImage: `radial-gradient(circle at 78% 16%, #fff 0 20px, transparent 22px),
              radial-gradient(circle at 20% 70%, ${accent}33 0 28px, transparent 29px)`,
          }}
        />
        <span className={cn("absolute left-3 top-3", size)}>👻</span>
        <span className={cn("absolute right-3 top-3", size)}>🌙</span>
        <span className={cn("absolute bottom-4 left-4", size)}>💜</span>
        <span className={cn("absolute bottom-4 right-3", size)}>⭐</span>
        <span className="absolute left-1/2 top-2 -translate-x-1/2 text-xs opacity-85 sm:text-sm">
          ghost post · a gentle boo
        </span>
      </div>
    );
  }

  if (decor === "halloween-bats") {
    return (
      <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden>
        <div
          className="absolute inset-0 opacity-45"
          style={{
            backgroundImage: `radial-gradient(circle at 80% 18%, #ffb347 0 22px, transparent 24px),
              linear-gradient(180deg, #2a1840 0%, transparent 42%)`,
          }}
        />
        <span className={cn("absolute left-3 top-3", size)}>🦇</span>
        <span className={cn("absolute right-3 top-3", size)}>🌙</span>
        <span className={cn("absolute bottom-4 left-4", size)}>🎃</span>
        <span className={cn("absolute bottom-4 right-3", size)}>🦇</span>
        <span className="absolute left-1/2 top-2 -translate-x-1/2 text-xs opacity-85 sm:text-sm">
          bat moon · under the night
        </span>
      </div>
    );
  }

  if (decor === "christmas-pine") {
    return (
      <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden>
        <PaperDrift />
        <div
          className="absolute inset-0 opacity-50"
          style={{
            backgroundImage: `radial-gradient(circle at 78% 16%, #ffe7a8 0 22px, transparent 24px),
              radial-gradient(circle at 18% 72%, ${accent}33 0 30px, transparent 31px)`,
          }}
        />
        <span className={cn("absolute left-3 top-3", size)}>🎄</span>
        <span className={cn("absolute right-3 top-3", size)}>⭐</span>
        <span className={cn("absolute bottom-4 left-4", size)}>🎁</span>
        <span className={cn("absolute bottom-4 right-3", size)}>✨</span>
        <span className="absolute left-1/2 top-2 -translate-x-1/2 text-xs opacity-85 sm:text-sm">
          pine & gold · merry christmas
        </span>
      </div>
    );
  }

  if (decor === "christmas-snow") {
    return (
      <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden>
        <PaperDrift />
        <div
          className="absolute inset-0 opacity-55"
          style={{
            backgroundImage: `radial-gradient(circle at 20% 22%, #fff 0 5px, transparent 6px),
              radial-gradient(circle at 70% 18%, #fff 0 4px, transparent 5px),
              radial-gradient(circle at 48% 58%, #fff 0 3px, transparent 4px),
              radial-gradient(circle at 82% 70%, #fff 0 5px, transparent 6px)`,
          }}
        />
        <span className={cn("absolute left-3 top-3", size)}>❄️</span>
        <span className={cn("absolute right-3 top-3", size)}>🌨️</span>
        <span className={cn("absolute bottom-4 left-4", size)}>⛄</span>
        <span className={cn("absolute bottom-4 right-3", size)}>✨</span>
        <span className="absolute left-1/2 top-2 -translate-x-1/2 text-xs opacity-85 sm:text-sm">
          snowfall post · soft winter
        </span>
      </div>
    );
  }

  if (decor === "christmas-holly") {
    return (
      <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden>
        <PaperDrift />
        <div
          className="absolute inset-0 opacity-45"
          style={{
            backgroundImage: `radial-gradient(circle at 22% 24%, #c45a48 0 6px, transparent 7px),
              radial-gradient(circle at 78% 20%, #2f6b4a 0 10px, transparent 11px),
              radial-gradient(circle at 70% 72%, #c45a48 0 5px, transparent 6px)`,
          }}
        />
        <span className={cn("absolute left-3 top-3", size)}>❤️</span>
        <span className={cn("absolute right-3 top-3", size)}>🌿</span>
        <span className={cn("absolute bottom-4 left-4", size)}>🎀</span>
        <span className={cn("absolute bottom-4 right-3", size)}>✨</span>
        <span className="absolute left-1/2 top-2 -translate-x-1/2 text-xs opacity-85 sm:text-sm">
          holly berry · merry & bright
        </span>
      </div>
    );
  }

  if (decor === "christmas-cookie") {
    return (
      <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden>
        <PaperDrift />
        <div
          className="absolute inset-0 opacity-45"
          style={{
            backgroundImage: `radial-gradient(circle at 24% 28%, #f0c98a 0 18px, transparent 19px),
              radial-gradient(circle at 78% 22%, #fff 0 10px, transparent 11px),
              radial-gradient(circle at 68% 70%, #e8b86d 0 16px, transparent 17px)`,
          }}
        />
        <span className={cn("absolute left-3 top-3", size)}>🍪</span>
        <span className={cn("absolute right-3 top-3", size)}>🥛</span>
        <span className={cn("absolute bottom-4 left-4", size)}>🍬</span>
        <span className={cn("absolute bottom-4 right-3", size)}>✨</span>
        <span className="absolute left-1/2 top-2 -translate-x-1/2 text-xs opacity-85 sm:text-sm">
          gingerbread mail · warm spice
        </span>
      </div>
    );
  }

  if (decor === "christmas-santa") {
    return (
      <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden>
        <PaperDrift />
        <div
          className="absolute inset-0 opacity-50"
          style={{
            backgroundImage: `radial-gradient(circle at 78% 18%, #ffe7a8 0 20px, transparent 22px),
              radial-gradient(circle at 20% 70%, #c45a4833 0 28px, transparent 29px),
              radial-gradient(circle at 72% 68%, #fff 0 6px, transparent 7px)`,
          }}
        />
        <span className={cn("absolute left-3 top-3", size)}>🎅</span>
        <span className={cn("absolute right-3 top-3", size)}>🎁</span>
        <span className={cn("absolute bottom-4 left-4", size)}>❄️</span>
        <span className={cn("absolute bottom-4 right-3", size)}>✨</span>
        <span className="absolute left-1/2 top-2 -translate-x-1/2 text-xs opacity-85 sm:text-sm">
          santa&apos;s desk · ho ho ho
        </span>
      </div>
    );
  }

  if (decor === "newyear-confetti") {
    return (
      <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden>
        <PaperSparkle colors={["#d4a84a", "#ffe7a8", "#e8b04a", "#fff6df"]} glyphs={["✦", "·", "✧", "★"]} />
        <div
          className="absolute inset-0 opacity-45"
          style={{
            backgroundImage: `radial-gradient(circle at 18% 22%, #ffe7a8 0 16px, transparent 17px),
              radial-gradient(circle at 82% 18%, #fff 0 10px, transparent 11px),
              radial-gradient(circle at 70% 72%, #d4a84a33 0 22px, transparent 23px)`,
          }}
        />
        <span className={cn("absolute left-3 top-3", size)}>🎊</span>
        <span className={cn("absolute right-3 top-3", size)}>✨</span>
        <span className={cn("absolute bottom-4 left-4", size)}>🥂</span>
        <span className={cn("absolute bottom-4 right-3", size)}>⭐</span>
        <span className="absolute left-1/2 top-2 -translate-x-1/2 text-xs opacity-85 sm:text-sm">
          gold confetti · happy new year
        </span>
      </div>
    );
  }

  if (decor === "newyear-lantern") {
    return (
      <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden>
        <PaperSparkle colors={["#e08a48", "#ffd070", "#ffb060", "#fff0d0"]} glyphs={["🏮", "·", "✦", "✧"]} />
        <div
          className="absolute inset-0 opacity-45"
          style={{
            backgroundImage: `radial-gradient(circle at 22% 24%, #ffd0a0 0 18px, transparent 19px),
              radial-gradient(circle at 78% 20%, #fff4d8 0 12px, transparent 13px),
              radial-gradient(circle at 68% 70%, #e08a4833 0 24px, transparent 25px)`,
          }}
        />
        <span className={cn("absolute left-3 top-3", size)}>🏮</span>
        <span className={cn("absolute right-3 top-3", size)}>🌙</span>
        <span className={cn("absolute bottom-4 left-4", size)}>✨</span>
        <span className={cn("absolute bottom-4 right-3", size)}>🦊</span>
        <span className="absolute left-1/2 top-2 -translate-x-1/2 text-xs opacity-85 sm:text-sm">
          lantern post · make a wish
        </span>
      </div>
    );
  }

  if (decor === "newyear-disco") {
    return (
      <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden>
        <PaperSparkle colors={["#c070d0", "#ff8ad4", "#7ec8ff", "#ffe7a8"]} glyphs={["✦", "✧", "·", "★"]} />
        <div
          className="absolute inset-0 opacity-40"
          style={{
            backgroundImage: `radial-gradient(circle at 20% 22%, #f0d8ff 0 16px, transparent 17px),
              radial-gradient(circle at 80% 18%, #fff 0 10px, transparent 11px),
              radial-gradient(circle at 72% 70%, #c070d033 0 22px, transparent 23px)`,
          }}
        />
        <span className={cn("absolute left-3 top-3", size)}>🪩</span>
        <span className={cn("absolute right-3 top-3", size)}>⭐</span>
        <span className={cn("absolute bottom-4 left-4", size)}>💖</span>
        <span className={cn("absolute bottom-4 right-3", size)}>✨</span>
        <span className="absolute left-1/2 top-2 -translate-x-1/2 text-xs opacity-85 sm:text-sm">
          disco sparkle · dance it in
        </span>
      </div>
    );
  }

  if (decor === "midnight-rose") {
    return (
      <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden>
        <div
          className="absolute inset-0 opacity-45"
          style={{
            backgroundImage: `radial-gradient(circle at 78% 16%, #ffe7a8 0 22px, transparent 24px),
              radial-gradient(circle at 18% 24%, #ffd0dc 0 16px, transparent 17px),
              radial-gradient(circle at 70% 72%, #c0507033 0 26px, transparent 27px)`,
          }}
        />
        <span className={cn("absolute left-3 top-3", size)}>🌹</span>
        <span className={cn("absolute right-3 top-3", size)}>🌙</span>
        <span className={cn("absolute bottom-4 left-4", size)}>💗</span>
        <span className={cn("absolute bottom-4 right-3", size)}>✨</span>
        <span className="absolute left-1/2 top-2 -translate-x-1/2 text-xs opacity-85 sm:text-sm">
          midnight rose · a quiet love note
        </span>
      </div>
    );
  }

  if (decor === "balloon-post") {
    return (
      <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden>
        <div
          className="absolute inset-0 opacity-45"
          style={{
            backgroundImage: `radial-gradient(circle at 20% 22%, #c8e4ff 0 20px, transparent 21px),
              radial-gradient(circle at 80% 18%, #fff 0 12px, transparent 13px),
              radial-gradient(circle at 68% 70%, #6aa8e033 0 24px, transparent 25px)`,
          }}
        />
        <span className={cn("absolute left-3 top-3", size)}>🎈</span>
        <span className={cn("absolute right-3 top-3", size)}>🎉</span>
        <span className={cn("absolute bottom-4 left-4", size)}>🎂</span>
        <span className={cn("absolute bottom-4 right-3", size)}>✨</span>
        <span className="absolute left-1/2 top-2 -translate-x-1/2 text-xs opacity-85 sm:text-sm">
          balloon post · birthday wishes
        </span>
      </div>
    );
  }

  if (decor === "sorry-cloud") {
    return (
      <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden>
        <div
          className="absolute inset-0 opacity-45"
          style={{
            backgroundImage: `radial-gradient(circle at 22% 24%, #fff 0 22px, transparent 23px),
              radial-gradient(circle at 78% 18%, #e8eef8 0 16px, transparent 17px),
              radial-gradient(circle at 64% 72%, #9aa8c033 0 26px, transparent 27px)`,
          }}
        />
        <span className={cn("absolute left-3 top-3", size)}>🕊️</span>
        <span className={cn("absolute right-3 top-3", size)}>☁️</span>
        <span className={cn("absolute bottom-4 left-4", size)}>🤍</span>
        <span className={cn("absolute bottom-4 right-3", size)}>🌿</span>
        <span className="absolute left-1/2 top-2 -translate-x-1/2 text-xs opacity-85 sm:text-sm">
          soft sorry · a gentle note
        </span>
      </div>
    );
  }

  if (decor === "grad-scroll") {
    return (
      <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden>
        <div
          className="absolute inset-0 opacity-45"
          style={{
            backgroundImage: `radial-gradient(circle at 20% 22%, #ffe7a8 0 18px, transparent 19px),
              radial-gradient(circle at 80% 18%, #fff 0 10px, transparent 11px),
              radial-gradient(circle at 70% 72%, #c4a05033 0 24px, transparent 25px)`,
          }}
        />
        <span className={cn("absolute left-3 top-3", size)}>🎓</span>
        <span className={cn("absolute right-3 top-3", size)}>📜</span>
        <span className={cn("absolute bottom-4 left-4", size)}>⭐</span>
        <span className={cn("absolute bottom-4 right-3", size)}>✨</span>
        <span className="absolute left-1/2 top-2 -translate-x-1/2 text-xs opacity-85 sm:text-sm">
          cap & scroll · well done
        </span>
      </div>
    );
  }

  if (decor === "dad-note") {
    return (
      <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden>
        <div
          className="absolute inset-0 opacity-40"
          style={{
            backgroundImage: `radial-gradient(circle at 18% 22%, #e8d4b8 0 18px, transparent 19px),
              radial-gradient(circle at 82% 20%, #fff6ea 0 12px, transparent 13px),
              radial-gradient(circle at 68% 70%, #8a684833 0 24px, transparent 25px)`,
          }}
        />
        <span className={cn("absolute left-3 top-3", size)}>👔</span>
        <span className={cn("absolute right-3 top-3", size)}>☕</span>
        <span className={cn("absolute bottom-4 left-4", size)}>🛠️</span>
        <span className={cn("absolute bottom-4 right-3", size)}>⭐</span>
        <span className="absolute left-1/2 top-2 -translate-x-1/2 text-xs opacity-85 sm:text-sm">
          dad&apos;s note · proud of you
        </span>
      </div>
    );
  }

  if (decor === "lucky-clover") {
    return (
      <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden>
        <div
          className="absolute inset-0 opacity-45"
          style={{
            backgroundImage: `radial-gradient(circle at 20% 22%, #d8f0c8 0 18px, transparent 19px),
              radial-gradient(circle at 80% 18%, #fff 0 10px, transparent 11px),
              radial-gradient(circle at 70% 72%, #6a9a5833 0 24px, transparent 25px)`,
          }}
        />
        <span className={cn("absolute left-3 top-3", size)}>🍀</span>
        <span className={cn("absolute right-3 top-3", size)}>✨</span>
        <span className={cn("absolute bottom-4 left-4", size)}>🌟</span>
        <span className={cn("absolute bottom-4 right-3", size)}>🍃</span>
        <span className="absolute left-1/2 top-2 -translate-x-1/2 text-xs opacity-85 sm:text-sm">
          lucky clover · good luck
        </span>
      </div>
    );
  }

  return null;
}

function PaperDrift() {
  return (
    <>
      {Array.from({ length: 9 }, (_, i) => (
        <motion.span
          key={i}
          className="absolute leading-none text-white drop-shadow-sm"
          style={{ left: `${6 + i * 10}%`, top: -8, fontSize: i % 3 === 0 ? 14 : 9 }}
          animate={{
            y: [0, 420],
            x: [0, i % 2 === 0 ? 10 : -8],
            opacity: [0, 0.85, 0.15],
            rotate: [0, i % 2 === 0 ? 80 : -70],
          }}
          transition={{
            duration: 6 + (i % 4),
            repeat: Infinity,
            ease: "linear",
            delay: i * 0.45,
          }}
        >
          {i % 4 === 0 ? "❄" : "·"}
        </motion.span>
      ))}
    </>
  );
}

function PaperSparkle({
  colors,
  glyphs,
}: {
  colors: string[];
  glyphs: string[];
}) {
  return (
    <>
      {Array.from({ length: 10 }, (_, i) => (
        <motion.span
          key={i}
          className="absolute leading-none drop-shadow-sm"
          style={{
            left: `${5 + i * 9}%`,
            top: -8,
            fontSize: i % 3 === 0 ? 13 : 9,
            color: colors[i % colors.length],
          }}
          animate={{
            y: [0, 420],
            x: [0, i % 2 === 0 ? 12 : -10],
            opacity: [0, 0.9, 0.12],
            rotate: [0, i % 2 === 0 ? 90 : -80],
          }}
          transition={{
            duration: 5.4 + (i % 4),
            repeat: Infinity,
            ease: "linear",
            delay: i * 0.4,
          }}
        >
          {glyphs[i % glyphs.length]}
        </motion.span>
      ))}
    </>
  );
}

function paperWash(stationery: LetterStationery): string {
  const a = stationery.accent;
  switch (stationery.decor) {
    case "blossom":
      return `radial-gradient(ellipse at 50% 0%, ${a}28, transparent 55%), linear-gradient(180deg, #fff8fb, #ffe8f0 45%, #fff6fa)`;
    case "deco":
      return `linear-gradient(135deg, #f4efe4 0%, #e8dfc8 50%, #f0e8d4 100%)`;
    case "roses":
      return `linear-gradient(180deg, #fff5f2, #ffe8e4 40%, #fff8f6)`;
    case "berries":
      return `linear-gradient(180deg, #fff6f8, #ffe8ee 45%, #fff8fa)`;
    case "story":
      return `linear-gradient(180deg, #f8fbff, #eef4fa 50%, #f7fafc)`;
    case "botanical":
      return `linear-gradient(160deg, #f5ecd8, #e8f0d8 40%, #f2ead8)`;
    case "hearts":
      return `radial-gradient(circle at 80% 10%, ${a}44, transparent 40%), linear-gradient(180deg, #fff0f3, #ffe4ea)`;
    case "cake":
      return `linear-gradient(180deg, #fffaf0, #fff3dc 50%, #fff8ec)`;
    case "birds":
      return `linear-gradient(180deg, #f8faf2, #eef4e4 50%, #f5f8ee)`;
    case "toys":
      return `linear-gradient(180deg, #fff8f0, #ffe8d4 45%, #fff4e8)`;
    case "moon":
      return `linear-gradient(180deg, #f7f5fc, #ebe8f8 45%, #f5f3fa)`;
    case "halloween":
      return `linear-gradient(180deg, #fff6ea, #ffe0b8 42%, #fff1dc)`;
    case "halloween-ghost":
      return `linear-gradient(180deg, #f8f4ff, #efe6fa 45%, #f7f2ff)`;
    case "halloween-bats":
      return `linear-gradient(180deg, #2a1840 0%, #f7f1e8 38%, #fff6ea)`;
    case "christmas-pine":
      return `linear-gradient(180deg, #f7f3ea, #e8f0e4 45%, #f7f3ea)`;
    case "christmas-snow":
      return `linear-gradient(180deg, #f4f8fc, #e8f0f8 45%, #f7fafc)`;
    case "christmas-holly":
      return `linear-gradient(180deg, #fff5f2, #ffe8e4 42%, #fff8f6)`;
    case "christmas-cookie":
      return `linear-gradient(180deg, #fff6ea, #ffe8c8 45%, #fff3dc)`;
    case "christmas-santa":
      return `linear-gradient(180deg, #fff6f0, #ffe8dc 42%, #fff4e8)`;
    case "newyear-confetti":
      return `linear-gradient(180deg, #fff8ee, #ffe8b8 42%, #fff6e0)`;
    case "newyear-lantern":
      return `linear-gradient(180deg, #fff6ea, #ffe0c0 42%, #fff4e4)`;
    case "newyear-disco":
      return `linear-gradient(180deg, #fbf6ff, #f0e0fa 42%, #fff4fc)`;
    case "midnight-rose":
      return `linear-gradient(180deg, #fff4f6, #ffdce6 42%, #fff6f8)`;
    case "balloon-post":
      return `linear-gradient(180deg, #f4f9ff, #dcecff 42%, #f7fbff)`;
    case "sorry-cloud":
      return `linear-gradient(180deg, #f7f8fb, #e8eef6 42%, #f8f9fc)`;
    case "grad-scroll":
      return `linear-gradient(180deg, #fffaf0, #ffe8b8 42%, #fff8e8)`;
    case "dad-note":
      return `linear-gradient(180deg, #f6efe4, #eadcc8 42%, #f8f2e8)`;
    case "lucky-clover":
      return `linear-gradient(180deg, #f4faf0, #dcefd4 42%, #f6fbf2)`;
    default:
      return `linear-gradient(180deg, ${stationery.paperBg}, #fff6df 55%, ${stationery.paperBg})`;
  }
}

export function StationeryPaper({
  stationery,
  subject,
  children,
  className,
  showChrome = true,
  compact = false,
}: Props) {
  const topPad = compact ? "pt-12 sm:pt-14" : "pt-14 sm:pt-16";
  const sidePad = compact
    ? "px-4 pb-4 sm:px-6 lg:px-8"
    : "px-4 pb-5 sm:px-8 lg:px-10 lg:pb-8";

  return (
    <div
      className={cn(
        "relative overflow-hidden rounded-2xl border-[3px] shadow-[6px_8px_0_rgba(61,47,34,0.16)]",
        stationery.fontClass,
        className
      )}
      style={{
        backgroundColor: stationery.paperBg,
        borderColor: stationery.paperBorder,
        color: stationery.ink,
        backgroundImage: paperWash(stationery),
      }}
    >
      <StationeryArt
        decor={stationery.decor}
        accent={stationery.accent}
        border={stationery.paperBorder}
        compact={compact}
      />

      {showChrome ? (
        <p
          className={cn(
            "relative z-[2] px-5 text-center text-xs sm:px-8",
            compact ? "mt-8" : "mt-10"
          )}
          style={{ color: stationery.muted }}
        >
          <span style={{ color: stationery.accent }}>
            {stationery.emoji} {stationery.title}
          </span>
          {" · "}
          {stationery.era}
        </p>
      ) : null}

      <div
        className={cn(
          "relative z-[2]",
          sidePad,
          showChrome ? (compact ? "pt-3" : "pt-4") : topPad
        )}
      >
        {subject ? (
          <p
            className="mb-3 break-words font-display text-base font-semibold leading-snug sm:text-lg"
            style={{ color: stationery.accent }}
          >
            {subject}
          </p>
        ) : null}
        {children}
      </div>
    </div>
  );
}

/** Tall visual card for the stationery picker — art first, labels second. */
export function StationerySwatch({
  stationery,
  selected,
  onSelect,
}: {
  stationery: LetterStationery;
  selected: boolean;
  onSelect: () => void;
}) {
  return (
    <button
      type="button"
      onClick={onSelect}
      aria-pressed={selected}
      className={cn(
        "group flex flex-col overflow-hidden rounded-xl border-[3px] text-left transition",
        "shadow-[3px_4px_0_rgba(61,47,34,0.14)]",
        selected
          ? "border-[var(--ll-pink-deep)] ring-2 ring-[var(--ll-pink)]/60"
          : "border-[var(--ll-lavender)] hover:border-[var(--ll-pink-deep)]"
      )}
    >
      <div
        className="relative h-28 w-full overflow-hidden border-b-2 sm:h-32"
        style={{
          backgroundColor: stationery.paperBg,
          borderColor: stationery.paperBorder,
          backgroundImage: paperWash(stationery),
        }}
      >
        <StationeryArt
          decor={stationery.decor}
          accent={stationery.accent}
          border={stationery.paperBorder}
          compact
        />
      </div>
      <div className="space-y-0.5 bg-white/80 px-2.5 py-2 dark:bg-black/25">
        <p className="flex items-center gap-1 font-display text-xs text-[var(--ll-ink)]">
          <span aria-hidden>{stationery.emoji}</span>
          <span className="truncate">{stationery.title}</span>
        </p>
        <p className="text-[10px] font-medium capitalize text-[var(--ll-pink-deep)]">
          {stationery.writingStyle} voice
        </p>
        <p className="line-clamp-2 text-[10px] leading-snug text-[var(--ll-muted)]">
          {stationery.era} · {stationery.blurb}
        </p>
      </div>
    </button>
  );
}
