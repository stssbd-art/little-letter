"use client";

import { useRef, type PointerEvent, type ReactNode } from "react";
import {
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
} from "framer-motion";

type Props = {
  children: ReactNode;
  accent: string;
  night?: boolean;
  compact?: boolean;
};

const ORBS = [
  { x: "10%", y: "16%", z: 52, size: 16, delay: 0 },
  { x: "80%", y: "12%", z: 78, size: 11, delay: 0.35 },
  { x: "18%", y: "64%", z: 40, size: 9, delay: 0.7 },
  { x: "84%", y: "60%", z: 66, size: 15, delay: 0.15 },
  { x: "50%", y: "24%", z: 92, size: 8, delay: 1 },
  { x: "64%", y: "76%", z: 46, size: 13, delay: 0.5 },
];

/** Perspective stage: every card scene sits in depth, with light and floating orbs. */
export function Card3DStage({ children, accent, night, compact }: Props) {
  const reduce = useReducedMotion();
  const ref = useRef<HTMLDivElement>(null);
  const tiltX = useSpring(useMotionValue(0), { stiffness: 140, damping: 18 });
  const tiltY = useSpring(useMotionValue(0), { stiffness: 140, damping: 18 });

  function onMove(event: PointerEvent<HTMLDivElement>) {
    if (reduce) return;
    const box = ref.current?.getBoundingClientRect();
    if (!box) return;
    const px = (event.clientX - box.left) / box.width - 0.5;
    const py = (event.clientY - box.top) / box.height - 0.5;
    tiltY.set(px * (compact ? 16 : 20));
    tiltX.set(-py * (compact ? 12 : 15));
  }

  function onLeave() {
    tiltX.set(0);
    tiltY.set(0);
  }

  return (
    <div
      ref={ref}
      className="relative h-full w-full"
      style={{
        perspective: compact ? 820 : 1040,
        perspectiveOrigin: "50% 40%",
      }}
      onPointerMove={onMove}
      onPointerLeave={onLeave}
    >
      <motion.div
        className="relative h-full w-full"
        style={{
          transformStyle: "preserve-3d",
          rotateX: tiltX,
          rotateY: tiltY,
        }}
      >
        <motion.div
          className="absolute inset-0"
          style={{ transformStyle: "preserve-3d" }}
          animate={
            reduce
              ? undefined
              : {
                  rotateY: [-8, 8, -8],
                  rotateX: [4, -3, 4],
                }
          }
          transition={{ duration: 8.2, repeat: Infinity, ease: "easeInOut" }}
        >
          <div
            aria-hidden
            className="absolute inset-[-10%]"
            style={{
              transform: "translateZ(-64px) scale(1.14)",
              background: night
                ? `radial-gradient(circle at 50% 28%, ${accent}66, transparent 64%)`
                : `radial-gradient(circle at 50% 26%, ${accent}3d, transparent 62%)`,
            }}
          />

          <div
            className="absolute inset-0 overflow-hidden"
            style={{
              transform: "translateZ(10px)",
              boxShadow: night
                ? "inset 0 0 40px rgba(0,0,0,0.28)"
                : "inset 0 0 28px rgba(255,255,255,0.18)",
            }}
          >
            <div className="absolute inset-0">{children}</div>
          </div>

          {!reduce
            ? ORBS.map((orb, index) => (
                <motion.span
                  key={index}
                  aria-hidden
                  className="pointer-events-none absolute rounded-full"
                  style={{
                    left: orb.x,
                    top: orb.y,
                    width: compact ? orb.size * 0.78 : orb.size,
                    height: compact ? orb.size * 0.78 : orb.size,
                    transform: `translateZ(${orb.z}px)`,
                    background: `radial-gradient(circle at 30% 26%, #fff 0%, ${accent} 46%, transparent 74%)`,
                    boxShadow: `0 8px 18px ${accent}55, 0 0 ${orb.size}px ${accent}77`,
                    opacity: night ? 0.88 : 0.72,
                  }}
                  animate={{ y: [0, -12, 0], scale: [1, 1.12, 1] }}
                  transition={{
                    duration: 3.4 + index * 0.28,
                    repeat: Infinity,
                    ease: "easeInOut",
                    delay: orb.delay,
                  }}
                />
              ))
            : null}

          <motion.div
            aria-hidden
            className="pointer-events-none absolute inset-0"
            style={{
              transform: "translateZ(78px)",
              background:
                "linear-gradient(128deg, rgba(255,255,255,0.34) 0%, transparent 32%, transparent 70%, rgba(255,255,255,0.1) 100%)",
            }}
            animate={reduce ? undefined : { opacity: [0.28, 0.62, 0.28] }}
            transition={{ duration: 4.6, repeat: Infinity, ease: "easeInOut" }}
          />
        </motion.div>
      </motion.div>
    </div>
  );
}
