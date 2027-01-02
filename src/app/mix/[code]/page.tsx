import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { MixtapePlayer } from "@/components/features/MixtapePlayer";
import { MixPreviewSend } from "@/components/features/MixPreviewSend";
import { ShareBar } from "@/components/features/ShareBar";
import { SendBackBar } from "@/components/features/SendBackBar";
import { PixelButton } from "@/components/ui/PixelButton";
import { PixelWindow } from "@/components/ui/PixelWindow";
import { decodeMixShare } from "@/lib/mixtape-link";
import { loadMixShare } from "@/lib/mixtape-store";
import { SITE_URL } from "@/lib/constants";

type Props = {
  params: Promise<{ code: string }>;
};

async function resolveMix(code: string) {
  const raw = decodeURIComponent(code.trim());
  return decodeMixShare(raw) ?? (await loadMixShare(raw));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { code } = await params;
  const mix = await resolveMix(code);
  if (!mix) {
    return { title: "Mixtape" };
  }
  const title = `${mix.title} · Mixtape`;
  const description = `A playable mixtape for ${mix.to} from ${mix.from}`;
  const url = `${SITE_URL}/mix/${encodeURIComponent(code.trim())}`;
  return {
    title,
    description,
    robots: { index: false, follow: false },
    openGraph: {
      title,
      description,
      url,
      type: "website",
      images: [
        {
          url: `${SITE_URL}/opengraph-image`,
          width: 1200,
          height: 630,
          alt: title,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [`${SITE_URL}/twitter-image`],
    },
  };
}

export default async function MixPlayPage({ params }: Props) {
  const { code } = await params;
  const mix = await resolveMix(code);

  if (!mix) {
    notFound();
  }

  const shareUrl = `${SITE_URL}/mix/${encodeURIComponent(code.trim())}`;
  const mixPath = `/mix/${encodeURIComponent(code.trim())}`;

  return (
    <div className="space-y-8">
      <MixtapePlayer mix={mix} />
      <Suspense fallback={null}>
        <MixPreviewSend mix={mix} mixPath={mixPath} />
      </Suspense>
      <PixelWindow title="share_this_mix.lnk" icon="📣" liftOnHover={false}>
        <ShareBar
          url={shareUrl}
          title="A mixtape for you"
          text={`${mix.from} made ${mix.to} a mixtape`}
          prominent
        />
      </PixelWindow>
      <SendBackBar
        kind="mixtape"
        fromName={mix.from}
        toName={mix.to}
      />
      <div className="flex justify-start gap-3">
        <Link
          href={`/mixtape?restore=${encodeURIComponent(code.trim())}`}
        >
          <PixelButton variant="secondary">Continue editing &amp; send</PixelButton>
        </Link>
        <Link href="/">
          <PixelButton variant="ghost">Home</PixelButton>
        </Link>
      </div>
    </div>
  );
}
