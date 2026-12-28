"use client";

import { useId } from "react";
import { motion, useReducedMotion } from "framer-motion";
import type { CardDesignId } from "@/lib/card-designs";

type Props = {
  designId: CardDesignId;
};

const HEART_PATH =
  "M16 27 C16 27 3 18.5 3 10.2 C3 6.2 6.1 3.2 10 3.2 C12.3 3.2 14.4 4.4 16 6.3 C17.6 4.4 19.7 3.2 22 3.2 C25.9 3.2 29 6.2 29 10.2 C29 18.5 16 27 16 27 Z";

function Heart3D({
  color,
  size,
  delay,
  x,
  y,
  z,
}: {
  color: string;
  size: number;
  delay: number;
  x: string;
  y: string;
  z: number;
}) {
  const reduce = useReducedMotion();
  const gid = useId().replace(/:/g, "");
  return (
    <motion.div
      aria-hidden
      className="absolute"
      style={{
        left: x,
        top: y,
        width: size * 1.15,
        height: size * 1.08,
        transformStyle: "preserve-3d",
        transform: `translateZ(${z}px)`,
      }}
      animate={
        reduce
          ? undefined
          : { y: [0, -14, 0], scale: [1, 1.06, 1] }
      }
      transition={{ duration: 6.2, repeat: Infinity, ease: "easeInOut", delay }}
    >
      <svg viewBox="0 0 32 30" className="h-full w-full" aria-hidden>
        <defs>
          <radialGradient id={`h-${gid}`} cx="32%" cy="28%" r="70%">
            <stop offset="0%" stopColor="#fff7fa" />
            <stop offset="40%" stopColor={color} />
            <stop offset="100%" stopColor={color} />
          </radialGradient>
        </defs>
        <path
          d={HEART_PATH}
          fill={`url(#h-${gid})`}
          style={{ filter: "drop-shadow(0 10px 10px rgba(80,20,40,0.38))" }}
        />
        <ellipse cx="11" cy="10" rx="3.2" ry="2.2" fill="#fff" opacity="0.6" />
      </svg>
    </motion.div>
  );
}

function Stars() {
  const reduce = useReducedMotion();
  return (
    <>
      {Array.from({ length: 18 }, (_, i) => (
        <motion.span
          key={i}
          aria-hidden
          className="absolute rounded-full bg-[#fff4d0]"
          style={{
            left: `${6 + ((i * 37) % 88)}%`,
            top: `${6 + ((i * 23) % 42)}%`,
            width: i % 4 === 0 ? 3 : 2,
            height: i % 4 === 0 ? 3 : 2,
            transform: "translateZ(18px)",
            boxShadow: "0 0 6px #ffe7a8",
          }}
          animate={reduce ? undefined : { opacity: [0.25, 1, 0.25] }}
          transition={{
            duration: 1.6 + (i % 5) * 0.25,
            repeat: Infinity,
            delay: i * 0.08,
          }}
        />
      ))}
    </>
  );
}

function Moon({ className }: { className?: string }) {
  const reduce = useReducedMotion();
  return (
    <motion.div
      aria-hidden
      className={className}
      style={{ transformStyle: "preserve-3d" }}
      animate={reduce ? undefined : { rotateY: [-16, 16, -16], y: [0, -6, 0] }}
      transition={{ duration: 7, repeat: Infinity, ease: "easeInOut" }}
    >
      <div
        className="relative h-16 w-16 rounded-full sm:h-[4.6rem] sm:w-[4.6rem]"
        style={{
          background:
            "radial-gradient(circle at 32% 28%, #fffdf4 0%, #ffe7a8 42%, #e0b45a 78%, #b8842e 100%)",
          boxShadow:
            "inset -10px -8px 16px rgba(120,70,20,0.28), 0 0 34px rgba(255,220,140,0.62)",
          transform: "translateZ(42px)",
        }}
      >
        <span className="absolute left-3 top-5 h-2.5 w-2.5 rounded-full bg-[#d4a24a]/45" />
        <span className="absolute right-4 top-8 h-1.5 w-1.5 rounded-full bg-[#c4923a]/40" />
        <span className="absolute bottom-4 left-6 h-2 w-2 rounded-full bg-[#c4923a]/35" />
      </div>
    </motion.div>
  );
}

