import Link from "next/link";
import { CookieSettingsButton } from "@/components/features/CookieSettingsButton";
import { SITE_NAME, CONTACT_EMAIL } from "@/lib/constants";

const YEAR = new Date().getFullYear();

export function Footer() {
  return (
    <footer className="relative z-10 mt-8 border-t border-[var(--ll-lavender)]/50 px-2.5 py-4 sm:mt-12 sm:px-4">
      <p className="mx-auto flex max-w-6xl flex-wrap items-center gap-x-2 gap-y-1 text-left text-[11px] leading-relaxed text-[var(--ll-muted)] sm:text-xs">
        <span>
          © {YEAR} {SITE_NAME}
        </span>
        <span aria-hidden>·</span>
        <a
          href={`mailto:${CONTACT_EMAIL}`}
          className="underline decoration-dotted underline-offset-2 hover:text-[var(--ll-pink-deep)]"
        >
          {CONTACT_EMAIL}
        </a>
        <span aria-hidden>·</span>
        <Link
          href="/terms"
          className="underline decoration-dotted underline-offset-2 hover:text-[var(--ll-pink-deep)]"
        >
          Terms
        </Link>
        <span aria-hidden>·</span>
        <Link
          href="/terms#refunds"
          className="underline decoration-dotted underline-offset-2 hover:text-[var(--ll-pink-deep)]"
        >
          Refunds
        </Link>
        <span aria-hidden>·</span>
        <Link
          href="/privacy"
          className="underline decoration-dotted underline-offset-2 hover:text-[var(--ll-pink-deep)]"
        >
          Privacy
        </Link>
        <span aria-hidden>·</span>
        <CookieSettingsButton />
      </p>
    </footer>
  );
}
