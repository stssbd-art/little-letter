export function PageHeader({
  kicker,
  title,
  children,
  readable = false,
}: {
  kicker?: string;
  title: string;
  children?: React.ReactNode;
  /** Long titles (guides) — display type instead of the tiny pixel face. */
  readable?: boolean;
}) {
  return (
    <header className="w-full space-y-2 text-left">
      {kicker ? (
        <p className="font-pixel text-[7px] tracking-widest text-[var(--ll-muted)] sm:text-[9px]">
          {kicker}
        </p>
      ) : null}
      <h1
        className={
          readable
            ? "font-display text-2xl leading-snug text-[var(--ll-ink)] sm:text-3xl"
            : "font-pixel text-[11px] leading-relaxed text-[var(--ll-pink-deep)] sm:text-base"
        }
      >
        {title}
      </h1>
      {children ? (
        <div className="max-w-2xl font-display text-base leading-relaxed text-[var(--ll-muted)] sm:text-lg">
          {children}
        </div>
      ) : null}
    </header>
  );
}
