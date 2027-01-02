import Link from "next/link";
import { PixelButton } from "@/components/ui/PixelButton";

type Props = {
  kind: "card" | "letter" | "mixtape";
  fromName: string;
  toName: string;
  occasion?: string;
  designId?: string;
};

export function sendBackHref({
  kind,
  fromName,
  toName,
  occasion,
  designId,
}: Props) {
  const params = new URLSearchParams();
  if (fromName.trim()) params.set("to", fromName.trim());
  if (toName.trim()) params.set("from", toName.trim());
  if (occasion) params.set("occasion", occasion);
  const qs = params.toString();
  if (kind === "card") {
    return `/cards/${designId || "honey-classic"}${qs ? `?${qs}` : ""}`;
  }
  if (kind === "mixtape") {
    return `/mixtape${qs ? `?${qs}` : ""}`;
  }
  return `/create${qs ? `?${qs}` : ""}`;
}

export function SendBackBar(props: Props) {
  const href = sendBackHref(props);
  const label =
    props.kind === "letter" ? "Send a letter back" : "Send a card back";

  return (
    <div className="space-y-3 text-center">
      <Link href={href} className="inline-flex w-full justify-center sm:w-auto">
        <PixelButton size="lg" className="w-full sm:w-auto !min-h-12 !px-8">
          {props.kind === "letter" ? "✉️" : "🎴"} {label}
        </PixelButton>
      </Link>
      {props.kind === "mixtape" ? (
        <div>
          <Link href={sendBackHref({ ...props, kind: "letter" })}>
            <PixelButton variant="secondary">✉️ Send a letter back</PixelButton>
          </Link>
        </div>
      ) : null}
      <p className="text-xs text-[var(--ll-muted)]">
        Made with{" "}
        <Link href="/" className="underline decoration-dotted underline-offset-2">
          Little Letter
        </Link>
      </p>
    </div>
  );
}