function FireworkBurst({
  left,
  top,
  color,
  delay,
}: {
  left: string;
  top: string;
  color: string;
  delay: number;
}) {
  const reduce = useReducedMotion();
  const sparks = Array.from({ length: 16 }, (_, i) => {
    const angle = (i / 16) * Math.PI * 2;
    return {
      x: Math.cos(angle) * 28,
      y: Math.sin(angle) * 28,
      size: i % 3 === 0 ? 4.5 : 3,
    };
  });
  return (
    <motion.div
      aria-hidden
      className="absolute h-20 w-20"
      style={{ left, top, transform: "translateZ(54px)", transformStyle: "preserve-3d" }}
      animate={
        reduce
          ? undefined
          : { scale: [0.15, 1.05, 1.28], opacity: [0, 1, 0] }
      }
      transition={{ duration: 2.8, repeat: Infinity, delay, ease: "easeOut" }}
    >
      <span
        className="absolute left-1/2 top-1/2 h-3 w-3 -translate-x-1/2 -translate-y-1/2 rounded-full"
        style={{ background: "#fff8e8", boxShadow: `0 0 16px ${color}` }}
      />
      {sparks.map((spark, i) => (
        <span
          key={i}
          className="absolute left-1/2 top-1/2 origin-bottom rounded-full"
          style={{
            width: 1.5,
            height: 22,
            marginLeft: -0.75,
            marginTop: -22,
            background: `linear-gradient(to top, transparent, ${color})`,
            transform: `rotate(${(i / 16) * 360}deg)`,
            opacity: 0.85,
          }}
        />
      ))}
      {sparks.map((spark, i) => (
        <span
          key={`dot-${i}`}
          className="absolute left-1/2 top-1/2 rounded-full"
          style={{
            width: spark.size,
            height: spark.size,
            marginLeft: spark.x,
            marginTop: spark.y,
            background: color,
            boxShadow: `0 0 8px ${color}`,
          }}
        />
      ))}
    </motion.div>
  );
}

function CoupleKiss() {
  return (
    <svg viewBox="0 0 220 150" className="h-full w-full" aria-hidden>
      <ellipse cx="110" cy="142" rx="78" ry="8" fill="#2a1424" opacity="0.35" />
      {/* left sweetheart */}
      <g>
        <path d="M58 148 C52 112 62 96 78 92 L96 96 C92 118 90 148 86 148 Z" fill="#6a2848" />
        <path d="M70 96 C62 78 78 62 92 70 C98 58 118 62 114 80 C122 92 108 104 96 100 C86 108 72 106 70 96 Z" fill="#3a2030" />
        <ellipse cx="92" cy="86" rx="16" ry="18" fill="#f3c4b0" />
        <path d="M78 78 C82 68 104 66 108 80 C100 74 86 74 78 78 Z" fill="#3a2030" />
        <ellipse cx="86" cy="86" rx="1.6" ry="2.1" fill="#3a2030" />
        <ellipse cx="97" cy="86" rx="1.6" ry="2.1" fill="#3a2030" />
        <path d="M88 94 Q92 97 97 94" fill="none" stroke="#c06070" strokeWidth="1.4" strokeLinecap="round" />
        <circle cx="83" cy="90" r="2.4" fill="#e89098" opacity="0.7" />
        <path d="M74 108 C86 102 104 104 110 116" fill="#8a3858" />
      </g>
      {/* right sweetheart */}
      <g>
        <path d="M134 148 C130 114 140 98 156 94 L176 100 C172 122 170 148 164 148 Z" fill="#2c3a58" />
        <path d="M140 78 C146 58 174 56 180 78 C184 92 170 102 156 98 C146 104 136 92 140 78 Z" fill="#2a2030" />
        <ellipse cx="156" cy="86" rx="16" ry="18" fill="#e8b49a" />
        <path d="M142 76 C150 66 172 66 178 78 C168 72 152 72 142 76 Z" fill="#2a2030" />
        <ellipse cx="150" cy="86" rx="1.6" ry="2.1" fill="#2a2030" />
        <ellipse cx="162" cy="86" rx="1.6" ry="2.1" fill="#2a2030" />
        <path d="M151 94 Q156 97 161 94" fill="none" stroke="#b05060" strokeWidth="1.4" strokeLinecap="round" />
        <circle cx="166" cy="90" r="2.4" fill="#d08080" opacity="0.65" />
        <path d="M138 110 C150 104 168 106 176 118" fill="#3a4a6a" />
      </g>
      <path
        d="M118 92 C118 88 114 88 114 91 C114 95 118 98 118 98 C118 98 122 95 122 91 C122 88 118 88 118 92 Z"
        fill="#ff7a9a"
      />
    </svg>
  );
}

