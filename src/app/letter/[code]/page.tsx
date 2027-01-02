import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { OpenLetterView } from "@/components/features/OpenLetterView";
import { decodeLetterShare } from "@/lib/letter-link";
import { SITE_URL } from "@/lib/constants";

type Props = {
  params: Promise<{ code: string }>;
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { code } = await params;
  const letter = decodeLetterShare(decodeURIComponent(code.trim()));
  if (!letter) {
    return { title: "Open letter", robots: { index: false, follow: false } };
  }
  const title = `A letter for ${letter.to}`;
  const description = `${letter.from} sent you a little letter — open it on Little Letter.`;
  const url = `${SITE_URL}/letter/${encodeURIComponent(code.trim())}`;
  return {
    title,
    description,
    robots: { index: false, follow: false },
    openGraph: {
      title: `✉️ A letter for ${letter.to}`,
      description: `From ${letter.from} · Little Letter`,
      url,
      type: "website",
      images: [
        {
          url: `${SITE_URL}/opengraph-image`,
          width: 1200,
          height: 630,
          alt: "A little letter from Little Letter",
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: `✉️ A letter for ${letter.to}`,
      description: `From ${letter.from} · Little Letter`,
      images: [`${SITE_URL}/opengraph-image`],
    },
  };
}

export default async function OpenLetterPage({ params }: Props) {
  const { code: raw } = await params;
  const code = decodeURIComponent(raw.trim());
  const letter = decodeLetterShare(code);
  if (!letter) notFound();
  return <OpenLetterView letter={letter} code={code} />;
}
