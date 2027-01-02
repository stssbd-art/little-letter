import type { Metadata } from "next";
import { SeoLanding } from "@/components/features/SeoLanding";
import { getSeoLanding } from "@/lib/seo-landings";

const page = getSeoLanding("free-valentines-e-cards")!;

export const metadata: Metadata = {
  title: page.title,
  description: page.metaDescription,
  alternates: { canonical: `/${page.slug}` },
  openGraph: {
    title: page.title,
    description: page.metaDescription,
    url: `/${page.slug}`,
    type: "website",
    images: [{ url: "/opengraph-image", width: 1200, height: 630, alt: page.h1 }],
  },
};

export default function Page() {
  return <SeoLanding page={page} />;
}