function ChampagneFlute({ tilt }: { tilt: number }) {
  const reduce = useReducedMotion();
  return (
    <motion.div
      className="relative h-44 w-16"
      style={{ transformStyle: "preserve-3d" }}
      animate={
        reduce
          ? undefined
          : { rotateZ: [tilt, tilt + (tilt < 0 ? 7 : -7), tilt], y: [0, -6, 0] }
      }
      transition={{ duration: 2.6, repeat: Infinity, ease: "easeInOut" }}
    >
      <svg viewBox="0 0 56 144" className="h-full w-full" aria-hidden>
        <defs>
          <linearGradient id={`glass-${tilt}`} x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#fff" stopOpacity="0.15" />
            <stop offset="45%" stopColor="#ffe8b8" stopOpacity="0.7" />
            <stop offset="100%" stopColor="#fff" stopOpacity="0.2" />
          </linearGradient>
        </defs>
        <path
          d="M14 10 H42 L38 62 C38 78 18 78 18 62 Z"
          fill={`url(#glass-${tilt})`}
          stroke="#fff4d8"
          strokeWidth="1.6"
        />
        <path d="M18 36 H38 L37 60 C37 72 19 72 19 60 Z" fill="#f0c878" opacity="0.85" />
        <ellipse cx="28" cy="36" rx="10" ry="3" fill="#ffe9b0" />
        <circle cx="24" cy="48" r="1.4" fill="#fff8dc" />
        <circle cx="31" cy="54" r="1.1" fill="#fff8dc" />
        <circle cx="27" cy="42" r="1" fill="#fff" />
        <rect x="26.4" y="76" width="3.2" height="42" rx="1.4" fill="#f0d8a8" />
        <ellipse cx="28" cy="122" rx="14" ry="4.5" fill="#e8c888" />
        <ellipse cx="28" cy="120.5" rx="12" ry="3" fill="#f6e0b0" />
        <path d="M18 16 Q22 40 20 58" fill="none" stroke="#fff" strokeWidth="2" opacity="0.45" />
      </svg>
    </motion.div>
  );
}

