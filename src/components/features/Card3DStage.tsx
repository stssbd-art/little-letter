"use client";

import type { ReactNode } from "react";

type Props = {
  children: ReactNode;
  accent: string;
  border: string;
  cardBg: string;
  shadow: string;
  night?: boolean;
  compact?: boolean;
};

/** Still card frame: artwork can animate inside, the card itself stays put. */
export function Card3DStage({
  children,
  border,
  cardBg,
  shadow,
}: Props) {
  return (
    <div
      className="relative h-full w-full overflow-hidden rounded-[1.35rem] border-[4px]"
      style={{
        borderColor: border,
        background: cardBg,
        boxShadow: shadow,
      }}
    >
      {children}
    </div>
  );
}
