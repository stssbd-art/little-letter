"use client";

import { motion } from "framer-motion";
import type { CardDesignId } from "@/lib/card-designs";
import {
  isRomanticNewYearDesign,
  RomanticNewYearArt,
} from "@/components/features/RomanticNewYearArt";

type SceneProps = {
  compact?: boolean;
  accent: string;
  border: string;
  gid: string;
};

/** Full-bleed illustrated artwork for each e-card design */
export function CardSceneArt({
  designId,
  compact,
  accent,
  border,
  gid = "c",
}: {
  designId: CardDesignId;
  compact?: boolean;
  accent: string;
  border: string;
  gid?: string;
}) {
  if (isRomanticNewYearDesign(designId)) {
    return (
      <div className="relative h-full w-full">
        <RomanticNewYearArt designId={designId} />
      </div>
    );
  }

  const props = { compact, accent, border, gid };
  switch (designId) {
    case "balloon-bash":
      return <BalloonsScene {...props} />;
    case "cake-candles":
      return <CakeScene {...props} />;
    case "confetti-pop":
      return <ConfettiScene {...props} />;
    case "blush-hearts":
      return <HeartsScene {...props} />;
    case "rose-garden":
      return <RosesScene {...props} />;
    case "starlit-love":
      return <NightLoveScene {...props} />;
    case "buddy-highfive":
      return <MeadowScene {...props} />;
    case "rainbow-note":
      return <RainbowScene {...props} />;
    case "clover-luck":
      return <CloverScene {...props} />;
    case "sunflower-thanks":
      return <SunflowerScene {...props} />;
    case "sparkler-congrats":
      return <SparksScene {...props} />;
    case "soft-sorry":
      return <SoftCloudsScene {...props} />;
    case "wedding-rings":
      return <WeddingScene {...props} />;
    case "cap-toss":
      return <GradScene {...props} />;
    case "promo-rocket":
      return <RocketScene {...props} />;
    case "valentine-box":
      return <ValentineScene {...props} />;
    case "tulip-mum":
      return <TulipsScene {...props} />;
    case "tie-dad":
      return <DadScene {...props} />;
    case "honey-classic":
      return <HoneyScene {...props} />;
    case "moon-whisper":
      return <MoonScene {...props} />;
    case "pearl-locket":
      return <PearlLocketScene {...props} />;
    case "daisy-duo":
      return <DaisyDuoScene {...props} />;
    case "ivory-veil":
      return <IvoryVeilScene {...props} />;
    case "vintage-postcard":
      return <VintagePostcardScene {...props} />;
    case "champagne-cheers":
      return <ChampagneScene {...props} />;
    case "cupcake-party":
      return <CupcakePartyScene {...props} />;
    case "cosmic-love":
      return <CosmicLoveScene {...props} />;
    case "pumpkin-patch":
      return <PumpkinPatchScene {...props} />;
    case "friendly-ghost":
      return <FriendlyGhostScene {...props} />;
    case "moonlit-bats":
      return <MoonlitBatsScene {...props} />;
    case "snowy-tree":
      return <SnowyTreeScene {...props} />;
    case "santa-sleigh":
      return <SantaSleighScene {...props} />;
    case "jolly-santa":
      return <JollySantaScene {...props} />;
    case "mistletoe-kiss":
      return <MistletoeScene {...props} />;
    case "gingerbread-house":
      return <GingerbreadHouseScene {...props} />;
    case "northern-lights":
      return <NorthernLightsScene {...props} />;
    case "holly-wreath":
      return <HollyWreathScene {...props} />;
    case "cozy-fireplace":
      return <CozyFireplaceScene {...props} />;
    case "snowman-cheer":
      return <SnowmanCheerScene {...props} />;
    case "gift-bow":
      return <GiftBowScene {...props} />;
    case "christmas-star":
      return <ChristmasStarScene {...props} />;
    case "valentine-rose-letter":
      return <ValentineRoseLetterScene {...props} />;
    case "valentine-pun-hearts":
      return <ValentinePunHeartsScene {...props} />;
    case "valentine-long-distance":
      return <ValentineLongDistanceScene {...props} />;
    case "valentine-galentine":
      return <ValentineGalentineScene {...props} />;
    case "valentine-secret":
      return <ValentineSecretScene {...props} />;
    case "mum-tea-and-cake":
      return <MumTeaScene {...props} />;
    case "mum-spring-bouquet":
      return <MumBouquetScene {...props} />;
    default:
      return <HoneyScene {...props} />;
  }
}