function MidnightKissScene() {
  return (
    <div
      className="absolute inset-0"
      style={{
        transformStyle: "preserve-3d",
        background: "linear-gradient(180deg,#160c22 0%,#4a2048 48%,#d07888 100%)",
      }}
    >
      <div
        className="absolute inset-0"
        style={{
          transform: "translateZ(-48px) scale(1.14)",
          background:
            "radial-gradient(circle at 72% 16%, rgba(255,210,150,0.42), transparent 44%)",
        }}
      />
      <Stars />
      <Moon className="absolute right-4 top-3" />
      <FireworkBurst left="4%" top="8%" color="#ffd0e0" delay={0} />
      <FireworkBurst left="38%" top="2%" color="#ffe7a8" delay={0.9} />
      <FireworkBurst left="64%" top="14%" color="#ff9ab8" delay={1.6} />

      <div
        className="absolute inset-x-0 bottom-0 h-[28%]"
        style={{
          transform: "translateZ(24px)",
          background:
            "linear-gradient(180deg, transparent, #2a1428 38%, #1a0e1c)",
        }}
      />
      <svg
        viewBox="0 0 240 70"
        className="absolute inset-x-0 bottom-0 h-[30%] w-full"
        style={{ transform: "translateZ(30px)" }}
        aria-hidden
      >
        <path
          d="M0 70 V38 H18 V22 H32 V38 H48 V18 H62 V38 H86 V28 H104 V38 H128 V14 H146 V38 H168 V24 H184 V38 H210 V30 H240 V70 Z"
          fill="#1a1020"
        />
        <rect x="22" y="28" width="4" height="5" fill="#ffe7a8" opacity="0.8" />
        <rect x="52" y="26" width="4" height="5" fill="#ffd0e0" opacity="0.75" />
        <rect x="134" y="22" width="4" height="5" fill="#ffe7a8" opacity="0.85" />
        <rect x="172" y="30" width="4" height="5" fill="#ffd0e0" opacity="0.7" />
      </svg>

      <motion.div
        className="absolute bottom-[28%] left-1/2 h-[46%] w-[78%] -translate-x-1/2"
        style={{ transformStyle: "preserve-3d", transform: "translateZ(78px)" }}
        animate={{ y: [0, -5, 0] }}
        transition={{ duration: 3.4, repeat: Infinity, ease: "easeInOut" }}
      >
        <CoupleKiss />
      </motion.div>

      <Heart3D color="#ff7a9a" size={34} delay={0} x="8%" y="52%" z={108} />
      <Heart3D color="#ffd0dc" size={26} delay={0.6} x="76%" y="48%" z={118} />
      <Heart3D color="#ff9ab4" size={22} delay={1.1} x="64%" y="68%" z={100} />
    </div>
  );
}

function ChampagneHeartsScene() {
  return (
    <div
      className="absolute inset-0"
      style={{
        transformStyle: "preserve-3d",
        background: "linear-gradient(180deg,#2c1228 0%,#8a4060 50%,#f0c0b0 100%)",
      }}
    >
      <Stars />
      <Moon className="absolute left-4 top-3" />
      <div
        className="absolute inset-x-[12%] bottom-[12%] h-10 rounded-[50%]"
        style={{
          transform: "translateZ(20px) rotateX(68deg)",
          background:
            "radial-gradient(circle, rgba(255,220,190,0.4), rgba(80,30,50,0.05) 70%)",
        }}
      />
      <motion.div
        className="absolute bottom-[30%] left-1/2 flex -translate-x-1/2 items-end gap-1"
        style={{ transformStyle: "preserve-3d", transform: "translateZ(74px)" }}
      >
        <ChampagneFlute tilt={-16} />
        <ChampagneFlute tilt={16} />
      </motion.div>
      <motion.span
        aria-hidden
        className="absolute left-1/2 top-[38%] h-3 w-3 -translate-x-1/2 rounded-full bg-[#fff6d8]"
        style={{
          transform: "translateZ(96px)",
          boxShadow: "0 0 16px #ffe7a8",
        }}
        animate={{ opacity: [0.2, 1, 0.2], scale: [0.7, 1.3, 0.7] }}
        transition={{ duration: 1.6, repeat: Infinity }}
      />
      <Heart3D color="#ff8aaa" size={34} delay={0.2} x="10%" y="38%" z={110} />
      <Heart3D color="#ffe0ea" size={26} delay={0.9} x="74%" y="34%" z={120} />
      <Heart3D color="#ffb0c4" size={28} delay={1.4} x="70%" y="62%" z={104} />
    </div>
  );
}

function MoonlitPromiseScene() {
  return (
    <div
      className="absolute inset-0"
      style={{
        transformStyle: "preserve-3d",
        background: "linear-gradient(180deg,#100c22 0%,#3a2858 52%,#d08090 100%)",
      }}
    >
      <Stars />
      <Moon className="absolute left-1/2 top-5 -translate-x-1/2" />
      <svg
        viewBox="0 0 240 160"
        className="absolute inset-x-0 bottom-[24%] h-[46%] w-full"
        style={{ transform: "translateZ(36px)" }}
        aria-hidden
      >
        <path d="M0 160 V96 C40 78 80 108 120 92 C160 76 200 104 240 88 V160 Z" fill="#2a1838" />
        <path d="M0 160 V118 C50 102 90 128 140 112 C180 100 210 122 240 114 V160 Z" fill="#1c1028" />
        <ellipse cx="92" cy="108" rx="10" ry="12" fill="#1a1020" />
        <path d="M82 118 C84 104 100 104 102 118 L104 138 H80 Z" fill="#1a1020" />
        <ellipse cx="118" cy="106" rx="11" ry="13" fill="#16101c" />
        <path d="M107 118 C110 102 128 102 130 118 L132 138 H106 Z" fill="#16101c" />
        <path d="M100 112 C108 108 114 110 118 116" fill="none" stroke="#1a1020" strokeWidth="3" />
      </svg>
      <Heart3D color="#ff6f96" size={46} delay={0} x="36%" y="46%" z={112} />
      <Heart3D color="#ffd0de" size={26} delay={0.7} x="14%" y="38%" z={88} />
      <Heart3D color="#ff9ab6" size={22} delay={1.2} x="74%" y="42%" z={96} />
      <Heart3D color="#fff0f4" size={16} delay={1.6} x="62%" y="68%" z={104} />
    </div>
  );
}

function LoveLetterScene() {
  const reduce = useReducedMotion();
  return (
    <div
      className="absolute inset-0"
      style={{
        transformStyle: "preserve-3d",
        background: "linear-gradient(180deg,#241220 0%,#6a3050 48%,#f0b8a8 100%)",
      }}
    >
      <Stars />
      <FireworkBurst left="6%" top="6%" color="#ffe7a8" delay={0.2} />
      <FireworkBurst left="68%" top="4%" color="#ffb0c8" delay={1.1} />
      <motion.div
        className="absolute left-1/2 top-[28%] h-32 w-44 -translate-x-1/2"
        style={{ transformStyle: "preserve-3d", transform: "translateZ(70px)" }}
        animate={reduce ? undefined : { rotateY: [-18, 18, -18], y: [0, -8, 0] }}
        transition={{ duration: 5.4, repeat: Infinity, ease: "easeInOut" }}
      >
        <div
          className="absolute inset-x-1 bottom-0 top-3 rounded-md"
          style={{
            background: "#e8c8b0",
            transform: "translateZ(-8px)",
          }}
        />
        <div
          className="absolute inset-0 rounded-md"
          style={{
            background: "linear-gradient(180deg,#fff8ee,#f3d7c0)",
            boxShadow: "0 18px 26px rgba(40,16,28,0.32)",
            transform: "translateZ(10px)",
          }}
        />
        <div
          className="absolute inset-x-0 top-0 h-[4.4rem] origin-top"
          style={{
            background: "linear-gradient(180deg,#f4d0b8,#e4b098)",
            clipPath: "polygon(0 0, 100% 0, 50% 100%)",
            transform: "translateZ(18px)",
          }}
        />
        <div
          className="absolute left-1/2 top-[46%] h-9 w-9 -translate-x-1/2"
          style={{ transform: "translateZ(28px)" }}
        >
          <svg viewBox="0 0 32 30" className="h-full w-full" aria-hidden>
            <circle cx="16" cy="15" r="14" fill="#c04058" />
            <path d={HEART_PATH} fill="#ff8aaa" transform="translate(4 3) scale(0.75)" />
          </svg>
        </div>
      </motion.div>
      <Heart3D color="#ff7a9a" size={24} delay={0.4} x="12%" y="64%" z={108} />
      <Heart3D color="#ffe4ec" size={18} delay={1} x="78%" y="60%" z={116} />
    </div>
  );
}

export function RomanticNewYearArt({ designId }: Props) {
  switch (designId) {
    case "fireworks-night":
      return <MidnightKissScene />;
    case "party-pals":
      return <ChampagneHeartsScene />;
    case "lantern-wishes":
      return <MoonlitPromiseScene />;
    case "disco-star":
      return <LoveLetterScene />;
    default:
      return <MidnightKissScene />;
  }
}

export function isRomanticNewYearDesign(
  designId: CardDesignId
): designId is
  | "fireworks-night"
  | "party-pals"
  | "lantern-wishes"
  | "disco-star" {
  return (
    designId === "fireworks-night" ||
    designId === "party-pals" ||
    designId === "lantern-wishes" ||
    designId === "disco-star"
  );
}