function BalloonsScene({ accent, gid }: SceneProps) {
  const balloons = [
    { cx: 55, cy: 70, r: 28, fill: "#ff6b8a", delay: 0 },
    { cx: 120, cy: 55, r: 32, fill: "#6bcBff", delay: 0.2 },
    { cx: 185, cy: 78, r: 26, fill: "#ffd166", delay: 0.4 },
    { cx: 90, cy: 100, r: 22, fill: "#c084fc", delay: 0.15 },
    { cx: 155, cy: 105, r: 20, fill: "#7ed957", delay: 0.35 },
  ];
  return (
    <svg viewBox="0 0 240 160" preserveAspectRatio="xMidYMid slice" className="h-full w-full" aria-hidden>
      <defs>
        <linearGradient id={`${gid}-bbSky`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#9fd4ff" />
          <stop offset="55%" stopColor="#ffe8f0" />
          <stop offset="100%" stopColor="#fff6df" />
        </linearGradient>
      </defs>
      <rect width="240" height="160" fill={`url(#${gid}-bbSky)`} />
      <ellipse cx="40" cy="40" rx="28" ry="14" fill="#fff" opacity="0.7" />
      <ellipse cx="200" cy="30" rx="34" ry="16" fill="#fff" opacity="0.65" />
      {balloons.map((b, i) => (
        <motion.g
          key={i}
          animate={{ y: [0, -6 - (i % 3) * 2, 0] }}
          transition={{
            duration: 2.4 + i * 0.25,
            repeat: Infinity,
            ease: "easeInOut",
            delay: b.delay,
          }}
        >
          <line
            x1={b.cx}
            y1={b.cy + b.r}
            x2={b.cx + (i % 2 === 0 ? 4 : -3)}
            y2={155}
            stroke={accent}
            strokeWidth="1.2"
            opacity="0.45"
          />
          <ellipse cx={b.cx} cy={b.cy} rx={b.r * 0.82} ry={b.r} fill={b.fill} />
          <ellipse
            cx={b.cx - b.r * 0.25}
            cy={b.cy - b.r * 0.3}
            rx={b.r * 0.22}
            ry={b.r * 0.3}
            fill="#fff"
            opacity="0.35"
          />
          <polygon
            points={`${b.cx - 4},${b.cy + b.r - 2} ${b.cx + 4},${b.cy + b.r - 2} ${b.cx},${b.cy + b.r + 6}`}
            fill={b.fill}
          />
        </motion.g>
      ))}
      <ellipse cx="120" cy="158" rx="110" ry="14" fill="#ffe0a8" opacity="0.9" />
    </svg>
  );
}

function CakeScene({ accent, border, gid }: SceneProps) {
  return (
    <svg viewBox="0 0 240 160" preserveAspectRatio="xMidYMid slice" className="h-full w-full" aria-hidden>
      <defs>
        <linearGradient id={`${gid}-cakeBg`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#fff0d4" />
          <stop offset="100%" stopColor="#f5c98a" />
        </linearGradient>
      </defs>
      <rect width="240" height="160" fill={`url(#${gid}-cakeBg)`} />
      {[30, 70, 120, 170, 210].map((x, i) => (
        <motion.circle
          key={x}
          cx={x}
          cy={28 + (i % 3) * 8}
          r={2 + (i % 2)}
          fill={accent}
          animate={{ opacity: [0.3, 1, 0.3] }}
          transition={{ duration: 1.8, repeat: Infinity, delay: i * 0.2 }}
        />
      ))}
      <ellipse cx="120" cy="148" rx="70" ry="10" fill={border} opacity="0.35" />
      <rect x="55" y="95" width="130" height="45" rx="6" fill="#fff8ee" stroke={border} strokeWidth="2" />
      <path
        d="M55 105 Q70 95 85 105 Q100 115 115 105 Q130 95 145 105 Q160 115 175 105 Q185 98 185 105 L185 115 L55 115 Z"
        fill="#ffb4c8"
      />
      <rect x="75" y="70" width="90" height="30" rx="5" fill="#fffaf0" stroke={border} strokeWidth="2" />
      <path
        d="M75 80 Q88 72 100 80 Q112 88 124 80 Q136 72 148 80 Q158 86 165 80 L165 88 L75 88 Z"
        fill="#ffd6e8"
      />
      {[95, 120, 145].map((x, i) => (
        <g key={x}>
          <rect x={x - 2} y="48" width="4" height="22" rx="1" fill="#f6d58a" />
          <motion.ellipse
            cx={x}
            cy="44"
            rx="5"
            ry="7"
            fill="#ff9f43"
            animate={{ scaleY: [1, 1.25, 1], opacity: [0.85, 1, 0.85] }}
            transition={{ duration: 0.7, repeat: Infinity, delay: i * 0.15 }}
            style={{ transformOrigin: `${x}px 48px` }}
          />
        </g>
      ))}
    </svg>
  );
}

function ConfettiScene({ accent, gid }: SceneProps) {
  const bits = Array.from({ length: 18 }, (_, i) => ({
    x: 20 + ((i * 37) % 200),
    y: 10 + ((i * 29) % 120),
    w: 6 + (i % 4),
    h: 4 + (i % 3),
    rot: (i * 40) % 360,
    fill: ["#ff6b8a", "#ffd166", "#6bcBff", "#9b7bff", "#7ed957", accent][i % 6],
  }));
  return (
    <svg viewBox="0 0 240 160" preserveAspectRatio="xMidYMid slice" className="h-full w-full" aria-hidden>
      <defs>
        <linearGradient id={`${gid}-confBg`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#ffe0f0" />
          <stop offset="50%" stopColor="#fff6df" />
          <stop offset="100%" stopColor="#d4f0ff" />
        </linearGradient>
      </defs>
      <rect width="240" height="160" fill={`url(#${gid}-confBg)`} />
      <motion.circle
        cx="120"
        cy="80"
        r="36"
        fill="#fff"
        opacity="0.55"
        animate={{ scale: [1, 1.08, 1] }}
        transition={{ duration: 2.5, repeat: Infinity }}
        style={{ transformOrigin: "120px 80px" }}
      />
      <text x="120" y="92" textAnchor="middle" fontSize="42">
        🎊
      </text>
      {bits.map((b, i) => (
        <motion.rect
          key={i}
          x={b.x}
          y={b.y}
          width={b.w}
          height={b.h}
          rx="1"
          fill={b.fill}
          animate={{
            y: [b.y, b.y + 18, b.y],
            rotate: [b.rot, b.rot + 60, b.rot],
          }}
          transition={{
            duration: 2 + (i % 5) * 0.3,
            repeat: Infinity,
            ease: "easeInOut",
            delay: i * 0.08,
          }}
          style={{ transformOrigin: `${b.x}px ${b.y}px` }}
        />
      ))}
    </svg>
  );
}

function HeartsScene({ accent, gid }: SceneProps) {
  return (
    <svg viewBox="0 0 240 160" preserveAspectRatio="xMidYMid slice" className="h-full w-full" aria-hidden>
      <defs>
        <linearGradient id={`${gid}-heartBg`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#ffe4ec" />
          <stop offset="100%" stopColor="#fde8d8" />
        </linearGradient>
        <radialGradient id={`${gid}-heartGlow`} cx="50%" cy="45%" r="40%">
          <stop offset="0%" stopColor="#ffb4c8" stopOpacity="0.7" />
          <stop offset="100%" stopColor="#ffb4c8" stopOpacity="0" />
        </radialGradient>
      </defs>
      <rect width="240" height="160" fill={`url(#${gid}-heartBg)`} />
      <ellipse cx="120" cy="75" rx="90" ry="60" fill={`url(#${gid}-heartGlow)`} />
      {[
        { x: 70, y: 55, s: 1.1, d: 0 },
        { x: 130, y: 45, s: 1.4, d: 0.2 },
        { x: 160, y: 85, s: 0.9, d: 0.4 },
        { x: 95, y: 95, s: 0.75, d: 0.1 },
      ].map((h, i) => (
        <motion.path
          key={i}
          d={`M ${h.x} ${h.y + 8 * h.s}
             C ${h.x} ${h.y - 4 * h.s}, ${h.x - 16 * h.s} ${h.y - 4 * h.s}, ${h.x - 16 * h.s} ${h.y + 6 * h.s}
             C ${h.x - 16 * h.s} ${h.y + 18 * h.s}, ${h.x} ${h.y + 28 * h.s}, ${h.x} ${h.y + 28 * h.s}
             C ${h.x} ${h.y + 28 * h.s}, ${h.x + 16 * h.s} ${h.y + 18 * h.s}, ${h.x + 16 * h.s} ${h.y + 6 * h.s}
             C ${h.x + 16 * h.s} ${h.y - 4 * h.s}, ${h.x} ${h.y - 4 * h.s}, ${h.x} ${h.y + 8 * h.s} Z`}
          fill={i === 1 ? accent : ["#ff8fab", "#ffb4c8", "#ff6b8a", "#f472b6"][i]}
          opacity={0.85}
          animate={{ y: [0, -5, 0], scale: [1, 1.05, 1] }}
          transition={{
            duration: 2.8 + i * 0.3,
            repeat: Infinity,
            ease: "easeInOut",
            delay: h.d,
          }}
          style={{ transformOrigin: `${h.x}px ${h.y}px` }}
        />
      ))}
    </svg>
  );
}

function RosesScene({ accent, border, gid }: SceneProps) {
  return (
    <svg viewBox="0 0 240 160" preserveAspectRatio="xMidYMid slice" className="h-full w-full" aria-hidden>
      <defs>
        <linearGradient id={`${gid}-roseBg`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#f8e0e8" />
          <stop offset="60%" stopColor="#fff5f0" />
          <stop offset="100%" stopColor="#e8f0d8" />
        </linearGradient>
      </defs>
      <rect width="240" height="160" fill={`url(#${gid}-roseBg)`} />
      <ellipse cx="120" cy="150" rx="100" ry="18" fill="#c5d4a0" opacity="0.7" />
      {[40, 85, 130, 175, 210].map((x, i) => (
        <g key={x}>
          <motion.line
            x1={x}
            y1={150}
            x2={x}
            y2={95 - (i % 3) * 8}
            stroke="#6f8a45"
            strokeWidth="3"
            animate={{ rotate: [i % 2 === 0 ? -2 : 2, i % 2 === 0 ? 2 : -2, i % 2 === 0 ? -2 : 2] }}
            transition={{ duration: 3 + i * 0.2, repeat: Infinity, ease: "easeInOut" }}
            style={{ transformOrigin: `${x}px 150px` }}
          />
          <ellipse cx={x - 8} cy={120} rx="7" ry="4" fill="#7aab6a" transform={`rotate(-25 ${x - 8} 120)`} />
          <circle cx={x} cy={88 - (i % 3) * 8} r="14" fill={i % 2 === 0 ? "#c97888" : accent} />
          <circle cx={x - 5} cy={85 - (i % 3) * 8} r="7" fill="#fff" opacity="0.25" />
          <circle cx={x} cy={88 - (i % 3) * 8} r="5" fill={border} opacity="0.5" />
        </g>
      ))}
      {[0, 1, 2, 3].map((i) => (
        <motion.ellipse
          key={i}
          cx={50 + i * 45}
          cy={40}
          rx="5"
          ry="3"
          fill={accent}
          opacity="0.45"
          animate={{ y: [0, 70], x: [0, i % 2 === 0 ? 10 : -8], opacity: [0, 0.6, 0] }}
          transition={{ duration: 4 + i, repeat: Infinity, delay: i * 0.8 }}
        />
      ))}
    </svg>
  );
}

function NightLoveScene({ gid }: SceneProps) {
  return (
    <svg viewBox="0 0 240 160" preserveAspectRatio="xMidYMid slice" className="h-full w-full" aria-hidden>
      <defs>
        <linearGradient id={`${gid}-nightBg`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#1a2238" />
          <stop offset="70%" stopColor="#2a3550" />
          <stop offset="100%" stopColor="#3d2f4a" />
        </linearGradient>
        <radialGradient id={`${gid}-moonGlow`} cx="70%" cy="30%" r="30%">
          <stop offset="0%" stopColor="#ffe9a8" stopOpacity="0.55" />
          <stop offset="100%" stopColor="#ffe9a8" stopOpacity="0" />
        </radialGradient>
      </defs>
      <rect width="240" height="160" fill={`url(#${gid}-nightBg)`} />
      <ellipse cx="170" cy="45" rx="55" ry="45" fill={`url(#${gid}-moonGlow)`} />
      <motion.circle
        cx="170"
        cy="45"
        r="22"
        fill="#f7ecd4"
        animate={{ y: [0, -2, 0] }}
        transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
      />
      <circle cx="178" cy="40" r="6" fill="#2a3550" opacity="0.25" />
      {Array.from({ length: 20 }, (_, i) => (
        <motion.circle
          key={i}
          cx={12 + ((i * 47) % 220)}
          cy={12 + ((i * 31) % 100)}
          r={i % 4 === 0 ? 1.8 : 1}
          fill="#ffe9a8"
          animate={{ opacity: [0.2, 1, 0.2] }}
          transition={{ duration: 1.4 + (i % 5) * 0.3, repeat: Infinity, delay: i * 0.1 }}
        />
      ))}
      <path
        d="M95 115 C95 100 75 100 75 112 C75 128 95 140 95 140 C95 140 115 128 115 112 C115 100 95 100 95 115 Z"
        fill="#ff8fab"
        opacity="0.85"
      />
    </svg>
  );
}

function MeadowScene({ accent, border, gid }: SceneProps) {
  return (
    <svg viewBox="0 0 240 160" preserveAspectRatio="xMidYMid slice" className="h-full w-full" aria-hidden>
      <defs>
        <linearGradient id={`${gid}-meadowBg`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#dfead0" />
          <stop offset="50%" stopColor="#f5f7ec" />
          <stop offset="100%" stopColor="#a3b875" />
        </linearGradient>
      </defs>
      <rect width="240" height="160" fill={`url(#${gid}-meadowBg)`} />
      <ellipse cx="50" cy="40" rx="30" ry="12" fill="#fff" opacity="0.7" />
      <ellipse cx="190" cy="35" rx="36" ry="14" fill="#fff" opacity="0.65" />
      <motion.g
        animate={{ y: [0, -4, 0] }}
        transition={{ duration: 2.5, repeat: Infinity, ease: "easeInOut" }}
      >
        <circle cx="95" cy="95" r="22" fill="#ffe0b8" stroke={border} strokeWidth="2" />
        <circle cx="145" cy="95" r="22" fill="#ffe0b8" stroke={border} strokeWidth="2" />
        <path
          d="M115 100 Q120 108 125 100"
          fill="none"
          stroke={accent}
          strokeWidth="2"
          strokeLinecap="round"
        />
        <circle cx="88" cy="90" r="3" fill={accent} />
        <circle cx="102" cy="90" r="3" fill={accent} />
        <circle cx="138" cy="90" r="3" fill={accent} />
        <circle cx="152" cy="90" r="3" fill={accent} />
        <path
          d="M117 78 L120 55 L123 78 Z"
          fill="#7ed957"
          stroke={border}
          strokeWidth="1"
        />
      </motion.g>
      {[20, 55, 180, 215].map((x, i) => (
        <motion.circle
          key={x}
          cx={x}
          cy={130}
          r="6"
          fill={["#ffb4c8", "#ffd166", "#c084fc", "#7ed957"][i]}
          animate={{ y: [0, -3, 0] }}
          transition={{ duration: 2 + i * 0.3, repeat: Infinity }}
        />
      ))}
    </svg>
  );
}

function RainbowScene({ gid }: SceneProps) {
  const colors = ["#ff6b8a", "#ff9f68", "#ffd166", "#7ed957", "#6bcBff", "#9b7bff"];
  return (
    <svg viewBox="0 0 240 160" preserveAspectRatio="xMidYMid slice" className="h-full w-full" aria-hidden>
      <defs>
        <linearGradient id={`${gid}-rainBg`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#e0f0ff" />
          <stop offset="100%" stopColor="#fff6df" />
        </linearGradient>
      </defs>
      <rect width="240" height="160" fill={`url(#${gid}-rainBg)`} />
      {colors.map((c, i) => (
        <motion.path
          key={c}
          d={`M 20 ${130 - i * 7} Q 120 ${20 - i * 5} 220 ${130 - i * 7}`}
          fill="none"
          stroke={c}
          strokeWidth="7"
          strokeLinecap="round"
          initial={{ pathLength: 0, opacity: 0.3 }}
          animate={{ pathLength: 1, opacity: 0.9 }}
          transition={{ duration: 1.4, delay: i * 0.08, ease: "easeOut" }}
        />
      ))}
      <ellipse cx="55" cy="125" rx="28" ry="14" fill="#fff" opacity="0.85" />
      <ellipse cx="185" cy="128" rx="32" ry="15" fill="#fff" opacity="0.85" />
      <motion.ellipse
        cx="120"
        cy="100"
        rx="18"
        ry="8"
        fill="#fff"
        opacity="0.7"
        animate={{ x: [-8, 8, -8] }}
        transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
      />
    </svg>
  );
}

function CloverScene({ accent, gid }: SceneProps) {
  return (
    <svg viewBox="0 0 240 160" preserveAspectRatio="xMidYMid slice" className="h-full w-full" aria-hidden>
      <defs>
        <linearGradient id={`${gid}-cloverBg`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#e4f0d8" />
          <stop offset="100%" stopColor="#d8ead0" />
        </linearGradient>
      </defs>
      <rect width="240" height="160" fill={`url(#${gid}-cloverBg)`} />
      {[50, 100, 150, 190].map((x, i) => (
        <motion.g
          key={x}
          animate={{ rotate: [i % 2 === 0 ? -4 : 4, i % 2 === 0 ? 4 : -4, i % 2 === 0 ? -4 : 4] }}
          transition={{ duration: 3 + i * 0.2, repeat: Infinity, ease: "easeInOut" }}
          style={{ transformOrigin: `${x}px 130px` }}
        >
          <line x1={x} y1={140} x2={x} y2={95} stroke="#4a7a3a" strokeWidth="3" />
          {[0, 90, 180, 270].map((ang) => {
            const rad = (ang * Math.PI) / 180;
            const cx = x + Math.cos(rad) * 12;
            const cy = 88 + Math.sin(rad) * 12;
            return <circle key={ang} cx={cx} cy={cy} r="10" fill={i === 1 ? accent : "#7aab6a"} />;
          })}
          <circle cx={x} cy={88} r="4" fill="#4a7a3a" />
        </motion.g>
      ))}
      <motion.circle
        cx="120"
        cy="40"
        r="3"
        fill="#ffd166"
        animate={{ opacity: [0.3, 1, 0.3], scale: [1, 1.4, 1] }}
        transition={{ duration: 2, repeat: Infinity }}
        style={{ transformOrigin: "120px 40px" }}
      />
    </svg>
  );
}

function SunflowerScene({ accent, border, gid }: SceneProps) {
  return (
    <svg viewBox="0 0 240 160" preserveAspectRatio="xMidYMid slice" className="h-full w-full" aria-hidden>
      <defs>
        <linearGradient id={`${gid}-sunBg`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#fff3c4" />
          <stop offset="100%" stopColor="#e8f0d4" />
        </linearGradient>
      </defs>
      <rect width="240" height="160" fill={`url(#${gid}-sunBg)`} />
      <motion.circle
        cx="200"
        cy="30"
        r="22"
        fill="#ffd166"
        animate={{ scale: [1, 1.06, 1] }}
        transition={{ duration: 3, repeat: Infinity }}
        style={{ transformOrigin: "200px 30px" }}
      />
      {[60, 120, 175].map((x, i) => (
        <g key={x}>
          <line x1={x} y1={150} x2={x} y2={100} stroke="#6f8a45" strokeWidth="4" />
          <motion.g
            animate={{ rotate: [-3, 3, -3] }}
            transition={{ duration: 2.5 + i * 0.3, repeat: Infinity, ease: "easeInOut" }}
            style={{ transformOrigin: `${x}px 95px` }}
          >
            {Array.from({ length: 12 }, (_, p) => {
              const a = (p * 30 * Math.PI) / 180;
              return (
                <ellipse
                  key={p}
                  cx={x + Math.cos(a) * 18}
                  cy={95 + Math.sin(a) * 18}
                  rx="7"
                  ry="12"
                  fill="#ffd166"
                  transform={`rotate(${p * 30} ${x + Math.cos(a) * 18} ${95 + Math.sin(a) * 18})`}
                />
              );
            })}
            <circle cx={x} cy={95} r="12" fill={accent} stroke={border} strokeWidth="2" />
          </motion.g>
        </g>
      ))}
    </svg>
  );
}

function SparksScene({ accent, gid }: SceneProps) {
  return (
    <svg viewBox="0 0 240 160" preserveAspectRatio="xMidYMid slice" className="h-full w-full" aria-hidden>
      <defs>
        <linearGradient id={`${gid}-sparkBg`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#ffe8a3" />
          <stop offset="50%" stopColor="#ffd6e8" />
          <stop offset="100%" stopColor="#d4e8ff" />
        </linearGradient>
      </defs>
      <rect width="240" height="160" fill={`url(#${gid}-sparkBg)`} />
      {[60, 120, 180].map((x, i) => (
        <g key={x}>
          <rect x={x - 2} y="90" width="4" height="50" rx="1" fill="#c4a574" />
          {Array.from({ length: 8 }, (_, s) => {
            const ang = (s * 45 * Math.PI) / 180;
            return (
              <motion.line
                key={s}
                x1={x}
                y1={85}
                x2={x + Math.cos(ang) * 28}
                y2={85 + Math.sin(ang) * 28}
                stroke={["#ff6b8a", "#ffd166", "#6bcBff", accent][s % 4]}
                strokeWidth="2.5"
                strokeLinecap="round"
                animate={{ opacity: [0.3, 1, 0.3], pathLength: [0.6, 1, 0.6] }}
                transition={{ duration: 0.9, repeat: Infinity, delay: i * 0.1 + s * 0.05 }}
              />
            );
          })}
          <circle cx={x} cy={85} r="5" fill="#fff6df" stroke={accent} strokeWidth="2" />
        </g>
      ))}
    </svg>
  );
}

function SoftCloudsScene({ accent, gid }: SceneProps) {
  return (
    <svg viewBox="0 0 240 160" preserveAspectRatio="xMidYMid slice" className="h-full w-full" aria-hidden>
      <defs>
        <linearGradient id={`${gid}-softBg`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#e0ecf8" />
          <stop offset="100%" stopColor="#e8e4f0" />
        </linearGradient>
      </defs>
      <rect width="240" height="160" fill={`url(#${gid}-softBg)`} />
      {[
        { x: 50, y: 70, s: 1 },
        { x: 130, y: 55, s: 1.3 },
        { x: 190, y: 85, s: 0.9 },
      ].map((c, i) => (
        <motion.g
          key={i}
          animate={{ x: [0, 6, 0] }}
          transition={{ duration: 5 + i, repeat: Infinity, ease: "easeInOut" }}
        >
          <ellipse cx={c.x} cy={c.y} rx={28 * c.s} ry={16 * c.s} fill="#fff" opacity="0.9" />
          <ellipse
            cx={c.x - 18 * c.s}
            cy={c.y + 4}
            rx={18 * c.s}
            ry={12 * c.s}
            fill="#fff"
            opacity="0.85"
          />
          <ellipse
            cx={c.x + 16 * c.s}
            cy={c.y + 2}
            rx={16 * c.s}
            ry={11 * c.s}
            fill="#fff"
            opacity="0.85"
          />
        </motion.g>
      ))}
      <motion.path
        d="M120 115 C120 102 105 102 105 112 C105 126 120 136 120 136 C120 136 135 126 135 112 C135 102 120 102 120 115 Z"
        fill={accent}
        opacity="0.55"
        animate={{ scale: [1, 1.06, 1] }}
        transition={{ duration: 3, repeat: Infinity }}
        style={{ transformOrigin: "120px 120px" }}
      />
    </svg>
  );
}

function WeddingScene({ accent, border, gid }: SceneProps) {
  return (
    <svg viewBox="0 0 240 160" preserveAspectRatio="xMidYMid slice" className="h-full w-full" aria-hidden>
      <defs>
        <linearGradient id={`${gid}-wedBg`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#f8f0e4" />
          <stop offset="100%" stopColor="#f0e4d4" />
        </linearGradient>
      </defs>
      <rect width="240" height="160" fill={`url(#${gid}-wedBg)`} />
      <motion.g
        animate={{ y: [0, -3, 0] }}
        transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
      >
        <circle cx="105" cy="80" r="28" fill="none" stroke={border} strokeWidth="6" />
        <circle cx="135" cy="80" r="28" fill="none" stroke={accent} strokeWidth="6" />
        <circle cx="105" cy="80" r="22" fill="#fffcf7" />
        <circle cx="135" cy="80" r="22" fill="#fffcf7" />
      </motion.g>
      {[40, 70, 170, 200].map((x, i) => (
        <motion.circle
          key={x}
          cx={x}
          cy={40 + (i % 2) * 20}
          r="3"
          fill="#ffd166"
          animate={{ opacity: [0.2, 1, 0.2], y: [0, -8, 0] }}
          transition={{ duration: 2.2, repeat: Infinity, delay: i * 0.25 }}
        />
      ))}
      <path d="M60 140 Q120 120 180 140" fill="none" stroke="#e8c98a" strokeWidth="3" />
    </svg>
  );
}

function GradScene({ accent, border, gid }: SceneProps) {
  return (
    <svg viewBox="0 0 240 160" preserveAspectRatio="xMidYMid slice" className="h-full w-full" aria-hidden>
      <defs>
        <linearGradient id={`${gid}-gradBg`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#e0e8f8" />
          <stop offset="100%" stopColor="#e8f0d4" />
        </linearGradient>
      </defs>
      <rect width="240" height="160" fill={`url(#${gid}-gradBg)`} />
      <motion.g
        animate={{ y: [0, -40], rotate: [0, -15], opacity: [1, 0.2] }}
        transition={{ duration: 3.5, repeat: Infinity, ease: "easeOut", repeatDelay: 0.8 }}
        style={{ transformOrigin: "120px 70px" }}
      >
        <rect x="95" y="55" width="50" height="12" rx="2" fill={accent} />
        <polygon points="120,40 145,55 95,55" fill={accent} />
        <rect x="140" y="55" width="4" height="28" fill="#ffd166" />
        <circle cx="142" cy="86" r="5" fill="#ff6b8a" />
      </motion.g>
      <rect x="70" y="100" width="100" height="40" rx="4" fill="#fff" stroke={border} strokeWidth="2" />
      <text x="120" y="125" textAnchor="middle" fontSize="11" fill={accent} fontFamily="Georgia, serif">
        GRAD
      </text>
    </svg>
  );
}

function RocketScene({ accent, border, gid }: SceneProps) {
  return (
    <svg viewBox="0 0 240 160" preserveAspectRatio="xMidYMid slice" className="h-full w-full" aria-hidden>
      <defs>
        <linearGradient id={`${gid}-rockBg`} x1="0" y1="1" x2="0" y2="0">
          <stop offset="0%" stopColor="#ffe8d4" />
          <stop offset="100%" stopColor="#e0f0ff" />
        </linearGradient>
      </defs>
      <rect width="240" height="160" fill={`url(#${gid}-rockBg)`} />
      {Array.from({ length: 12 }, (_, i) => (
        <circle
          key={i}
          cx={20 + ((i * 53) % 200)}
          cy={20 + ((i * 41) % 80)}
          r={1.5}
          fill={accent}
          opacity="0.4"
        />
      ))}
      <motion.g
        animate={{ y: [8, -8, 8] }}
        transition={{ duration: 2.2, repeat: Infinity, ease: "easeInOut" }}
      >
        <polygon points="120,35 145,95 120,85 95,95" fill="#fff8ee" stroke={border} strokeWidth="2" />
        <circle cx="120" cy="65" r="8" fill="#6bcBff" stroke={accent} strokeWidth="2" />
        <polygon points="95,95 110,95 100,115" fill="#ff6b8a" />
        <polygon points="145,95 130,95 140,115" fill="#ff6b8a" />
        <motion.polygon
          points="112,95 120,125 128,95"
          fill="#ffd166"
          animate={{ opacity: [0.5, 1, 0.5], scaleY: [0.8, 1.2, 0.8] }}
          transition={{ duration: 0.4, repeat: Infinity }}
          style={{ transformOrigin: "120px 95px" }}
        />
      </motion.g>
    </svg>
  );
}

function ValentineScene({ accent, gid }: SceneProps) {
  return (
    <svg viewBox="0 0 240 160" preserveAspectRatio="xMidYMid slice" className="h-full w-full" aria-hidden>
      <defs>
        <linearGradient id={`${gid}-valBg`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#ffd0dc" />
          <stop offset="100%" stopColor="#ffe4ec" />
        </linearGradient>
      </defs>
      <rect width="240" height="160" fill={`url(#${gid}-valBg)`} />
      <motion.g
        animate={{ scale: [1, 1.04, 1] }}
        transition={{ duration: 2.2, repeat: Infinity }}
        style={{ transformOrigin: "120px 85px" }}
      >
        <rect x="70" y="70" width="100" height="70" rx="8" fill="#fff8fa" stroke={accent} strokeWidth="3" />
        <path d="M70 78 L120 110 L170 78" fill="none" stroke={accent} strokeWidth="3" />
        <path
          d="M120 55 C120 42 100 42 100 55 C100 72 120 85 120 85 C120 85 140 72 140 55 C140 42 120 42 120 55 Z"
          fill="#ff6b8a"
        />
      </motion.g>
      {[45, 195].map((x, i) => (
        <motion.path
          key={x}
          d={`M${x} 50 C${x} 40 ${x - 12} 40 ${x - 12} 50 C${x - 12} 62 ${x} 70 ${x} 70 C${x} 70 ${x + 12} 62 ${x + 12} 50 C${x + 12} 40 ${x} 40 ${x} 50 Z`}
          fill="#ff8fab"
          animate={{ y: [0, -10, 0], opacity: [0.5, 1, 0.5] }}
          transition={{ duration: 2.5, repeat: Infinity, delay: i * 0.3 }}
        />
      ))}
    </svg>
  );
}

function TulipsScene({ accent, border, gid }: SceneProps) {
  return (
    <svg viewBox="0 0 240 160" preserveAspectRatio="xMidYMid slice" className="h-full w-full" aria-hidden>
      <defs>
        <linearGradient id={`${gid}-tulipBg`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#ffe4ec" />
          <stop offset="100%" stopColor="#e8f0d4" />
        </linearGradient>
      </defs>
      <rect width="240" height="160" fill={`url(#${gid}-tulipBg)`} />
      <ellipse cx="120" cy="150" rx="100" ry="16" fill="#c5d4a0" opacity="0.75" />
      {[55, 95, 135, 175].map((x, i) => {
        const colors = ["#ff8fab", accent, "#f472b6", "#ffb4c8"];
        return (
          <motion.g
            key={x}
            animate={{ rotate: [i % 2 ? -4 : 4, i % 2 ? 4 : -4, i % 2 ? -4 : 4] }}
            transition={{ duration: 2.8 + i * 0.2, repeat: Infinity, ease: "easeInOut" }}
            style={{ transformOrigin: `${x}px 145px` }}
          >
            <line x1={x} y1={145} x2={x} y2={90} stroke="#6f8a45" strokeWidth="3" />
            <ellipse cx={x - 10} cy={115} rx="8" ry="4" fill="#7aab6a" />
            <path
              d={`M${x} 55 Q${x - 16} 75 ${x - 10} 90 Q${x} 82 ${x + 10} 90 Q${x + 16} 75 ${x} 55 Z`}
              fill={colors[i]}
              stroke={border}
              strokeWidth="1"
            />
          </motion.g>
        );
      })}
    </svg>
  );
}

function DadScene({ accent, border, gid }: SceneProps) {
  return (
    <svg viewBox="0 0 240 160" preserveAspectRatio="xMidYMid slice" className="h-full w-full" aria-hidden>
      <defs>
        <linearGradient id={`${gid}-dadBg`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#d8e4f0" />
          <stop offset="100%" stopColor="#e8e0d0" />
        </linearGradient>
      </defs>
      <rect width="240" height="160" fill={`url(#${gid}-dadBg)`} />
      <motion.g
        animate={{ y: [0, -2, 0] }}
        transition={{ duration: 3, repeat: Infinity }}
      >
        <rect x="95" y="40" width="50" height="18" rx="3" fill={accent} />
        <polygon points="105,58 120,100 135,58" fill={accent} />
        <polygon points="112,58 120,88 128,58" fill="#ffd166" opacity="0.5" />
        <rect x="100" y="100" width="40" height="8" rx="2" fill={border} />
      </motion.g>
      <rect x="55" y="120" width="130" height="22" rx="4" fill="#fff" stroke={border} strokeWidth="2" />
      <text x="120" y="135" textAnchor="middle" fontSize="10" fill={accent} fontFamily="Georgia, serif">
        for dad
      </text>
    </svg>
  );
}

function HoneyScene({ accent, border, gid }: SceneProps) {
  return (
    <svg viewBox="0 0 240 160" preserveAspectRatio="xMidYMid slice" className="h-full w-full" aria-hidden>
      <defs>
        <linearGradient id={`${gid}-honeyBg`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#fff6df" />
          <stop offset="100%" stopColor="#f0e4c8" />
        </linearGradient>
      </defs>
      <rect width="240" height="160" fill={`url(#${gid}-honeyBg)`} />
      <motion.g
        animate={{ y: [0, -4, 0], rotate: [-2, 2, -2] }}
        transition={{ duration: 3.5, repeat: Infinity, ease: "easeInOut" }}
        style={{ transformOrigin: "120px 85px" }}
      >
        <rect x="55" y="55" width="130" height="80" rx="8" fill="#fffbf2" stroke={border} strokeWidth="3" />
        <path d="M55 70 L120 105 L185 70" fill="none" stroke={accent} strokeWidth="3" />
        <circle cx="120" cy="95" r="14" fill="#f6d58a" stroke={accent} strokeWidth="2" />
        <path d="M114 95 L118 99 L128 88" fill="none" stroke={accent} strokeWidth="2" strokeLinecap="round" />
      </motion.g>
      {[40, 200].map((x, i) => (
        <motion.circle
          key={x}
          cx={x}
          cy={40}
          r="4"
          fill="#ffd166"
          animate={{ opacity: [0.3, 1, 0.3] }}
          transition={{ duration: 2, repeat: Infinity, delay: i * 0.4 }}
        />
      ))}
    </svg>
  );
}

function MoonScene({ gid }: SceneProps) {
  return (
    <svg viewBox="0 0 240 160" preserveAspectRatio="xMidYMid slice" className="h-full w-full" aria-hidden>
      <defs>
        <linearGradient id={`${gid}-moonWhisperBg`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#1e2840" />
          <stop offset="100%" stopColor="#3a2e48" />
        </linearGradient>
        <radialGradient id={`${gid}-mwGlow`} cx="30%" cy="35%" r="35%">
          <stop offset="0%" stopColor="#ffe9a8" stopOpacity="0.4" />
          <stop offset="100%" stopColor="#ffe9a8" stopOpacity="0" />
        </radialGradient>
      </defs>
      <rect width="240" height="160" fill={`url(#${gid}-moonWhisperBg)`} />
      <ellipse cx="70" cy="50" rx="50" ry="45" fill={`url(#${gid}-mwGlow)`} />
      <motion.path
        d="M70 30 A22 22 0 1 0 70 74 A16 16 0 1 1 70 30"
        fill="#f5ecd8"
        animate={{ rotate: [0, 4, 0] }}
        transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
        style={{ transformOrigin: "70px 52px" }}
      />
      {Array.from({ length: 16 }, (_, i) => (
        <motion.circle
          key={i}
          cx={100 + ((i * 43) % 120)}
          cy={20 + ((i * 27) % 90)}
          r={i % 3 === 0 ? 1.6 : 1}
          fill="#ffe9a8"
          animate={{ opacity: [0.15, 0.95, 0.15] }}
          transition={{ duration: 1.8 + (i % 4) * 0.3, repeat: Infinity, delay: i * 0.12 }}
        />
      ))}
      <motion.ellipse
        cx="170"
        cy="120"
        rx="40"
        ry="10"
        fill="#2a3550"
        opacity="0.5"
        animate={{ x: [-6, 6, -6] }}
        transition={{ duration: 7, repeat: Infinity, ease: "easeInOut" }}
      />
    </svg>
  );
}

function PearlLocketScene({ accent, border, gid }: SceneProps) {
  return (
    <svg viewBox="0 0 240 160" preserveAspectRatio="xMidYMid slice" className="h-full w-full" aria-hidden>
      <defs>
        <linearGradient id={`${gid}-pearlBg`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#f3e8f4" />
          <stop offset="100%" stopColor="#efe4f0" />
        </linearGradient>
        <radialGradient id={`${gid}-pearlShine`} cx="40%" cy="35%" r="50%">
          <stop offset="0%" stopColor="#fff" stopOpacity="0.7" />
          <stop offset="100%" stopColor="#fff" stopOpacity="0" />
        </radialGradient>
      </defs>
      <rect width="240" height="160" fill={`url(#${gid}-pearlBg)`} />
      {[30, 55, 185, 210].map((x, i) => (
        <motion.circle
          key={x}
          cx={x}
          cy={28 + (i % 2) * 18}
          r={2 + (i % 2)}
          fill="#fff"
          opacity="0.85"
          animate={{ opacity: [0.35, 1, 0.35], y: [0, -6, 0] }}
          transition={{ duration: 2.4, repeat: Infinity, delay: i * 0.2 }}
        />
      ))}
      <line x1="120" y1="18" x2="120" y2="48" stroke={border} strokeWidth="2" />
      <circle cx="120" cy="16" r="4" fill="#e8d0e0" stroke={accent} strokeWidth="1.5" />
      <motion.g
        animate={{ y: [0, -3, 0], rotate: [-2, 2, -2] }}
        transition={{ duration: 3.2, repeat: Infinity, ease: "easeInOut" }}
        style={{ transformOrigin: "120px 95px" }}
      >
        <circle cx="120" cy="95" r="42" fill="#fff8fb" stroke={border} strokeWidth="3" />
        <circle cx="120" cy="95" r="34" fill={`url(#${gid}-pearlShine)`} />
        <path
          d="M120 78 C120 68 105 68 105 78 C105 90 120 100 120 100 C120 100 135 90 135 78 C135 68 120 68 120 78 Z"
          fill={accent}
        />
        <circle cx="108" cy="82" r="3" fill="#fff" opacity="0.55" />
      </motion.g>
    </svg>
  );
}

function DaisyDuoScene({ accent, border, gid }: SceneProps) {
  const daisy = (cx: number, cy: number, scale: number, delay: number) => (
    <motion.g
      key={`${cx}-${cy}`}
      animate={{ rotate: [-4, 4, -4], y: [0, -3, 0] }}
      transition={{ duration: 3 + delay, repeat: Infinity, ease: "easeInOut", delay }}
      style={{ transformOrigin: `${cx}px ${cy}px` }}
    >
      {Array.from({ length: 8 }, (_, i) => {
        const a = (i * Math.PI) / 4;
        const px = cx + Math.cos(a) * 18 * scale;
        const py = cy + Math.sin(a) * 18 * scale;
        return (
          <ellipse
            key={i}
            cx={px}
            cy={py}
            rx={7 * scale}
            ry={12 * scale}
            fill="#fffdf5"
            stroke={border}
            strokeWidth="1"
            transform={`rotate(${(i * 45).toFixed(0)} ${px} ${py})`}
          />
        );
      })}
      <circle cx={cx} cy={cy} r={10 * scale} fill="#ffd166" stroke={accent} strokeWidth="2" />
    </motion.g>
  );

  return (
    <svg viewBox="0 0 240 160" preserveAspectRatio="xMidYMid slice" className="h-full w-full" aria-hidden>
      <defs>
        <linearGradient id={`${gid}-daisyBg`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#fff6d8" />
          <stop offset="100%" stopColor="#e4f0d4" />
        </linearGradient>
      </defs>
      <rect width="240" height="160" fill={`url(#${gid}-daisyBg)`} />
      <ellipse cx="120" cy="150" rx="110" ry="16" fill="#c5d4a0" opacity="0.75" />
      <line x1="85" y1="145" x2="85" y2="95" stroke="#6f8a45" strokeWidth="3" />
      <line x1="155" y1="145" x2="155" y2="88" stroke="#6f8a45" strokeWidth="3" />
      <ellipse cx="75" cy="120" rx="8" ry="4" fill="#7aab6a" />
      <ellipse cx="165" cy="115" rx="8" ry="4" fill="#7aab6a" />
      {daisy(85, 78, 1, 0)}
      {daisy(155, 70, 1.1, 0.25)}
      <motion.circle
        cx="120"
        cy="40"
        r="3"
        fill="#ffd166"
        animate={{ opacity: [0.3, 1, 0.3] }}
        transition={{ duration: 2, repeat: Infinity }}
      />
    </svg>
  );
}

function IvoryVeilScene({ accent, border, gid }: SceneProps) {
  return (
    <svg viewBox="0 0 240 160" preserveAspectRatio="xMidYMid slice" className="h-full w-full" aria-hidden>
      <defs>
        <linearGradient id={`${gid}-veilBg`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#f7f1e8" />
          <stop offset="100%" stopColor="#efe6d8" />
        </linearGradient>
      </defs>
      <rect width="240" height="160" fill={`url(#${gid}-veilBg)`} />
      {[35, 60, 180, 205].map((x, i) => (
        <motion.circle
          key={x}
          cx={x}
          cy={30 + (i % 2) * 14}
          r="2.5"
          fill="#fff"
          animate={{ opacity: [0.25, 0.95, 0.25], y: [0, -7, 0] }}
          transition={{ duration: 2.6, repeat: Infinity, delay: i * 0.2 }}
        />
      ))}
      <motion.path
        d="M70 55 Q120 30 170 55 Q155 110 120 130 Q85 110 70 55 Z"
        fill="#fffcf8"
        stroke={border}
        strokeWidth="2"
        animate={{ y: [0, -2, 0] }}
        transition={{ duration: 3.4, repeat: Infinity, ease: "easeInOut" }}
      />
      <path
        d="M95 70 C95 58 110 58 120 70 C130 58 145 58 145 70 C145 88 120 105 120 105 C120 105 95 88 95 70 Z"
        fill="#e8d8c8"
        opacity="0.55"
      />
      <circle cx="100" cy="78" r="7" fill="#f0e4d4" stroke={accent} strokeWidth="1.5" />
      <circle cx="120" cy="72" r="8" fill="#fff8ee" stroke={accent} strokeWidth="1.5" />
      <circle cx="140" cy="78" r="7" fill="#f0e4d4" stroke={accent} strokeWidth="1.5" />
      <circle cx="120" cy="88" r="5" fill="#d4c0a0" />
      <path d="M55 135 Q120 115 185 135" fill="none" stroke="#e8c98a" strokeWidth="2.5" />
    </svg>
  );
}

function VintagePostcardScene({ accent, border, gid }: SceneProps) {
  return (
    <svg viewBox="0 0 240 160" preserveAspectRatio="xMidYMid slice" className="h-full w-full" aria-hidden>
      <defs>
        <linearGradient id={`${gid}-vpcBg`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#fff8ee" />
          <stop offset="100%" stopColor="#e8dcc8" />
        </linearGradient>
      </defs>
      <rect width="240" height="160" fill={`url(#${gid}-vpcBg)`} />
      <rect x="8" y="8" width="224" height="144" fill="#fffbf5" stroke={border} strokeWidth="2" rx="4" />
      <rect x="8" y="8" width="224" height="28" fill={accent} opacity="0.15" />
      <line x1="8" y1="36" x2="232" y2="36" stroke={border} strokeWidth="2" />
      {[0, 1, 2, 3, 4, 5].map((i) => (
        <rect
          key={i}
          x={14 + i * 36}
          y="10"
          width="18"
          height="18"
          fill={i % 2 === 0 ? "#c04050" : "#3a5a88"}
          opacity="0.85"
        />
      ))}
      <rect x="170" y="48" width="52" height="62" fill="#fff6df" stroke={border} strokeWidth="2" strokeDasharray="4 3" />
      <text x="196" y="82" textAnchor="middle" fontSize="28">📮</text>
      <text x="196" y="100" textAnchor="middle" fontSize="8" fill={accent} fontFamily="Georgia, serif">
        POST
      </text>
      <line x1="24" y1="55" x2="150" y2="55" stroke={border} strokeWidth="1.5" opacity="0.4" />
      <line x1="24" y1="72" x2="130" y2="72" stroke={border} strokeWidth="1.5" opacity="0.3" />
      <line x1="24" y1="89" x2="140" y2="89" stroke={border} strokeWidth="1.5" opacity="0.25" />
      <text x="120" y="130" textAnchor="middle" fontSize="11" fill={accent} fontFamily="Georgia, serif">
        with love from afar
      </text>
    </svg>
  );
}

function ChampagneScene({ accent, border, gid }: SceneProps) {
  return (
    <svg viewBox="0 0 240 160" preserveAspectRatio="xMidYMid slice" className="h-full w-full" aria-hidden>
      <defs>
        <linearGradient id={`${gid}-champBg`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#fff6d8" />
          <stop offset="100%" stopColor="#e8d4a0" />
        </linearGradient>
      </defs>
      <rect width="240" height="160" fill={`url(#${gid}-champBg)`} />
      {Array.from({ length: 14 }, (_, i) => (
        <motion.circle
          key={i}
          cx={30 + ((i * 47) % 180)}
          cy={120 - ((i * 23) % 90)}
          r={2 + (i % 3)}
          fill="#fff"
          opacity="0.7"
          animate={{ y: [0, -40], opacity: [0.7, 0] }}
          transition={{ duration: 2.5 + i * 0.2, repeat: Infinity, delay: i * 0.15 }}
        />
      ))}
      <motion.g
        animate={{ y: [0, -3, 0] }}
        transition={{ duration: 2.8, repeat: Infinity, ease: "easeInOut" }}
      >
        <path d="M75 95 L85 55 L95 95 Z" fill="#f8f0e0" stroke={border} strokeWidth="2" />
        <path d="M145 95 L155 55 L165 95 Z" fill="#f8f0e0" stroke={border} strokeWidth="2" />
        <rect x="72" y="95" width="26" height="8" rx="2" fill={accent} />
        <rect x="142" y="95" width="26" height="8" rx="2" fill={accent} />
        <path d="M88 55 Q120 35 152 55" fill="none" stroke="#ffd166" strokeWidth="3" />
        <circle cx="120" cy="38" r="6" fill="#ffd166" />
      </motion.g>
      <text x="120" y="130" textAnchor="middle" fontSize="12" fill={accent} fontFamily="Georgia, serif" fontWeight="bold">
        cheers!
      </text>
    </svg>
  );
}

function CupcakePartyScene({ accent, border, gid }: SceneProps) {
  return (
    <svg viewBox="0 0 240 160" preserveAspectRatio="xMidYMid slice" className="h-full w-full" aria-hidden>
      <defs>
        <linearGradient id={`${gid}-cupBg`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#ffe4f0" />
          <stop offset="50%" stopColor="#fff0f8" />
          <stop offset="100%" stopColor="#e8f4ff" />
        </linearGradient>
      </defs>
      <rect width="240" height="160" fill={`url(#${gid}-cupBg)`} />
      {[
        "#ff6b8a", "#ffd166", "#6bcBff", "#c084fc", "#7ed957", "#ff9f68",
      ].map((c, i) => (
        <circle
          key={i}
          cx={25 + ((i * 41) % 190)}
          cy={20 + ((i * 17) % 50)}
          r="3"
          fill={c}
        />
      ))}
      <motion.g
        animate={{ y: [0, -4, 0] }}
        transition={{ duration: 2.2, repeat: Infinity, ease: "easeInOut" }}
      >
        <path d="M85 110 L95 70 L105 110 Z" fill="#f4c4a0" stroke={border} strokeWidth="2" />
        <ellipse cx="95" cy="68" rx="22" ry="14" fill="#ffb4c8" />
        <circle cx="88" cy="62" r="4" fill="#ff6b8a" />
        <circle cx="100" cy="60" r="3" fill="#ffd166" />
        <circle cx="95" cy="55" r="3" fill="#6bcBff" />
        <rect x="88" y="48" width="3" height="10" fill="#ff6b8a" />
        <path d="M135 110 L145 70 L155 110 Z" fill="#f4c4a0" stroke={border} strokeWidth="2" />
        <ellipse cx="145" cy="68" rx="22" ry="14" fill="#c5d4ff" />
        <circle cx="138" cy="62" r="4" fill="#c084fc" />
        <circle cx="150" cy="60" r="3" fill="#ff6b8a" />
        <rect x="143" y="48" width="3" height="10" fill="#ffd166" />
      </motion.g>
      <text x="120" y="135" textAnchor="middle" fontSize="32">🎈</text>
    </svg>
  );
}

function CosmicLoveScene({ gid }: SceneProps) {
  return (
    <svg viewBox="0 0 240 160" preserveAspectRatio="xMidYMid slice" className="h-full w-full" aria-hidden>
      <defs>
        <linearGradient id={`${gid}-cosBg`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#2a1848" />
          <stop offset="50%" stopColor="#4a2868" />
          <stop offset="100%" stopColor="#6a3878" />
        </linearGradient>
        <radialGradient id={`${gid}-cosGlow`} cx="50%" cy="45%" r="45%">
          <stop offset="0%" stopColor="#e8b86d" stopOpacity="0.5" />
          <stop offset="100%" stopColor="#e8b86d" stopOpacity="0" />
        </radialGradient>
      </defs>
      <rect width="240" height="160" fill={`url(#${gid}-cosBg)`} />
      <ellipse cx="120" cy="80" rx="80" ry="55" fill={`url(#${gid}-cosGlow)`} />
      {Array.from({ length: 24 }, (_, i) => (
        <motion.circle
          key={i}
          cx={10 + ((i * 43) % 220)}
          cy={8 + ((i * 29) % 100)}
          r={i % 5 === 0 ? 2 : 1.2}
          fill="#ffe9a8"
          animate={{ opacity: [0.2, 1, 0.2] }}
          transition={{ duration: 1.6 + (i % 4) * 0.3, repeat: Infinity, delay: i * 0.08 }}
        />
      ))}
      <motion.path
        d="M120 95 C120 78 98 78 98 92 C98 108 120 125 120 125 C120 125 142 108 142 92 C142 78 120 78 120 95 Z"
        fill="#ff8fab"
        animate={{ scale: [1, 1.08, 1] }}
        transition={{ duration: 2.5, repeat: Infinity }}
        style={{ transformOrigin: "120px 100px" }}
      />
      <motion.text
        x="120"
        y="55"
        textAnchor="middle"
        fontSize="28"
        animate={{ rotate: [0, 15, 0] }}
        transition={{ duration: 4, repeat: Infinity }}
        style={{ transformOrigin: "120px 55px" }}
      >
        💫
      </motion.text>
    </svg>
  );
}

function PumpkinFace({
  cx,
  cy,
  rx,
  ry,
  fill,
}: {
  cx: number;
  cy: number;
  rx: number;
  ry: number;
  fill: string;
}) {
  return (
    <g>
      <ellipse cx={cx} cy={cy + 6} rx={rx + 4} ry={6} fill="#1a1020" opacity="0.28" />
      <ellipse cx={cx} cy={cy} rx={rx} ry={ry} fill={fill} />
      <ellipse cx={cx - rx * 0.28} cy={cy - ry * 0.25} rx={rx * 0.22} ry={ry * 0.18} fill="#fff" opacity="0.22" />
      <motion.g
        animate={{ opacity: [0.55, 1, 0.7, 1, 0.55] }}
        transition={{ duration: 1.6, repeat: Infinity, ease: "easeInOut" }}
      >
        <path
          d={`M${cx - rx * 0.38} ${cy - ry * 0.08} l${rx * 0.16} ${ry * 0.22} l${rx * 0.16} ${-ry * 0.22} z`}
          fill="#2a1408"
        />
        <path
          d={`M${cx + rx * 0.06} ${cy - ry * 0.08} l${rx * 0.16} ${ry * 0.22} l${rx * 0.16} ${-ry * 0.22} z`}
          fill="#2a1408"
        />
        <path
          d={`M${cx - rx * 0.28} ${cy + ry * 0.28} Q${cx} ${cy + ry * 0.55} ${cx + rx * 0.28} ${cy + ry * 0.28}`}
          fill="none"
          stroke="#2a1408"
          strokeWidth="2.2"
          strokeLinecap="round"
        />
        <ellipse cx={cx} cy={cy + ry * 0.18} rx={rx * 0.12} ry={ry * 0.08} fill="#ffb347" opacity="0.85" />
      </motion.g>
      <path
        d={`M${cx - 8} ${cy - ry * 0.7} Q${cx} ${cy - ry - 10} ${cx + 8} ${cy - ry * 0.7}`}
        fill="none"
        stroke="#3a2418"
        strokeWidth="2"
      />
      <rect x={cx - 3} y={cy - ry - 14} width="6" height="12" rx="2" fill="#5a8a32" />
    </g>
  );
}

function PumpkinPatchScene({ gid }: SceneProps) {
  const leaves = [
    { x: 30, delay: 0 },
    { x: 90, delay: 0.8 },
    { x: 150, delay: 1.4 },
    { x: 200, delay: 0.3 },
  ];
  return (
    <svg viewBox="0 0 240 160" preserveAspectRatio="xMidYMid slice" className="h-full w-full" aria-hidden>
      <defs>
        <linearGradient id={`${gid}-pkBg`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#1a1028" />
          <stop offset="55%" stopColor="#3a2058" />
          <stop offset="100%" stopColor="#ff8a2a" />
        </linearGradient>
        <radialGradient id={`${gid}-pkMoon`} cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#fff4c8" />
          <stop offset="45%" stopColor="#ffd27a" />
          <stop offset="100%" stopColor="#ffd27a" stopOpacity="0" />
        </radialGradient>
      </defs>
      <rect width="240" height="160" fill={`url(#${gid}-pkBg)`} />
      {[18, 42, 70, 110, 210].map((x, i) => (
        <motion.circle
          key={x}
          cx={x}
          cy={16 + (i % 3) * 10}
          r={i % 2 === 0 ? 1.2 : 1.8}
          fill="#fff6df"
          animate={{ opacity: [0.2, 1, 0.25] }}
          transition={{ duration: 1.8 + i * 0.2, repeat: Infinity, delay: i * 0.15 }}
        />
      ))}
      <motion.circle
        cx="188"
        cy="34"
        r="34"
        fill={`url(#${gid}-pkMoon)`}
        animate={{ opacity: [0.65, 1, 0.75] }}
        transition={{ duration: 2.4, repeat: Infinity, ease: "easeInOut" }}
      />
      <circle cx="188" cy="34" r="16" fill="#ffe7a8" />
      {leaves.map((leaf) => (
        <motion.ellipse
          key={leaf.x}
          cx={leaf.x}
          cy={-8}
          rx="5"
          ry="3"
          fill="#c45a12"
          animate={{ y: [0, 170], x: [0, 12, -8, 6], rotate: [0, 80, 160] }}
          transition={{
            duration: 5.5,
            repeat: Infinity,
            ease: "linear",
            delay: leaf.delay,
          }}
        />
      ))}
      <ellipse cx="120" cy="152" rx="120" ry="22" fill="#2a1840" />
      <ellipse cx="120" cy="148" rx="100" ry="12" fill="#3d2458" opacity="0.7" />
      <PumpkinFace cx={68} cy={118} rx={26} ry={20} fill="#e07a18" />
      <PumpkinFace cx={120} cy={106} rx={32} ry={26} fill="#f08a20" />
      <PumpkinFace cx={170} cy={122} rx={22} ry={16} fill="#c45a12" />
      <motion.ellipse
        cx="120"
        cy="150"
        rx="90"
        ry="10"
        fill="#fff"
        animate={{ opacity: [0.05, 0.16, 0.05], x: [0, 8, 0] }}
        transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
      />
    </svg>
  );
}

function GhostBody({
  x,
  fill,
  eye,
}: {
  x: number;
  fill: string;
  eye: string;
}) {
  return (
    <g transform={`translate(${x} 0)`}>
      <path
        d="M0 52 C0 8 52 8 52 52 L52 64 L42 54 L32 64 L22 54 L12 64 L0 54 Z"
        fill={fill}
      />
      <ellipse cx="16" cy="18" rx="8" ry="6" fill="#fff" opacity="0.35" />
      <motion.g
        animate={{ scaleY: [1, 0.15, 1] }}
        transition={{ duration: 3.2, repeat: Infinity, ease: "easeInOut" }}
        style={{ transformOrigin: "26px 32px" }}
      >
        <circle cx="18" cy="32" r="3.4" fill={eye} />
        <circle cx="36" cy="32" r="3.4" fill={eye} />
      </motion.g>
      <path d="M22 44 Q27 50 32 44" fill="none" stroke="#7a4ea8" strokeWidth="1.8" />
    </g>
  );
}

function FriendlyGhostScene({ gid }: SceneProps) {
  return (
    <svg viewBox="0 0 240 160" preserveAspectRatio="xMidYMid slice" className="h-full w-full" aria-hidden>
      <defs>
        <linearGradient id={`${gid}-ghBg`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#120c22" />
          <stop offset="100%" stopColor="#6a4890" />
        </linearGradient>
        <radialGradient id={`${gid}-ghMoon`} cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#fff" stopOpacity="0.9" />
          <stop offset="100%" stopColor="#c9b8e8" stopOpacity="0" />
        </radialGradient>
      </defs>
      <rect width="240" height="160" fill={`url(#${gid}-ghBg)`} />
      {[24, 60, 100, 200, 220].map((x, i) => (
        <motion.circle
          key={x}
          cx={x}
          cy={20 + (i % 4) * 12}
          r="1.3"
          fill="#fff"
          animate={{ opacity: [0.15, 0.9, 0.2] }}
          transition={{ duration: 2 + i * 0.3, repeat: Infinity }}
        />
      ))}
      <circle cx="196" cy="36" r="28" fill={`url(#${gid}-ghMoon)`} />
      <circle cx="196" cy="36" r="14" fill="#f4e8ff" />
      <motion.g
        animate={{ y: [0, -10, 0], x: [0, 4, 0] }}
        transition={{ duration: 3.2, repeat: Infinity, ease: "easeInOut" }}
      >
        <GhostBody x={78} fill="#fff8f2" eye="#3a2860" />
      </motion.g>
      <motion.g
        animate={{ y: [4, -6, 4], x: [0, -6, 0] }}
        transition={{ duration: 3.8, repeat: Infinity, ease: "easeInOut", delay: 0.4 }}
        opacity={0.72}
      >
        <g transform="scale(0.62)">
          <GhostBody x={40} fill="#efe4ff" eye="#5a3a88" />
        </g>
      </motion.g>
      <motion.ellipse
        cx="40"
        cy="140"
        rx="70"
        ry="14"
        fill="#fff"
        animate={{ x: [0, 140, 0], opacity: [0.04, 0.14, 0.04] }}
        transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
      />
    </svg>
  );
}

function Bat({ delay }: { delay: number }) {
  return (
    <motion.g
      animate={{
        x: [-30, 260],
        y: [0, -16, 8, -10, 0],
      }}
      transition={{
        duration: 6.5,
        repeat: Infinity,
        ease: "linear",
        delay,
      }}
    >
      <motion.g
        animate={{ scaleY: [1, 0.35, 1] }}
        transition={{ duration: 0.28, repeat: Infinity, ease: "easeInOut", delay }}
        style={{ transformOrigin: "0px 0px" }}
      >
        <path
          d="M0 0 C-10 -8 -18 -2 -22 2 C-14 1 -8 3 0 2 C8 3 14 1 22 2 C18 -2 10 -8 0 0 Z"
          fill="#1a1020"
        />
      </motion.g>
    </motion.g>
  );
}

function MoonlitBatsScene({ gid }: SceneProps) {
  return (
    <svg viewBox="0 0 240 160" preserveAspectRatio="xMidYMid slice" className="h-full w-full" aria-hidden>
      <defs>
        <linearGradient id={`${gid}-btBg`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#0c0816" />
          <stop offset="100%" stopColor="#3d2458" />
        </linearGradient>
        <radialGradient id={`${gid}-btGlow`} cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#ffd27a" />
          <stop offset="40%" stopColor="#ffb347" />
          <stop offset="100%" stopColor="#ffb347" stopOpacity="0" />
        </radialGradient>
      </defs>
      <rect width="240" height="160" fill={`url(#${gid}-btBg)`} />
      {[16, 40, 78, 120, 210].map((x, i) => (
        <motion.circle
          key={x}
          cx={x}
          cy={14 + (i % 3) * 16}
          r="1.2"
          fill="#fff6df"
          animate={{ opacity: [0.2, 1, 0.2] }}
          transition={{ duration: 1.6 + i * 0.25, repeat: Infinity }}
        />
      ))}
      <motion.circle
        cx="168"
        cy="46"
        r="42"
        fill={`url(#${gid}-btGlow)`}
        animate={{ opacity: [0.55, 0.95, 0.6] }}
        transition={{ duration: 2.8, repeat: Infinity }}
      />
      <circle cx="168" cy="46" r="22" fill="#ffc56a" />
      <g transform="translate(36 48)">
        <Bat delay={0} />
      </g>
      <g transform="translate(10 78) scale(0.75)">
        <Bat delay={1.6} />
      </g>
      <g transform="translate(80 36) scale(0.55)">
        <Bat delay={3.1} />
      </g>
      <ellipse cx="70" cy="148" rx="28" ry="16" fill="#e07a18" />
      <motion.ellipse
        cx="70"
        cy="146"
        rx="8"
        ry="5"
        fill="#ffb347"
        animate={{ opacity: [0.4, 1, 0.5] }}
        transition={{ duration: 1.2, repeat: Infinity }}
      />
      <rect x="67" y="128" width="6" height="10" rx="2" fill="#5a8a32" />
    </svg>
  );
}

function FallingFlakes({
  count = 8,
  color = "#fff",
}: {
  count?: number;
  color?: string;
}) {
  return (
    <>
      {Array.from({ length: count }, (_, i) => {
        const x = 12 + ((i * 31) % 216);
        return (
          <motion.circle
            key={i}
            cx={x}
            cy={-8}
            r={i % 3 === 0 ? 2.2 : 1.4}
            fill={color}
            animate={{
              y: [0, 175],
              x: [0, i % 2 === 0 ? 10 : -8, 4],
              opacity: [0, 1, 0.2],
            }}
            transition={{
              duration: 3.8 + (i % 4) * 0.7,
              repeat: Infinity,
              ease: "linear",
              delay: i * 0.35,
            }}
          />
        );
      })}
    </>
  );
}

function SnowyTreeScene({ gid }: SceneProps) {
  const ornaments = [
    { cx: 112, cy: 52, fill: "#c45a48" },
    { cx: 130, cy: 64, fill: "#d4a84a" },
    { cx: 104, cy: 78, fill: "#fff6df" },
    { cx: 136, cy: 88, fill: "#c45a48" },
    { cx: 118, cy: 98, fill: "#7ec8ff" },
    { cx: 96, cy: 112, fill: "#d4a84a" },
    { cx: 142, cy: 118, fill: "#fff6df" },
    { cx: 122, cy: 128, fill: "#c45a48" },
  ];
  return (
    <svg viewBox="0 0 240 160" preserveAspectRatio="xMidYMid slice" className="h-full w-full" aria-hidden>
      <defs>
        <linearGradient id={`${gid}-stBg`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#0e1c2c" />
          <stop offset="45%" stopColor="#243e58" />
          <stop offset="100%" stopColor="#d8e6f0" />
        </linearGradient>
        <radialGradient id={`${gid}-stGlow`} cx="50%" cy="30%" r="50%">
          <stop offset="0%" stopColor="#ffe7a8" stopOpacity="0.55" />
          <stop offset="100%" stopColor="#ffe7a8" stopOpacity="0" />
        </radialGradient>
      </defs>
      <rect width="240" height="160" fill={`url(#${gid}-stBg)`} />
      <ellipse cx="120" cy="36" rx="70" ry="40" fill={`url(#${gid}-stGlow)`} />
      {[22, 58, 95, 155, 198, 222].map((x, i) => (
        <motion.circle
          key={x}
          cx={x}
          cy={14 + (i % 3) * 10}
          r="1.2"
          fill="#fff6df"
          animate={{ opacity: [0.2, 1, 0.25] }}
          transition={{ duration: 1.7 + i * 0.2, repeat: Infinity }}
        />
      ))}
      <FallingFlakes count={9} />
      <ellipse cx="120" cy="152" rx="118" ry="18" fill="#eef4f8" />
      <ellipse cx="70" cy="148" rx="28" ry="8" fill="#fff" opacity="0.7" />
      <ellipse cx="175" cy="150" rx="22" ry="7" fill="#fff" opacity="0.65" />
      <motion.g
        animate={{ y: [0, -2, 0] }}
        transition={{ duration: 3.6, repeat: Infinity, ease: "easeInOut" }}
      >
        <path
          d="M120 22 L152 68 L138 68 L168 102 L148 102 L182 142 L58 142 L92 102 L72 102 L102 68 L88 68 Z"
          fill="#2a6a48"
        />
        <path
          d="M120 34 L140 64 L130 64 L152 92 L140 92 L160 128 L80 128 L100 92 L88 92 L110 64 L100 64 Z"
          fill="#348a58"
          opacity="0.85"
        />
        <rect x="114" y="140" width="12" height="14" rx="2" fill="#6b4a28" />
        {ornaments.map((o, i) => (
          <motion.circle
            key={`${o.cx}-${o.cy}`}
            cx={o.cx}
            cy={o.cy}
            r="3.4"
            fill={o.fill}
            animate={{ opacity: [0.45, 1, 0.5], scale: [0.9, 1.2, 0.9] }}
            transition={{ duration: 1.4 + i * 0.12, repeat: Infinity, delay: i * 0.1 }}
            style={{ transformOrigin: `${o.cx}px ${o.cy}px` }}
          />
        ))}
        <motion.polygon
          points="120,12 125,24 138,24 128,32 132,44 120,36 108,44 112,32 102,24 115,24"
          fill="#ffe7a8"
          animate={{ opacity: [0.7, 1, 0.75], scale: [0.94, 1.1, 0.94], rotate: [0, 6, 0] }}
          transition={{ duration: 2.4, repeat: Infinity }}
          style={{ transformOrigin: "120px 28px" }}
        />
      </motion.g>
      <motion.rect
        x="48"
        y="132"
        width="18"
        height="16"
        rx="2"
        fill="#c45a48"
        animate={{ y: [0, -3, 0] }}
        transition={{ duration: 2.2, repeat: Infinity, delay: 0.3 }}
      />
      <rect x="54" y="128" width="6" height="8" fill="#d4a84a" />
      <motion.rect
        x="178"
        y="134"
        width="16"
        height="14"
        rx="2"
        fill="#2f6b4a"
        animate={{ y: [0, -2, 0] }}
        transition={{ duration: 2.6, repeat: Infinity, delay: 0.6 }}
      />
      <rect x="183" y="130" width="6" height="8" fill="#d4a84a" />
    </svg>
  );
}

function SantaSleighScene({ gid }: SceneProps) {
  return (
    <svg viewBox="0 0 240 160" preserveAspectRatio="xMidYMid slice" className="h-full w-full" aria-hidden>
      <defs>
        <linearGradient id={`${gid}-ssBg`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#08101f" />
          <stop offset="55%" stopColor="#1e3468" />
          <stop offset="100%" stopColor="#7a94c0" />
        </linearGradient>
        <radialGradient id={`${gid}-ssMoon`} cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#fff8dc" />
          <stop offset="50%" stopColor="#ffe7a8" />
          <stop offset="100%" stopColor="#ffe7a8" stopOpacity="0" />
        </radialGradient>
      </defs>
      <rect width="240" height="160" fill={`url(#${gid}-ssBg)`} />
      {[16, 40, 72, 110, 160, 200, 228].map((x, i) => (
        <motion.circle
          key={x}
          cx={x}
          cy={10 + (i % 4) * 12}
          r="1.15"
          fill="#fff6df"
          animate={{ opacity: [0.15, 1, 0.2] }}
          transition={{ duration: 1.8 + i * 0.2, repeat: Infinity }}
        />
      ))}
      <motion.circle
        cx="198"
        cy="32"
        r="36"
        fill={`url(#${gid}-ssMoon)`}
        animate={{ opacity: [0.6, 1, 0.7] }}
        transition={{ duration: 3, repeat: Infinity }}
      />
      <circle cx="198" cy="32" r="16" fill="#fff4c8" />
      <FallingFlakes count={7} color="#e8f0ff" />
      <ellipse cx="120" cy="152" rx="130" ry="16" fill="#c8d8ec" opacity="0.55" />
      <motion.g
        animate={{ x: [-50, 270], y: [0, -8, 4, -6, 0] }}
        transition={{ duration: 9, repeat: Infinity, ease: "linear" }}
      >
        <g transform="translate(0 48)">
          {[0, 22, 44].map((dx, i) => (
            <g key={dx} transform={`translate(${dx} ${i % 2})`}>
              <ellipse cx="10" cy="22" rx="9" ry="5.5" fill="#f5f0e8" />
              <ellipse cx="4" cy="20" rx="4" ry="3" fill="#f5f0e8" />
              <motion.path
                d="M16 16 Q22 8 20 18"
                fill="none"
                stroke="#c45a48"
                strokeWidth="1.5"
                animate={{
                  d: [
                    "M16 16 Q22 8 20 18",
                    "M16 16 Q24 12 20 18",
                    "M16 16 Q22 8 20 18",
                  ],
                }}
                transition={{ duration: 0.35, repeat: Infinity }}
              />
              <circle cx="2" cy="20" r="1.6" fill="#c45a48" />
            </g>
          ))}
          <path d="M68 20 L128 26 L128 52 L74 58 Z" fill="#b84838" />
          <path d="M68 52 Q100 62 128 52" fill="none" stroke="#8b5e34" strokeWidth="3.5" strokeLinecap="round" />
          <ellipse cx="98" cy="40" rx="18" ry="14" fill="#c45a48" />
          <circle cx="98" cy="22" r="11" fill="#f0c8a8" />
          <path d="M87 16 Q98 2 109 16 L109 20 L87 20 Z" fill="#c45a48" />
          <path d="M87 20 L109 20" stroke="#fff" strokeWidth="3.5" strokeLinecap="round" />
          <circle cx="111" cy="10" r="3.5" fill="#fff" />
          <ellipse cx="98" cy="30" rx="12" ry="8" fill="#fff" />
          <circle cx="93" cy="20" r="1.4" fill="#2a1810" />
          <circle cx="103" cy="20" r="1.4" fill="#2a1810" />
          <circle cx="90" cy="24" r="2.2" fill="#f09090" opacity="0.7" />
          <circle cx="106" cy="24" r="2.2" fill="#f09090" opacity="0.7" />
          <path d="M96 24 L100 26 L96 27" fill="#c45a48" />
          <rect x="84" y="34" width="10" height="8" rx="1" fill="#2f6b4a" />
          <rect x="102" y="36" width="10" height="8" rx="1" fill="#d4a84a" />
          <motion.g
            animate={{ y: [0, 12, 24], opacity: [0.85, 0.5, 0] }}
            transition={{ duration: 1.4, repeat: Infinity }}
          >
            <rect x="94" y="58" width="8" height="8" rx="1" fill="#2f6b4a" />
            <rect x="96" y="56" width="4" height="4" fill="#d4a84a" />
          </motion.g>
        </g>
      </motion.g>
      <path d="M20 140 L34 110 L48 140 Z" fill="#1a3028" opacity="0.75" />
      <path d="M200 145 L214 118 L228 145 Z" fill="#1a3028" opacity="0.7" />
    </svg>
  );
}

function JollySantaScene({ gid }: SceneProps) {
  return (
    <svg viewBox="0 0 240 160" preserveAspectRatio="xMidYMid slice" className="h-full w-full" aria-hidden>
      <defs>
        <linearGradient id={`${gid}-jsBg`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#2a100c" />
          <stop offset="45%" stopColor="#6a2818" />
          <stop offset="100%" stopColor="#e8a878" />
        </linearGradient>
        <radialGradient id={`${gid}-jsGlow`} cx="50%" cy="40%" r="50%">
          <stop offset="0%" stopColor="#ffe7a8" stopOpacity="0.55" />
          <stop offset="100%" stopColor="#ffe7a8" stopOpacity="0" />
        </radialGradient>
      </defs>
      <rect width="240" height="160" fill={`url(#${gid}-jsBg)`} />
      <ellipse cx="120" cy="70" rx="90" ry="55" fill={`url(#${gid}-jsGlow)`} />
      {[24, 55, 90, 150, 190, 220].map((x, i) => (
        <motion.circle
          key={x}
          cx={x}
          cy={12 + (i % 3) * 10}
          r="1.2"
          fill="#fff6df"
          animate={{ opacity: [0.2, 1, 0.25] }}
          transition={{ duration: 1.7 + i * 0.2, repeat: Infinity }}
        />
      ))}
      <FallingFlakes count={8} />
      <ellipse cx="120" cy="154" rx="110" ry="14" fill="#f0d8b8" opacity="0.55" />

      {/* gift sack */}
      <motion.g
        animate={{ y: [0, -2, 0] }}
        transition={{ duration: 2.8, repeat: Infinity, ease: "easeInOut" }}
      >
        <ellipse cx="48" cy="128" rx="22" ry="16" fill="#2f6b4a" />
        <path d="M32 118 Q48 108 64 118" fill="#3f8a58" />
        <rect x="36" y="112" width="12" height="10" rx="1" fill="#c45a48" />
        <rect x="50" y="114" width="10" height="9" rx="1" fill="#d4a84a" />
      </motion.g>

      <motion.g
        animate={{ y: [0, -3, 0] }}
        transition={{ duration: 3.2, repeat: Infinity, ease: "easeInOut" }}
      >
        {/* body */}
        <ellipse cx="120" cy="128" rx="42" ry="28" fill="#c45a48" />
        <ellipse cx="120" cy="118" rx="36" ry="18" fill="#d46858" />
        <rect x="112" y="108" width="16" height="22" fill="#fff6df" />
        <circle cx="120" cy="118" r="4" fill="#d4a84a" />

        {/* head */}
        <circle cx="120" cy="68" r="28" fill="#f0c8a8" />
        {/* hat */}
        <path d="M92 58 Q120 8 148 58 Z" fill="#c45a48" />
        <ellipse cx="120" cy="58" rx="30" ry="8" fill="#fff" />
        <motion.circle
          cx="148"
          cy="22"
          r="7"
          fill="#fff"
          animate={{ y: [0, 3, 0], x: [0, 2, 0] }}
          transition={{ duration: 1.6, repeat: Infinity }}
        />
        {/* beard */}
        <path
          d="M96 72 Q100 110 120 118 Q140 110 144 72 Q132 88 120 90 Q108 88 96 72 Z"
          fill="#fff"
        />
        <ellipse cx="120" cy="78" rx="14" ry="8" fill="#f0c8a8" />
        {/* face */}
        <circle cx="108" cy="66" r="3.2" fill="#f09090" opacity="0.75" />
        <circle cx="132" cy="66" r="3.2" fill="#f09090" opacity="0.75" />
        <motion.g
          animate={{ scaleY: [1, 0.12, 1, 1, 1] }}
          transition={{ duration: 3.8, repeat: Infinity, times: [0, 0.08, 0.16, 0.5, 1] }}
          style={{ transformOrigin: "112px 62px" }}
        >
          <circle cx="112" cy="62" r="2.4" fill="#2a1810" />
        </motion.g>
        <motion.path
          d="M126 60 Q132 58 136 62"
          fill="none"
          stroke="#2a1810"
          strokeWidth="2"
          strokeLinecap="round"
          animate={{
            d: [
              "M126 60 Q132 58 136 62",
              "M126 60 Q132 62 136 60",
              "M126 60 Q132 58 136 62",
            ],
          }}
          transition={{ duration: 3.8, repeat: Infinity }}
        />
        <ellipse cx="120" cy="72" rx="5" ry="3.5" fill="#e07060" />
        <path
          d="M112 82 Q120 88 128 82"
          fill="none"
          stroke="#c45a48"
          strokeWidth="2"
          strokeLinecap="round"
        />

        {/* arms + mittens */}
        <motion.g
          animate={{ rotate: [0, 12, 0] }}
          transition={{ duration: 1.4, repeat: Infinity }}
          style={{ transformOrigin: "78px 110px" }}
        >
          <path
            d="M88 108 Q70 100 62 88"
            fill="none"
            stroke="#c45a48"
            strokeWidth="10"
            strokeLinecap="round"
          />
          <circle cx="60" cy="86" r="7" fill="#fff" />
        </motion.g>
        <motion.g
          animate={{ rotate: [0, -10, 0] }}
          transition={{ duration: 1.4, repeat: Infinity, delay: 0.2 }}
          style={{ transformOrigin: "162px 110px" }}
        >
          <path
            d="M152 108 Q170 100 178 88"
            fill="none"
            stroke="#c45a48"
            strokeWidth="10"
            strokeLinecap="round"
          />
          <circle cx="180" cy="86" r="7" fill="#fff" />
        </motion.g>
      </motion.g>

      {/* ho ho ho */}
      {[
        { x: 178, y: 48, t: "HO", d: 0 },
        { x: 198, y: 68, t: "HO", d: 0.35 },
        { x: 182, y: 90, t: "HO", d: 0.7 },
      ].map((b) => (
        <motion.text
          key={b.y}
          x={b.x}
          y={b.y}
          textAnchor="middle"
          fontSize="11"
          fontWeight="700"
          fill="#ffe7a8"
          animate={{ opacity: [0.2, 1, 0.25], y: [b.y, b.y - 6, b.y], scale: [0.9, 1.1, 0.9] }}
          transition={{ duration: 2.2, repeat: Infinity, delay: b.d }}
          style={{ transformOrigin: `${b.x}px ${b.y}px` }}
        >
          {b.t}
        </motion.text>
      ))}

      <motion.rect
        x="188"
        y="118"
        width="22"
        height="20"
        rx="3"
        fill="#2f6b4a"
        animate={{ y: [0, -4, 0] }}
        transition={{ duration: 2.4, repeat: Infinity, delay: 0.4 }}
      />
      <rect x="195" y="118" width="8" height="20" fill="#d4a84a" />
      <rect x="188" y="126" width="22" height="5" fill="#d4a84a" />
    </svg>
  );
}

function MistletoeScene({ gid }: SceneProps) {
  return (
    <svg viewBox="0 0 240 160" preserveAspectRatio="xMidYMid slice" className="h-full w-full" aria-hidden>
      <defs>
        <linearGradient id={`${gid}-mtBg`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#e6f0e2" />
          <stop offset="50%" stopColor="#fff8f4" />
          <stop offset="100%" stopColor="#ffe0e8" />
        </linearGradient>
        <radialGradient id={`${gid}-mtBlush`} cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#ffb0c0" stopOpacity="0.45" />
          <stop offset="100%" stopColor="#ffb0c0" stopOpacity="0" />
        </radialGradient>
      </defs>
      <rect width="240" height="160" fill={`url(#${gid}-mtBg)`} />
      <ellipse cx="120" cy="120" rx="80" ry="36" fill={`url(#${gid}-mtBlush)`} />
      {[30, 70, 170, 210].map((x, i) => (
        <motion.circle
          key={x}
          cx={x}
          cy={40 + (i % 2) * 30}
          r="2"
          fill="#ffb0c0"
          animate={{ y: [0, -10, 0], opacity: [0.3, 0.9, 0.3] }}
          transition={{ duration: 2.4 + i * 0.3, repeat: Infinity }}
        />
      ))}
      <rect x="116" y="4" width="8" height="22" rx="2" fill="#8b5e34" />
      <motion.g
        animate={{ rotate: [-4, 4, -4] }}
        transition={{ duration: 3.2, repeat: Infinity, ease: "easeInOut" }}
        style={{ transformOrigin: "120px 28px" }}
      >
        <ellipse cx="96" cy="52" rx="30" ry="16" fill="#5a8a48" transform="rotate(-28 96 52)" />
        <ellipse cx="144" cy="52" rx="30" ry="16" fill="#6a9a58" transform="rotate(28 144 52)" />
        <ellipse cx="108" cy="68" rx="22" ry="14" fill="#4a7a38" transform="rotate(-12 108 68)" />
        <ellipse cx="132" cy="68" rx="22" ry="14" fill="#5a8a48" transform="rotate(12 132 68)" />
        <ellipse cx="120" cy="78" rx="20" ry="12" fill="#6a9a58" />
        {[
          [110, 70],
          [126, 74],
          [118, 82],
          [120, 66],
        ].map(([cx, cy], i) => (
          <motion.circle
            key={`${cx}-${cy}`}
            cx={cx}
            cy={cy}
            r={i === 3 ? 4.5 : 5}
            fill={i % 2 === 0 ? "#c45a68" : "#a83848"}
            animate={{ scale: [1, 1.12, 1] }}
            transition={{ duration: 1.8, repeat: Infinity, delay: i * 0.2 }}
            style={{ transformOrigin: `${cx}px ${cy}px` }}
          />
        ))}
      </motion.g>
      <motion.path
        d="M120 92 Q120 108 120 122"
        fill="none"
        stroke="#c45a68"
        strokeWidth="2"
        strokeDasharray="3 5"
        animate={{ opacity: [0.25, 1, 0.25], pathLength: [0.4, 1, 0.4] }}
        transition={{ duration: 2.2, repeat: Infinity }}
      />
      <motion.g
        animate={{ y: [0, -8, 0], scale: [0.92, 1.08, 0.92] }}
        transition={{ duration: 2.4, repeat: Infinity }}
        style={{ transformOrigin: "120px 138px" }}
      >
        <path
          d="M120 128 C112 120 100 126 104 136 C108 144 120 150 120 150 C120 150 132 144 136 136 C140 126 128 120 120 128 Z"
          fill="#e87890"
        />
      </motion.g>
    </svg>
  );
}

function GingerbreadHouseScene({ gid }: SceneProps) {
  return (
    <svg viewBox="0 0 240 160" preserveAspectRatio="xMidYMid slice" className="h-full w-full" aria-hidden>
      <defs>
        <linearGradient id={`${gid}-ghBg`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#fff8e8" />
          <stop offset="55%" stopColor="#ffe4b8" />
          <stop offset="100%" stopColor="#e8b878" />
        </linearGradient>
      </defs>
      <rect width="240" height="160" fill={`url(#${gid}-ghBg)`} />
      <FallingFlakes count={6} color="#fff" />
      <ellipse cx="120" cy="150" rx="105" ry="14" fill="#d4a868" opacity="0.45" />
      <motion.g
        animate={{ y: [0, -2, 0] }}
        transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
      >
        <path d="M62 92 L120 28 L178 92 Z" fill="#fff" />
        <path d="M70 92 L120 40 L170 92 Z" fill="#fff8f0" />
        <rect x="74" y="90" width="92" height="52" fill="#c4894a" />
        <rect x="74" y="90" width="92" height="8" fill="#a87038" />
        <rect x="108" y="110" width="24" height="32" rx="2" fill="#6b4420" />
        <circle cx="128" cy="126" r="2" fill="#d4a84a" />
        <motion.rect
          x="86"
          y="100"
          width="16"
          height="14"
          rx="2"
          fill="#7ec8ff"
          animate={{ opacity: [0.55, 1, 0.6] }}
          transition={{ duration: 2, repeat: Infinity }}
        />
        <motion.rect
          x="138"
          y="100"
          width="16"
          height="14"
          rx="2"
          fill="#7ec8ff"
          animate={{ opacity: [0.6, 1, 0.55] }}
          transition={{ duration: 2.2, repeat: Infinity, delay: 0.4 }}
        />
        <path d="M62 92 Q120 76 178 92" fill="none" stroke="#fff" strokeWidth="7" strokeLinecap="round" />
        {[80, 96, 112, 128, 144, 160].map((x, i) => (
          <motion.circle
            key={x}
            cx={x}
            cy="86"
            r="4.5"
            fill={i % 3 === 0 ? "#ff6b8a" : i % 3 === 1 ? "#7ed957" : "#6bcBff"}
            animate={{ y: [0, -3, 0], scale: [1, 1.1, 1] }}
            transition={{ duration: 1.6 + i * 0.1, repeat: Infinity, delay: i * 0.12 }}
            style={{ transformOrigin: `${x}px 86px` }}
          />
        ))}
        <motion.circle
          cx="120"
          cy="52"
          r="6"
          fill="#c45a48"
          animate={{ scale: [1, 1.18, 1] }}
          transition={{ duration: 1.6, repeat: Infinity }}
          style={{ transformOrigin: "120px 52px" }}
        />
        <rect x="42" y="118" width="14" height="22" rx="2" fill="#e8a0b0" />
        <rect x="184" y="120" width="14" height="20" rx="2" fill="#90d0a0" />
      </motion.g>
      {[50, 190].map((x, i) => (
        <motion.ellipse
          key={x}
          cx={x}
          cy={30 + i * 8}
          rx="4"
          ry="2.5"
          fill="#ff8aa0"
          animate={{ y: [0, 8, 0], rotate: [0, 20, 0] }}
          transition={{ duration: 2.8, repeat: Infinity, delay: i }}
        />
      ))}
    </svg>
  );
}

function NorthernLightsScene({ gid }: SceneProps) {
  return (
    <svg viewBox="0 0 240 160" preserveAspectRatio="xMidYMid slice" className="h-full w-full" aria-hidden>
      <defs>
        <linearGradient id={`${gid}-nlBg`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#060e1c" />
          <stop offset="50%" stopColor="#142848" />
          <stop offset="100%" stopColor="#1a3830" />
        </linearGradient>
        <linearGradient id={`${gid}-nlAur`} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#5ec4a0" stopOpacity="0" />
          <stop offset="30%" stopColor="#5ec4a0" stopOpacity="0.75" />
          <stop offset="55%" stopColor="#7ab8ff" stopOpacity="0.6" />
          <stop offset="80%" stopColor="#a78bfa" stopOpacity="0.5" />
          <stop offset="100%" stopColor="#a78bfa" stopOpacity="0" />
        </linearGradient>
        <linearGradient id={`${gid}-nlAur2`} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#7ab8ff" stopOpacity="0" />
          <stop offset="40%" stopColor="#5ec4a0" stopOpacity="0.45" />
          <stop offset="100%" stopColor="#c4a0ff" stopOpacity="0" />
        </linearGradient>
      </defs>
      <rect width="240" height="160" fill={`url(#${gid}-nlBg)`} />
      {[20, 48, 80, 120, 160, 200, 225].map((x, i) => (
        <motion.circle
          key={x}
          cx={x}
          cy={10 + (i % 4) * 11}
          r="1.15"
          fill="#fff6df"
          animate={{ opacity: [0.15, 1, 0.2] }}
          transition={{ duration: 1.9 + i * 0.2, repeat: Infinity }}
        />
      ))}
      <motion.path
        d="M-20 46 Q50 12 110 44 T250 36 L250 72 Q180 96 110 70 T-20 84 Z"
        fill={`url(#${gid}-nlAur)`}
        animate={{ opacity: [0.35, 0.9, 0.4], x: [0, 14, 0], y: [0, -4, 0] }}
        transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
      />
      <motion.path
        d="M-10 70 Q70 40 130 66 T250 58 L250 88 Q170 108 120 86 T-10 98 Z"
        fill={`url(#${gid}-nlAur2)`}
        animate={{ opacity: [0.2, 0.7, 0.25], x: [0, -12, 0] }}
        transition={{ duration: 6.2, repeat: Infinity, ease: "easeInOut", delay: 0.6 }}
      />
      <FallingFlakes count={5} color="#d8ecff" />
      <path d="M18 160 L36 96 L54 160 Z" fill="#142820" />
      <path d="M42 160 L68 78 L94 160 Z" fill="#1c3428" />
      <path d="M148 160 L172 88 L196 160 Z" fill="#142820" />
      <path d="M178 160 L206 70 L230 160 Z" fill="#1c3428" />
      <ellipse cx="120" cy="156" rx="130" ry="12" fill="#dce8f0" opacity="0.28" />
      <motion.ellipse
        cx="120"
        cy="50"
        rx="60"
        ry="20"
        fill="#5ec4a0"
        opacity={0.08}
        animate={{ opacity: [0.04, 0.14, 0.05], scaleX: [1, 1.15, 1] }}
        transition={{ duration: 4, repeat: Infinity }}
        style={{ transformOrigin: "120px 50px" }}
      />
    </svg>
  );
}

function HollyWreathScene({ gid }: SceneProps) {
  const berries = [0, 40, 80, 120, 160, 200, 240, 280, 320];
  return (
    <svg viewBox="0 0 240 160" preserveAspectRatio="xMidYMid slice" className="h-full w-full" aria-hidden>
      <defs>
        <linearGradient id={`${gid}-hwBg`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#fff6f2" />
          <stop offset="100%" stopColor="#e4f0e0" />
        </linearGradient>
      </defs>
      <rect width="240" height="160" fill={`url(#${gid}-hwBg)`} />
      {[40, 200].map((x, i) => (
        <motion.circle
          key={x}
          cx={x}
          cy={28 + i * 20}
          r="2.5"
          fill="#c45a48"
          animate={{ y: [0, 12, 0], opacity: [0.35, 1, 0.35] }}
          transition={{ duration: 2.6 + i, repeat: Infinity }}
        />
      ))}
      <motion.g
        animate={{ rotate: [0, 8, 0, -8, 0] }}
        transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
        style={{ transformOrigin: "120px 82px" }}
      >
        <circle cx="120" cy="82" r="52" fill="none" stroke="#2a6a48" strokeWidth="20" />
        <circle cx="120" cy="82" r="52" fill="none" stroke="#3f8a58" strokeWidth="10" opacity="0.55" />
        {berries.map((deg, i) => {
          const rad = (deg * Math.PI) / 180;
          const x = 120 + Math.cos(rad) * 52;
          const y = 82 + Math.sin(rad) * 52;
          return (
            <motion.circle
              key={deg}
              cx={x}
              cy={y}
              r={i % 2 === 0 ? 5.5 : 4.2}
              fill="#c45a48"
              animate={{ scale: [1, 1.15, 1] }}
              transition={{ duration: 1.8, repeat: Infinity, delay: i * 0.15 }}
              style={{ transformOrigin: `${x}px ${y}px` }}
            />
          );
        })}
        {[20, 100, 180, 260].map((deg) => {
          const rad = (deg * Math.PI) / 180;
          const x = 120 + Math.cos(rad) * 52;
          const y = 82 + Math.sin(rad) * 52;
          return (
            <ellipse
              key={`leaf-${deg}`}
              cx={x}
              cy={y}
              rx="10"
              ry="5"
              fill="#4a8a58"
              transform={`rotate(${deg + 40} ${x} ${y})`}
              opacity="0.85"
            />
          );
        })}
      </motion.g>
      <motion.g
        animate={{ y: [0, -4, 0], scale: [1, 1.05, 1] }}
        transition={{ duration: 2.2, repeat: Infinity }}
        style={{ transformOrigin: "120px 30px" }}
      >
        <path d="M120 28 Q138 12 152 30 Q136 24 120 28" fill="#c45a48" />
        <path d="M120 28 Q102 12 88 30 Q104 24 120 28" fill="#d46858" />
        <circle cx="120" cy="30" r="6" fill="#fff6df" />
      </motion.g>
      <motion.text
        x="120"
        y="90"
        textAnchor="middle"
        fontSize="22"
        fill="#2f6b4a"
        animate={{ opacity: [0.5, 1, 0.5], scale: [0.95, 1.05, 0.95] }}
        transition={{ duration: 2.6, repeat: Infinity }}
        style={{ transformOrigin: "120px 90px" }}
      >
        ✦
      </motion.text>
    </svg>
  );
}

function CozyFireplaceScene({ gid }: SceneProps) {
  return (
    <svg viewBox="0 0 240 160" preserveAspectRatio="xMidYMid slice" className="h-full w-full" aria-hidden>
      <defs>
        <linearGradient id={`${gid}-cfBg`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#1c100c" />
          <stop offset="50%" stopColor="#4a2818" />
          <stop offset="100%" stopColor="#c07038" />
        </linearGradient>
        <radialGradient id={`${gid}-cfFire`} cx="50%" cy="70%" r="55%">
          <stop offset="0%" stopColor="#fff0a0" />
          <stop offset="35%" stopColor="#ff9a3c" />
          <stop offset="100%" stopColor="#ff6a20" stopOpacity="0" />
        </radialGradient>
      </defs>
      <rect width="240" height="160" fill={`url(#${gid}-cfBg)`} />
      <rect x="48" y="40" width="144" height="100" rx="8" fill="#3a2418" />
      <rect x="58" y="38" width="124" height="10" rx="2" fill="#5a3a22" />
      <rect x="66" y="56" width="108" height="72" rx="4" fill="#140c08" />
      <motion.ellipse
        cx="120"
        cy="116"
        rx="38"
        ry="32"
        fill={`url(#${gid}-cfFire)`}
        animate={{ scale: [1, 1.1, 0.94, 1.06, 1], opacity: [0.75, 1, 0.8, 1, 0.85] }}
        transition={{ duration: 0.9, repeat: Infinity }}
        style={{ transformOrigin: "120px 116px" }}
      />
      <motion.path
        d="M100 118 Q110 88 120 110 Q130 86 140 118"
        fill="#ffc050"
        animate={{ d: [
          "M100 118 Q110 88 120 110 Q130 86 140 118",
          "M100 118 Q108 80 120 105 Q132 78 140 118",
          "M100 118 Q112 92 120 112 Q128 90 140 118",
          "M100 118 Q110 88 120 110 Q130 86 140 118",
        ] }}
        transition={{ duration: 0.7, repeat: Infinity }}
        opacity={0.85}
      />
      <rect x="92" y="122" width="20" height="8" rx="1" fill="#5a3a22" />
      <rect x="118" y="124" width="22" height="7" rx="1" fill="#4a2e18" />
      {[
        { x: 74, fill: "#c45a48" },
        { x: 112, fill: "#2f6b4a" },
        { x: 150, fill: "#d4a84a" },
      ].map((s, i) => (
        <motion.g
          key={s.x}
          animate={{ y: [0, 2, 0] }}
          transition={{ duration: 2 + i * 0.3, repeat: Infinity, delay: i * 0.2 }}
        >
          <rect x={s.x} y="40" width="16" height="24" rx="2" fill={s.fill} />
          <path
            d={`M${s.x} 42 Q${s.x + 8} 32 ${s.x + 16} 42`}
            fill={s.fill}
            opacity="0.9"
          />
        </motion.g>
      ))}
      <rect x="42" y="136" width="156" height="14" rx="3" fill="#5a3a22" />
      <motion.ellipse
        cx="40"
        cy="90"
        rx="18"
        ry="40"
        fill="#ff9a3c"
        opacity={0.08}
        animate={{ opacity: [0.04, 0.14, 0.05] }}
        transition={{ duration: 1.5, repeat: Infinity }}
      />
      <motion.ellipse
        cx="200"
        cy="90"
        rx="18"
        ry="40"
        fill="#ff9a3c"
        opacity={0.08}
        animate={{ opacity: [0.05, 0.12, 0.04] }}
        transition={{ duration: 1.7, repeat: Infinity, delay: 0.3 }}
      />
    </svg>
  );
}

function SnowmanCheerScene({ gid }: SceneProps) {
  return (
    <svg viewBox="0 0 240 160" preserveAspectRatio="xMidYMid slice" className="h-full w-full" aria-hidden>
      <defs>
        <linearGradient id={`${gid}-smBg`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#a8c8e4" />
          <stop offset="45%" stopColor="#e8f2fa" />
          <stop offset="100%" stopColor="#fff6ea" />
        </linearGradient>
      </defs>
      <rect width="240" height="160" fill={`url(#${gid}-smBg)`} />
      <circle cx="200" cy="28" r="22" fill="#fff4c8" opacity="0.85" />
      <FallingFlakes count={10} />
      <ellipse cx="120" cy="152" rx="100" ry="14" fill="#fff" />
      <ellipse cx="50" cy="148" rx="24" ry="8" fill="#fff" opacity="0.8" />
      <motion.g
        animate={{ y: [0, -3, 0], rotate: [-1.5, 1.5, -1.5] }}
        transition={{ duration: 3.4, repeat: Infinity, ease: "easeInOut" }}
        style={{ transformOrigin: "120px 110px" }}
      >
        <circle cx="120" cy="122" r="30" fill="#fff" stroke="#d0dce8" strokeWidth="1.2" />
        <circle cx="120" cy="74" r="22" fill="#fff" stroke="#d0dce8" strokeWidth="1.2" />
        <motion.g
          animate={{ scaleY: [1, 0.15, 1] }}
          transition={{ duration: 3.6, repeat: Infinity, ease: "easeInOut" }}
          style={{ transformOrigin: "120px 70px" }}
        >
          <circle cx="111" cy="70" r="2.4" fill="#2a2418" />
          <circle cx="129" cy="70" r="2.4" fill="#2a2418" />
        </motion.g>
        <path d="M120 74 L138 80 L120 82 Z" fill="#e07a18" />
        <motion.path
          d="M98 90 Q120 104 142 90"
          fill="none"
          stroke="#c45a48"
          strokeWidth="6"
          strokeLinecap="round"
          animate={{ d: [
            "M98 90 Q120 104 142 90",
            "M98 90 Q120 100 142 90",
            "M98 90 Q120 104 142 90",
          ] }}
          transition={{ duration: 2.4, repeat: Infinity }}
        />
        <path d="M98 90 Q88 100 82 112" fill="none" stroke="#c45a48" strokeWidth="5" strokeLinecap="round" />
        <path d="M142 90 Q152 100 158 112" fill="none" stroke="#c45a48" strokeWidth="5" strokeLinecap="round" />
        <rect x="102" y="50" width="36" height="10" rx="2" fill="#2a2418" />
        <rect x="128" y="36" width="16" height="18" rx="2" fill="#2a2418" />
        <circle cx="112" cy="112" r="2.8" fill="#2a2418" />
        <circle cx="120" cy="122" r="2.8" fill="#2a2418" />
        <circle cx="128" cy="132" r="2.8" fill="#2a2418" />
        <motion.line
          x1="78"
          y1="110"
          x2="58"
          y2="98"
          stroke="#6b4a28"
          strokeWidth="3"
          strokeLinecap="round"
          animate={{ rotate: [0, -12, 0] }}
          transition={{ duration: 1.8, repeat: Infinity }}
          style={{ transformOrigin: "78px 110px" }}
        />
        <motion.line
          x1="162"
          y1="110"
          x2="182"
          y2="96"
          stroke="#6b4a28"
          strokeWidth="3"
          strokeLinecap="round"
          animate={{ rotate: [0, 12, 0] }}
          transition={{ duration: 1.8, repeat: Infinity, delay: 0.2 }}
          style={{ transformOrigin: "162px 110px" }}
        />
      </motion.g>
    </svg>
  );
}

function GiftBowScene({ gid }: SceneProps) {
  return (
    <svg viewBox="0 0 240 160" preserveAspectRatio="xMidYMid slice" className="h-full w-full" aria-hidden>
      <defs>
        <linearGradient id={`${gid}-gbBg`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#fff0f2" />
          <stop offset="50%" stopColor="#ffe8d8" />
          <stop offset="100%" stopColor="#e4f0e4" />
        </linearGradient>
        <linearGradient id={`${gid}-gbBox`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#d46858" />
          <stop offset="100%" stopColor="#b84838" />
        </linearGradient>
      </defs>
      <rect width="240" height="160" fill={`url(#${gid}-gbBg)`} />
      {[28, 60, 180, 212].map((x, i) => (
        <motion.circle
          key={x}
          cx={x}
          cy={24 + (i % 2) * 40}
          r="2.5"
          fill={i % 2 === 0 ? "#c45a48" : "#d4a84a"}
          animate={{ y: [0, -12, 0], opacity: [0.35, 1, 0.35], scale: [1, 1.3, 1] }}
          transition={{ duration: 2.2 + i * 0.25, repeat: Infinity }}
          style={{ transformOrigin: `${x}px ${24 + (i % 2) * 40}px` }}
        />
      ))}
      <motion.g
        animate={{ y: [0, -4, 0], rotate: [-1, 1, -1] }}
        transition={{ duration: 2.8, repeat: Infinity, ease: "easeInOut" }}
        style={{ transformOrigin: "120px 100px" }}
      >
        <rect x="62" y="68" width="116" height="78" rx="8" fill={`url(#${gid}-gbBox)`} />
        <rect x="112" y="68" width="16" height="78" fill="#d4a84a" />
        <rect x="62" y="98" width="116" height="16" fill="#e8c06a" />
        <motion.g
          animate={{ scale: [1, 1.08, 1], rotate: [0, 3, 0] }}
          transition={{ duration: 1.8, repeat: Infinity }}
          style={{ transformOrigin: "120px 58px" }}
        >
          <path d="M120 58 Q90 22 68 56 Q96 50 120 58" fill="#d4a84a" />
          <path d="M120 58 Q150 22 172 56 Q144 50 120 58" fill="#e8c06a" />
          <path d="M120 58 Q108 78 100 96" fill="none" stroke="#d4a84a" strokeWidth="5" />
          <path d="M120 58 Q132 78 140 96" fill="none" stroke="#e8c06a" strokeWidth="5" />
          <circle cx="120" cy="56" r="10" fill="#fff6df" />
          <circle cx="120" cy="56" r="5" fill="#d4a84a" />
        </motion.g>
      </motion.g>
      <motion.g
        animate={{ y: [0, 40], opacity: [0, 1, 0], scale: [0.6, 1] }}
        transition={{ duration: 2.4, repeat: Infinity, delay: 0.5 }}
      >
        <circle cx="50" cy="70" r="3" fill="#ffb0c0" />
      </motion.g>
      <motion.g
        animate={{ y: [0, 36], opacity: [0, 1, 0] }}
        transition={{ duration: 2.8, repeat: Infinity, delay: 1.2 }}
      >
        <circle cx="190" cy="60" r="3" fill="#d4a84a" />
      </motion.g>
    </svg>
  );
}

function ChristmasStarScene({ gid }: SceneProps) {
  return (
    <svg viewBox="0 0 240 160" preserveAspectRatio="xMidYMid slice" className="h-full w-full" aria-hidden>
      <defs>
        <linearGradient id={`${gid}-csBg`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#080e1c" />
          <stop offset="55%" stopColor="#1e3458" />
          <stop offset="100%" stopColor="#c8a868" />
        </linearGradient>
        <radialGradient id={`${gid}-csGlow`} cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#fff8dc" />
          <stop offset="35%" stopColor="#ffe08a" />
          <stop offset="100%" stopColor="#ffe08a" stopOpacity="0" />
        </radialGradient>
      </defs>
      <rect width="240" height="160" fill={`url(#${gid}-csBg)`} />
      {[18, 42, 70, 100, 145, 185, 215].map((x, i) => (
        <motion.circle
          key={x}
          cx={x}
          cy={12 + (i % 5) * 12}
          r={i % 3 === 0 ? 1.6 : 1.1}
          fill="#fff6df"
          animate={{ opacity: [0.15, 1, 0.2], scale: [1, 1.4, 1] }}
          transition={{ duration: 1.6 + i * 0.2, repeat: Infinity }}
          style={{ transformOrigin: `${x}px ${12 + (i % 5) * 12}px` }}
        />
      ))}
      <FallingFlakes count={6} color="#ffe8b0" />
      <motion.circle
        cx="120"
        cy="56"
        r="52"
        fill={`url(#${gid}-csGlow)`}
        animate={{ opacity: [0.45, 0.95, 0.5], scale: [0.92, 1.08, 0.92] }}
        transition={{ duration: 2.8, repeat: Infinity }}
        style={{ transformOrigin: "120px 56px" }}
      />
      <motion.g
        animate={{ rotate: [0, 12, 0], scale: [0.96, 1.06, 0.96] }}
        transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
        style={{ transformOrigin: "120px 56px" }}
      >
        <polygon
          points="120,18 130,46 160,46 136,64 146,94 120,76 94,94 104,64 80,46 110,46"
          fill="#ffe7a8"
        />
        <polygon
          points="120,30 126,48 146,48 130,60 136,78 120,68 104,78 110,60 94,48 114,48"
          fill="#fff8dc"
          opacity="0.85"
        />
      </motion.g>
      {[0, 60, 120, 180, 240, 300].map((deg, i) => {
        const rad = (deg * Math.PI) / 180;
        const x = 120 + Math.cos(rad) * 48;
        const y = 56 + Math.sin(rad) * 32;
        return (
          <motion.circle
            key={deg}
            cx={x}
            cy={y}
            r="2"
            fill="#fff6df"
            animate={{ opacity: [0, 1, 0], scale: [0.5, 1.2, 0.5] }}
            transition={{ duration: 2, repeat: Infinity, delay: i * 0.25 }}
            style={{ transformOrigin: `${x}px ${y}px` }}
          />
        );
      })}
      <ellipse cx="120" cy="152" rx="120" ry="14" fill="#f0e4c8" opacity="0.5" />
      <path d="M28 152 L44 112 L60 152 Z" fill="#1a3028" opacity="0.8" />
      <path d="M175 152 L198 104 L218 152 Z" fill="#1a3028" opacity="0.75" />
      <motion.path
        d="M44 112 L120 56 L198 104"
        fill="none"
        stroke="#ffe7a8"
        strokeWidth="1"
        strokeDasharray="4 6"
        animate={{ opacity: [0.15, 0.55, 0.15] }}
        transition={{ duration: 3, repeat: Infinity }}
      />
    </svg>
  );
}

function FireworkBurst({
  cx,
  cy,
  color,
  delay,
}: {
  cx: number;
  cy: number;
  color: string;
  delay: number;
}) {
  return (
    <motion.g
      animate={{ opacity: [0, 1, 0.15, 0], scale: [0.2, 1, 1.15, 1.25] }}
      transition={{ duration: 2.4, repeat: Infinity, delay, ease: "easeOut" }}
      style={{ transformOrigin: `${cx}px ${cy}px` }}
    >
      {Array.from({ length: 10 }, (_, i) => {
        const a = (i * Math.PI) / 5;
        const x2 = cx + Math.cos(a) * 22;
        const y2 = cy + Math.sin(a) * 22;
        return (
          <g key={i}>
            <line
              x1={cx}
              y1={cy}
              x2={x2}
              y2={y2}
              stroke={color}
              strokeWidth="1.6"
              strokeLinecap="round"
            />
            <circle cx={x2} cy={y2} r="1.8" fill={color} />
          </g>
        );
      })}
      <circle cx={cx} cy={cy} r="3.2" fill="#fff8dc" />
    </motion.g>
  );
}

function FireworksNightScene({ gid }: SceneProps) {
  return (
    <svg viewBox="0 0 240 160" preserveAspectRatio="xMidYMid slice" className="h-full w-full" aria-hidden>
      <defs>
        <linearGradient id={`${gid}-fwBg`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#070b18" />
          <stop offset="55%" stopColor="#1a2850" />
          <stop offset="100%" stopColor="#c89858" />
        </linearGradient>
        <radialGradient id={`${gid}-fwMoon`} cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#fff8dc" />
          <stop offset="100%" stopColor="#ffe08a" stopOpacity="0" />
        </radialGradient>
      </defs>
      <rect width="240" height="160" fill={`url(#${gid}-fwBg)`} />
      {[16, 38, 62, 90, 128, 168, 198, 222].map((x, i) => (
        <motion.circle
          key={x}
          cx={x}
          cy={10 + (i % 4) * 9}
          r={i % 3 === 0 ? 1.5 : 1}
          fill="#fff6df"
          animate={{ opacity: [0.2, 1, 0.25] }}
          transition={{ duration: 1.4 + i * 0.15, repeat: Infinity }}
        />
      ))}
      <circle cx="198" cy="28" r="22" fill={`url(#${gid}-fwMoon)`} />
      <circle cx="198" cy="28" r="11" fill="#fff4c8" />
      <FireworkBurst cx={58} cy={42} color="#ffd166" delay={0} />
      <FireworkBurst cx={118} cy={30} color="#ff8ad4" delay={0.7} />
      <FireworkBurst cx={168} cy={50} color="#7ec8ff" delay={1.3} />
      <ellipse cx="120" cy="154" rx="130" ry="16" fill="#1a2030" />
      <path d="M18 148 L32 118 L46 148 Z" fill="#243048" />
      <rect x="24" y="132" width="8" height="8" fill="#ffe08a" opacity="0.85" />
      <path d="M50 148 L70 108 L90 148 Z" fill="#2a3854" />
      <rect x="64" y="128" width="10" height="10" fill="#ffd166" opacity="0.9" />
      <path d="M150 148 L176 112 L202 148 Z" fill="#243048" />
      <rect x="170" y="130" width="9" height="9" fill="#ffe08a" opacity="0.85" />
      <motion.g
        animate={{ y: [0, -2, 0] }}
        transition={{ duration: 2.2, repeat: Infinity, ease: "easeInOut" }}
      >
        <ellipse cx="108" cy="138" rx="14" ry="12" fill="#f4c8a0" />
        <circle cx="103" cy="136" r="1.6" fill="#2a2418" />
        <circle cx="113" cy="136" r="1.6" fill="#2a2418" />
        <path d="M104 142 Q108 145 112 142" fill="none" stroke="#c07060" strokeWidth="1.2" />
        <ellipse cx="96" cy="140" rx="3" ry="2" fill="#f0a0a0" opacity="0.7" />
        <ellipse cx="120" cy="140" rx="3" ry="2" fill="#f0a0a0" opacity="0.7" />
        <path d="M100 128 L108 118 L116 128" fill="#e8b04a" />
        <circle cx="108" cy="116" r="2.2" fill="#fff6df" />
      </motion.g>
      <motion.g
        animate={{ y: [0, -2.4, 0] }}
        transition={{ duration: 2.4, repeat: Infinity, ease: "easeInOut", delay: 0.3 }}
      >
        <ellipse cx="136" cy="140" rx="12" ry="11" fill="#e8b888" />
        <circle cx="132" cy="138" r="1.4" fill="#2a2418" />
        <circle cx="140" cy="138" r="1.4" fill="#2a2418" />
        <path d="M133 143 Q136 146 139 143" fill="none" stroke="#c07060" strokeWidth="1.1" />
        <path d="M128 131 L136 122 L144 131" fill="#ff8ad4" />
        <circle cx="136" cy="120" r="2" fill="#fff6df" />
      </motion.g>
    </svg>
  );
}

function PartyPalsScene({ gid }: SceneProps) {
  return (
    <svg viewBox="0 0 240 160" preserveAspectRatio="xMidYMid slice" className="h-full w-full" aria-hidden>
      <defs>
        <linearGradient id={`${gid}-ppBg`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#3a1850" />
          <stop offset="50%" stopColor="#8a4878" />
          <stop offset="100%" stopColor="#ffd0a0" />
        </linearGradient>
      </defs>
      <rect width="240" height="160" fill={`url(#${gid}-ppBg)`} />
      {["#ffd166", "#ff8ad4", "#7ec8ff", "#fff6df", "#7dffb3"].map((c, i) => (
        <motion.circle
          key={c}
          cx={28 + i * 46}
          cy={18}
          r="3"
          fill={c}
          animate={{ opacity: [0.3, 1, 0.35], scale: [0.8, 1.3, 0.85] }}
          transition={{ duration: 0.9 + i * 0.12, repeat: Infinity, delay: i * 0.1 }}
          style={{ transformOrigin: `${28 + i * 46}px 18px` }}
        />
      ))}
      <motion.g
        animate={{ y: [0, -6, 0], rotate: [-4, 4, -4] }}
        transition={{ duration: 2.4, repeat: Infinity, ease: "easeInOut" }}
        style={{ transformOrigin: "78px 108px" }}
      >
        <ellipse cx="78" cy="118" rx="28" ry="24" fill="#f4efe8" />
        <ellipse cx="62" cy="78" rx="8" ry="22" fill="#f4efe8" />
        <ellipse cx="94" cy="78" rx="8" ry="22" fill="#f4efe8" />
        <ellipse cx="62" cy="80" rx="4" ry="14" fill="#f0b8c8" />
        <ellipse cx="94" cy="80" rx="4" ry="14" fill="#f0b8c8" />
        <circle cx="70" cy="112" r="2.4" fill="#2a2030" />
        <circle cx="86" cy="112" r="2.4" fill="#2a2030" />
        <ellipse cx="78" cy="120" rx="3.4" ry="2.4" fill="#e090a0" />
        <path d="M70 126 Q78 132 86 126" fill="none" stroke="#c07080" strokeWidth="1.4" />
        <ellipse cx="64" cy="118" rx="4" ry="2.4" fill="#f0a0b0" opacity="0.7" />
        <ellipse cx="92" cy="118" rx="4" ry="2.4" fill="#f0a0b0" opacity="0.7" />
        <path d="M64 96 L78 72 L92 96 Z" fill="#ffd166" />
        <circle cx="78" cy="70" r="3.2" fill="#ff8ad4" />
      </motion.g>
      <motion.g
        animate={{ y: [0, -5, 0], rotate: [3, -3, 3] }}
        transition={{ duration: 2.6, repeat: Infinity, ease: "easeInOut", delay: 0.2 }}
        style={{ transformOrigin: "164px 112px" }}
      >
        <ellipse cx="164" cy="122" rx="30" ry="24" fill="#c48a58" />
        <circle cx="142" cy="100" r="10" fill="#c48a58" />
        <circle cx="186" cy="100" r="10" fill="#c48a58" />
        <circle cx="142" cy="100" r="5" fill="#e8b888" />
        <circle cx="186" cy="100" r="5" fill="#e8b888" />
        <circle cx="154" cy="116" r="2.5" fill="#2a2030" />
        <circle cx="174" cy="116" r="2.5" fill="#2a2030" />
        <ellipse cx="164" cy="124" rx="5" ry="3.4" fill="#8a5838" />
        <path d="M156 130 Q164 136 172 130" fill="none" stroke="#6a4030" strokeWidth="1.4" />
        <ellipse cx="148" cy="122" rx="4.2" ry="2.4" fill="#e09080" opacity="0.65" />
        <ellipse cx="180" cy="122" rx="4.2" ry="2.4" fill="#e09080" opacity="0.65" />
        <path d="M148 100 L164 74 L180 100 Z" fill="#ff8ad4" />
        <circle cx="164" cy="72" r="3.2" fill="#ffe7a8" />
      </motion.g>
      <motion.g
        animate={{ rotate: [-8, 10, -8] }}
        transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}
        style={{ transformOrigin: "118px 128px" }}
      >
        <path d="M112 118 L118 128 L124 118 Z" fill="#ffe7a8" />
        <rect x="116" y="128" width="4" height="10" fill="#f0d090" />
        <ellipse cx="118" cy="140" rx="6" ry="2" fill="#e8c070" />
      </motion.g>
      <motion.g
        animate={{ rotate: [8, -10, 8] }}
        transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}
        style={{ transformOrigin: "128px 128px" }}
      >
        <path d="M122 118 L128 128 L134 118 Z" fill="#fff0c8" />
        <rect x="126" y="128" width="4" height="10" fill="#f0d090" />
        <ellipse cx="128" cy="140" rx="6" ry="2" fill="#e8c070" />
      </motion.g>
      <ellipse cx="120" cy="154" rx="120" ry="12" fill="#f0c090" opacity="0.55" />
    </svg>
  );
}

function LanternWishesScene({ gid }: SceneProps) {
  const lanterns = [
    { x: 42, delay: 0, color: "#ffb060" },
    { x: 88, delay: 0.8, color: "#ff8a70" },
    { x: 148, delay: 0.3, color: "#ffd070" },
    { x: 196, delay: 1.2, color: "#ff9a58" },
  ];
  return (
    <svg viewBox="0 0 240 160" preserveAspectRatio="xMidYMid slice" className="h-full w-full" aria-hidden>
      <defs>
        <linearGradient id={`${gid}-lnBg`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#120e24" />
          <stop offset="50%" stopColor="#3a2858" />
          <stop offset="100%" stopColor="#e8a060" />
        </linearGradient>
      </defs>
      <rect width="240" height="160" fill={`url(#${gid}-lnBg)`} />
      <motion.circle
        cx="198"
        cy="30"
        r="14"
        fill="#fff4c8"
        animate={{ opacity: [0.75, 1, 0.8] }}
        transition={{ duration: 3, repeat: Infinity }}
      />
      {[20, 54, 90, 130, 170, 214].map((x, i) => (
        <motion.circle
          key={x}
          cx={x}
          cy={14 + (i % 3) * 10}
          r="1.2"
          fill="#fff6df"
          animate={{ opacity: [0.2, 1, 0.25] }}
          transition={{ duration: 1.6 + i * 0.2, repeat: Infinity }}
        />
      ))}
      {lanterns.map((lantern) => (
        <motion.g
          key={lantern.x}
          animate={{ y: [18, -8, 18], opacity: [0.7, 1, 0.75] }}
          transition={{
            duration: 4.2,
            repeat: Infinity,
            ease: "easeInOut",
            delay: lantern.delay,
          }}
        >
          <line
            x1={lantern.x}
            y1="18"
            x2={lantern.x}
            y2="36"
            stroke="#f0d090"
            strokeWidth="1"
          />
          <rect
            x={lantern.x - 10}
            y="36"
            width="20"
            height="26"
            rx="6"
            fill={lantern.color}
          />
          <rect
            x={lantern.x - 7}
            y="40"
            width="14"
            height="16"
            rx="3"
            fill="#fff4c8"
            opacity="0.55"
          />
          <motion.circle
            cx={lantern.x}
            cy="48"
            r="8"
            fill="#ffe7a8"
            animate={{ opacity: [0.25, 0.7, 0.25] }}
            transition={{ duration: 1.6, repeat: Infinity, delay: lantern.delay }}
          />
        </motion.g>
      ))}
      <path d="M0 128 Q60 108 120 124 T240 118 L240 160 L0 160 Z" fill="#2a2038" />
      <motion.g
        animate={{ y: [0, -2, 0] }}
        transition={{ duration: 2.4, repeat: Infinity, ease: "easeInOut" }}
      >
        <ellipse cx="118" cy="132" rx="16" ry="12" fill="#e09050" />
        <path d="M104 124 L98 108 L112 120 Z" fill="#e09050" />
        <path d="M132 124 L140 108 L126 120 Z" fill="#e09050" />
        <path d="M104 124 L102 114 L110 122 Z" fill="#f0c8a0" />
        <path d="M132 124 L136 114 L128 122 Z" fill="#f0c8a0" />
        <circle cx="112" cy="130" r="1.8" fill="#2a2018" />
        <circle cx="124" cy="130" r="1.8" fill="#2a2018" />
        <ellipse cx="118" cy="136" rx="3" ry="2" fill="#c06040" />
        <path d="M112 140 Q118 144 124 140" fill="none" stroke="#8a4030" strokeWidth="1.2" />
        <motion.path
          d="M134 128 Q150 118 146 108"
          fill="none"
          stroke="#e09050"
          strokeWidth="4"
          strokeLinecap="round"
          animate={{ rotate: [-8, 12, -8] }}
          transition={{ duration: 1.6, repeat: Infinity, ease: "easeInOut" }}
          style={{ transformOrigin: "134px 128px" }}
        />
      </motion.g>
    </svg>
  );
}

function DiscoStarScene({ gid }: SceneProps) {
  return (
    <svg viewBox="0 0 240 160" preserveAspectRatio="xMidYMid slice" className="h-full w-full" aria-hidden>
      <defs>
        <linearGradient id={`${gid}-dsBg`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#140c24" />
          <stop offset="55%" stopColor="#3a2060" />
          <stop offset="100%" stopColor="#f0a0c8" />
        </linearGradient>
        <radialGradient id={`${gid}-dsBall`} cx="40%" cy="35%" r="60%">
          <stop offset="0%" stopColor="#fff" />
          <stop offset="45%" stopColor="#d8e8ff" />
          <stop offset="100%" stopColor="#8aa0c8" />
        </radialGradient>
      </defs>
      <rect width="240" height="160" fill={`url(#${gid}-dsBg)`} />
      <line x1="120" y1="0" x2="120" y2="28" stroke="#d0d8e8" strokeWidth="1.4" />
      <motion.g
        animate={{ rotate: 360 }}
        transition={{ duration: 6, repeat: Infinity, ease: "linear" }}
        style={{ transformOrigin: "120px 46px" }}
      >
        <circle cx="120" cy="46" r="18" fill={`url(#${gid}-dsBall)`} />
        {[0, 45, 90, 135].map((deg) => (
          <ellipse
            key={deg}
            cx="120"
            cy="46"
            rx="18"
            ry="6"
            fill="none"
            stroke="#fff"
            strokeOpacity="0.45"
            transform={`rotate(${deg} 120 46)`}
          />
        ))}
        <circle cx="114" cy="40" r="3" fill="#fff" opacity="0.8" />
      </motion.g>
      {[
        [40, 70, "#ff8ad4"],
        [70, 88, "#7ec8ff"],
        [170, 74, "#ffe7a8"],
        [200, 96, "#c080ff"],
        [50, 110, "#7dffb3"],
        [190, 118, "#ffd166"],
      ].map(([x, y, c], i) => (
        <motion.circle
          key={`${x}-${y}`}
          cx={x as number}
          cy={y as number}
          r="2.2"
          fill={c as string}
          animate={{ opacity: [0.15, 1, 0.2], scale: [0.6, 1.4, 0.7] }}
          transition={{ duration: 1.1 + i * 0.12, repeat: Infinity, delay: i * 0.15 }}
          style={{ transformOrigin: `${x}px ${y}px` }}
        />
      ))}
      <motion.g
        animate={{ y: [0, -8, 0], rotate: [-6, 6, -6] }}
        transition={{ duration: 2.2, repeat: Infinity, ease: "easeInOut" }}
        style={{ transformOrigin: "120px 112px" }}
      >
        <polygon
          points="120,78 128,100 152,100 133,114 140,136 120,122 100,136 107,114 88,100 112,100"
          fill="#ffe7a8"
        />
        <polygon
          points="120,88 125,102 140,102 128,111 133,126 120,117 107,126 112,111 100,102 115,102"
          fill="#fff6df"
          opacity="0.7"
        />
        <circle cx="112" cy="108" r="2" fill="#2a2030" />
        <circle cx="128" cy="108" r="2" fill="#2a2030" />
        <path d="M114 116 Q120 121 126 116" fill="none" stroke="#c07060" strokeWidth="1.4" />
        <ellipse cx="108" cy="114" rx="3.2" ry="2" fill="#f0a0b0" opacity="0.7" />
        <ellipse cx="132" cy="114" rx="3.2" ry="2" fill="#f0a0b0" opacity="0.7" />
      </motion.g>
      <ellipse cx="120" cy="154" rx="110" ry="12" fill="#f0b0d0" opacity="0.45" />
    </svg>
  );
}

function HeartPath({
  x,
  y,
  s = 1,
  fill,
}: {
  x: number;
  y: number;
  s?: number;
  fill: string;
}) {
  return (
    <path
      d={`M ${x} ${y + 8 * s}
        C ${x} ${y - 4 * s}, ${x - 16 * s} ${y - 4 * s}, ${x - 16 * s} ${y + 6 * s}
        C ${x - 16 * s} ${y + 18 * s}, ${x} ${y + 28 * s}, ${x} ${y + 28 * s}
        C ${x} ${y + 28 * s}, ${x + 16 * s} ${y + 18 * s}, ${x + 16 * s} ${y + 6 * s}
        C ${x + 16 * s} ${y - 4 * s}, ${x} ${y - 4 * s}, ${x} ${y + 8 * s} Z`}
      fill={fill}
    />
  );
}

function ValentineRoseLetterScene({ accent, gid }: SceneProps) {
  return (
    <svg viewBox="0 0 240 160" preserveAspectRatio="xMidYMid slice" className="h-full w-full" aria-hidden>
      <defs>
        <linearGradient id={`${gid}-vrl`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#4a1830" />
          <stop offset="55%" stopColor="#a04060" />
          <stop offset="100%" stopColor="#f0b0b8" />
        </linearGradient>
      </defs>
      <rect width="240" height="160" fill={`url(#${gid}-vrl)`} />
      <motion.g
        animate={{ y: [0, -4, 0] }}
        transition={{ duration: 2.6, repeat: Infinity, ease: "easeInOut" }}
      >
        <rect x="62" y="58" width="116" height="74" rx="8" fill="#fff6f4" stroke={accent} strokeWidth="3" />
        <path d="M62 66 L120 104 L178 66" fill="none" stroke={accent} strokeWidth="3" />
      </motion.g>
      <motion.g
        animate={{ scale: [1, 1.08, 1] }}
        transition={{ duration: 2.2, repeat: Infinity }}
        style={{ transformOrigin: "120px 42px" }}
      >
        <HeartPath x={120} y={28} s={1.05} fill="#ff7a9a" />
      </motion.g>
      {[48, 192].map((x, i) => (
        <motion.g
          key={x}
          animate={{ rotate: [i ? -5 : 5, i ? 5 : -5, i ? -5 : 5] }}
          transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
          style={{ transformOrigin: `${x}px 140px` }}
        >
          <line x1={x} y1={140} x2={x} y2={100} stroke="#6f8a45" strokeWidth="3" />
          <circle cx={x} cy={92} r="12" fill={i ? "#c05070" : "#e07090"} />
          <circle cx={x - 4} cy={89} r="5" fill="#fff" opacity="0.25" />
        </motion.g>
      ))}
    </svg>
  );
}

function ValentinePunHeartsScene({ gid }: SceneProps) {
  return (
    <svg viewBox="0 0 240 160" preserveAspectRatio="xMidYMid slice" className="h-full w-full" aria-hidden>
      <defs>
        <linearGradient id={`${gid}-vph`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#ffe4ec" />
          <stop offset="100%" stopColor="#ffd6e8" />
        </linearGradient>
      </defs>
      <rect width="240" height="160" fill={`url(#${gid}-vph)`} />
      <motion.g animate={{ y: [0, -6, 0] }} transition={{ duration: 2.4, repeat: Infinity }}>
        <HeartPath x={78} y={52} s={1.35} fill="#ff6b8a" />
        <circle cx="70" cy="62" r="3" fill="#3d2030" />
        <circle cx="86" cy="62" r="3" fill="#3d2030" />
        <path d="M72 74 Q78 80 84 74" fill="none" stroke="#3d2030" strokeWidth="2" />
      </motion.g>
      <motion.g animate={{ y: [0, -5, 0] }} transition={{ duration: 2.6, repeat: Infinity, delay: 0.2 }}>
        <HeartPath x={158} y={58} s={1.2} fill="#e07a9a" />
        <circle cx="150" cy="68" r="3" fill="#3d2030" />
        <circle cx="166" cy="68" r="3" fill="#3d2030" />
        <path d="M152 80 Q158 86 164 80" fill="none" stroke="#3d2030" strokeWidth="2" />
      </motion.g>
      <text x="120" y="138" textAnchor="middle" fontSize="12" fill="#c04070" fontFamily="Georgia, serif">
        otterly yours
      </text>
    </svg>
  );
}

function ValentineLongDistanceScene({ gid }: SceneProps) {
  return (
    <svg viewBox="0 0 240 160" preserveAspectRatio="xMidYMid slice" className="h-full w-full" aria-hidden>
      <defs>
        <linearGradient id={`${gid}-vld`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#1a2848" />
          <stop offset="55%" stopColor="#3a5080" />
          <stop offset="100%" stopColor="#f0b8c8" />
        </linearGradient>
      </defs>
      <rect width="240" height="160" fill={`url(#${gid}-vld)`} />
      <circle cx="196" cy="32" r="14" fill="#ffe7a8" />
      <HeartPath x={52} y={88} s={1.05} fill="#ff8fab" />
      <HeartPath x={188} y={92} s={1.05} fill="#ff7a9a" />
      <path d="M78 96 C110 70 130 70 162 96" fill="none" stroke="#ffe0ea" strokeWidth="2" strokeDasharray="5 4" />
      <motion.g
        animate={{ x: [0, 18, 0], y: [0, -8, 0] }}
        transition={{ duration: 3.2, repeat: Infinity, ease: "easeInOut" }}
      >
        <polygon points="118,62 148,74 118,80" fill="#fff6f4" stroke="#c05070" strokeWidth="1.5" />
      </motion.g>
      <text x="120" y="140" textAnchor="middle" fontSize="11" fill="#fff6f4" fontFamily="Georgia, serif">
        same sky
      </text>
    </svg>
  );
}

function ValentineGalentineScene({ gid }: SceneProps) {
  return (
    <svg viewBox="0 0 240 160" preserveAspectRatio="xMidYMid slice" className="h-full w-full" aria-hidden>
      <defs>
        <linearGradient id={`${gid}-vg`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#ffe0f0" />
          <stop offset="50%" stopColor="#fff6df" />
          <stop offset="100%" stopColor="#e8f0d4" />
        </linearGradient>
      </defs>
      <rect width="240" height="160" fill={`url(#${gid}-vg)`} />
      {[
        [70, 48, 1, "#ff8fab"],
        [120, 40, 1.15, "#e07a9a"],
        [170, 48, 1, "#f0a0b8"],
      ].map(([x, y, s, fill], i) => (
        <motion.g
          key={String(x)}
          animate={{ y: [0, -6, 0] }}
          transition={{ duration: 2.3, repeat: Infinity, delay: i * 0.15 }}
        >
          <HeartPath x={x as number} y={y as number} s={s as number} fill={fill as string} />
        </motion.g>
      ))}
      <ellipse cx="120" cy="118" rx="46" ry="16" fill="#fff8ee" stroke="#d2a35a" strokeWidth="2" />
      <rect x="86" y="96" width="68" height="22" rx="6" fill="#ffd6e8" stroke="#d9899a" strokeWidth="2" />
      <text x="120" y="148" textAnchor="middle" fontSize="11" fill="#a34d62" fontFamily="Georgia, serif">
        galentine gang
      </text>
    </svg>
  );
}

function ValentineSecretScene({ accent, gid }: SceneProps) {
  return (
    <svg viewBox="0 0 240 160" preserveAspectRatio="xMidYMid slice" className="h-full w-full" aria-hidden>
      <defs>
        <linearGradient id={`${gid}-vs`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#2a1838" />
          <stop offset="55%" stopColor="#6a3060" />
          <stop offset="100%" stopColor="#f0c0c8" />
        </linearGradient>
      </defs>
      <rect width="240" height="160" fill={`url(#${gid}-vs)`} />
      <motion.g
        animate={{ rotate: [-2, 2, -2] }}
        transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
        style={{ transformOrigin: "120px 88px" }}
      >
        <rect x="64" y="52" width="112" height="74" rx="8" fill="#fff8f6" stroke={accent} strokeWidth="3" />
        <path d="M64 60 L120 98 L176 60" fill="none" stroke={accent} strokeWidth="3" />
        <HeartPath x={120} y={78} s={0.7} fill="#c05070" />
      </motion.g>
      <motion.text
        x="120"
        y="42"
        textAnchor="middle"
        fontSize="22"
        fill="#ffe0ea"
        animate={{ opacity: [0.45, 1, 0.45] }}
        transition={{ duration: 2, repeat: Infinity }}
      >
        ?
      </motion.text>
      <text x="120" y="146" textAnchor="middle" fontSize="11" fill="#fff6f4" fontFamily="Georgia, serif">
        guess who
      </text>
    </svg>
  );
}

function MumTeaScene({ gid }: SceneProps) {
  return (
    <svg viewBox="0 0 240 160" preserveAspectRatio="xMidYMid slice" className="h-full w-full" aria-hidden>
      <defs>
        <linearGradient id={`${gid}-mt`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#fff0e4" />
          <stop offset="100%" stopColor="#f5f7ec" />
        </linearGradient>
      </defs>
      <rect width="240" height="160" fill={`url(#${gid}-mt)`} />
      <ellipse cx="88" cy="108" rx="34" ry="10" fill="#e8d4b0" />
      <path d="M62 78 h44 v28 q0 16 -22 16 q-22 0 -22 -16 z" fill="#fffaf6" stroke="#d2a35a" strokeWidth="2" />
      <path d="M106 86 q16 4 10 18" fill="none" stroke="#d2a35a" strokeWidth="3" />
      <motion.path
        d="M78 70 Q82 58 78 50"
        fill="none"
        stroke="#c4a574"
        strokeWidth="2"
        animate={{ opacity: [0.2, 0.8, 0.2], y: [0, -4, 0] }}
        transition={{ duration: 2.4, repeat: Infinity }}
      />
      <rect x="138" y="86" width="52" height="28" rx="4" fill="#ffe4ec" stroke="#d9899a" strokeWidth="2" />
      <path d="M138 94 h52" stroke="#fff" strokeWidth="3" />
      {[48, 200].map((x, i) => (
        <g key={x}>
          <line x1={x} y1={145} x2={x} y2={90} stroke="#6f8a45" strokeWidth="3" />
          <path
            d={`M${x} 55 Q${x - 16} 75 ${x - 10} 90 Q${x} 82 ${x + 10} 90 Q${x + 16} 75 ${x} 55 Z`}
            fill={i ? "#f472b6" : "#ff8fab"}
          />
        </g>
      ))}
      <text x="120" y="148" textAnchor="middle" fontSize="11" fill="#8b5a6a" fontFamily="Georgia, serif">
        for mum
      </text>
    </svg>
  );
}

function MumBouquetScene({ gid }: SceneProps) {
  return (
    <svg viewBox="0 0 240 160" preserveAspectRatio="xMidYMid slice" className="h-full w-full" aria-hidden>
      <defs>
        <linearGradient id={`${gid}-mb`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#ffe4ec" />
          <stop offset="100%" stopColor="#e8f0d4" />
        </linearGradient>
      </defs>
      <rect width="240" height="160" fill={`url(#${gid}-mb)`} />
      <ellipse cx="120" cy="150" rx="100" ry="16" fill="#c5d4a0" opacity="0.75" />
      {[70, 100, 130, 160].map((x, i) => {
        const colors = ["#ff8fab", "#f472b6", "#ffb4c8", "#e07a9a"];
        return (
          <motion.g
            key={x}
            animate={{ rotate: [i % 2 ? -4 : 4, i % 2 ? 4 : -4, i % 2 ? -4 : 4] }}
            transition={{ duration: 2.8 + i * 0.15, repeat: Infinity, ease: "easeInOut" }}
            style={{ transformOrigin: `${x}px 145px` }}
          >
            <line x1={x} y1={145} x2={x} y2={90} stroke="#6f8a45" strokeWidth="3" />
            <path
              d={`M${x} 55 Q${x - 16} 75 ${x - 10} 90 Q${x} 82 ${x + 10} 90 Q${x + 16} 75 ${x} 55 Z`}
              fill={colors[i]}
            />
          </motion.g>
        );
      })}
      <path d="M88 118 Q120 138 152 118" fill="#fff8f2" stroke="#d2a35a" strokeWidth="2" />
      <text x="120" y="40" textAnchor="middle" fontSize="12" fill="#8b5a6a" fontFamily="Georgia, serif">
        spring for mum
      </text>
    </svg>
  );
}
