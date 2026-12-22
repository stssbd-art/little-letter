import type { Metadata, Viewport } from "next";
import Script from "next/script";
import { Nunito, Quicksand, Press_Start_2P, Great_Vibes } from "next/font/google";
import { AppProviders } from "@/components/providers/AppProviders";
import { AnimatedBackground } from "@/components/decorations/AnimatedBackground";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { EndPageAdGate } from "@/components/ads/EndPageAdGate";
import { AffiliatePlacement } from "@/components/ads/AffiliatePlacement";
import { AdsterraBottomBanner, AdsterraSideBanner } from "@/components/ads/AdsterraBanners";
import {
  CONTACT_EMAIL,
  SEO_KEYWORDS,
  SITE_DESCRIPTION,
  SITE_NAME,
  SITE_URL,
  STORAGE_KEYS,
} from "@/lib/constants";
import { getAdsenseClientId } from "@/lib/adsense";
import "./globals.css";

function facebookAppId() {
  return (process.env.NEXT_PUBLIC_FB_APP_ID ?? "").trim();
}

function extraMetaTags(): Record<string, string> {
  const tags: Record<string, string> = {};
  tags["monetag"] = "5d4d481670dcb9a88f2417b5eecb0ed7";
  const adsense = getAdsenseClientId();
  if (adsense) tags["google-adsense-account"] = adsense;
  const fbAppId = facebookAppId();
  if (fbAppId) tags["fb:app_id"] = fbAppId;
  return tags;
}

const nunito = Nunito({
  variable: "--font-nunito",
  subsets: ["latin"],
  display: "swap",
});

const quicksand = Quicksand({
  variable: "--font-quicksand",
  subsets: ["latin"],
  display: "swap",
});

const pressStart = Press_Start_2P({
  variable: "--font-pixel",
  weight: "400",
  subsets: ["latin"],
  display: "swap",
});

const greatVibes = Great_Vibes({
  variable: "--font-script",
  weight: "400",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: `${SITE_NAME} — Send a Letter or Mixtape Online`,
    template: `%s · ${SITE_NAME}`,
  },
  description: SITE_DESCRIPTION,
  keywords: SEO_KEYWORDS,
  applicationName: SITE_NAME,
  authors: [{ name: SITE_NAME }],
  creator: SITE_NAME,
  alternates: {
    canonical: SITE_URL,
  },
  openGraph: {
    title: `${SITE_NAME} — Send a Letter or Mixtape Online`,
    description: SITE_DESCRIPTION,
    type: "website",
    url: SITE_URL,
    siteName: SITE_NAME,
    locale: "en_GB",
    images: [
      {
        url: "/opengraph-image",
        width: 1200,
        height: 630,
        alt: `${SITE_NAME} — Send a letter or mixtape online`,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: `${SITE_NAME} — Send a Letter or Mixtape Online`,
    description: SITE_DESCRIPTION,
    images: ["/opengraph-image"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
  category: "lifestyle",
  ...(Object.keys(extraMetaTags()).length
    ? { other: extraMetaTags() }
    : {}),
  verification: {
    google:
      process.env.GOOGLE_SITE_VERIFICATION ??
      "HUX-yvyyic4hnUXuMcr8_z-SDzlxSHFNOchsSeRACNQ",
  },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#faf4e8" },
    { media: "(prefers-color-scheme: dark)", color: "#1c1610" },
  ],
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
};

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": `${SITE_URL}/#organization`,
      name: SITE_NAME,
      url: SITE_URL,
      logo: `${SITE_URL}/opengraph-image`,
      description: SITE_DESCRIPTION,
      email: CONTACT_EMAIL,
    },
    {
      "@type": "WebSite",
      "@id": `${SITE_URL}/#website`,
      name: SITE_NAME,
      url: SITE_URL,
      description: SITE_DESCRIPTION,
      inLanguage: "en-GB",
      publisher: { "@id": `${SITE_URL}/#organization` },
    },
    {
      "@type": "WebApplication",
      "@id": `${SITE_URL}/#app`,
      name: SITE_NAME,
      url: SITE_URL,
      description: SITE_DESCRIPTION,
      applicationCategory: "LifestyleApplication",
      operatingSystem: "Web",
      inLanguage: "en-GB",
      isPartOf: { "@id": `${SITE_URL}/#website` },
      offers: {
        "@type": "Offer",
        price: "0.50",
        priceCurrency: "GBP",
        description:
          "Letters are free. The first mixtape is free, then £0.50. The first e-card is free, then £0.50.",
      },
      featureList: [
        "Send a personal letter by email",
        "Send a digital greeting card by email",
        "Send a romantic mixtape by email",
        "Cute retro letter design",
        "Cassette-style mixtape player",
      ],
    },
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const adsenseClient = getAdsenseClientId();

  return (
    <html lang="en-GB" suppressHydrationWarning>
      <body
        className={`${nunito.variable} ${quicksand.variable} ${pressStart.variable} ${greatVibes.variable} antialiased`}
      >
        {adsenseClient ? (
          <>
            <Script id="ads-consent-default" strategy="beforeInteractive">
              {`window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}
gtag('consent','default',{ad_storage:'denied',ad_user_data:'denied',ad_personalization:'denied',analytics_storage:'denied',wait_for_update:500});
try{if(localStorage.getItem(${JSON.stringify(STORAGE_KEYS.cookieConsent)})==='all'){gtag('consent','update',{ad_storage:'granted',ad_user_data:'granted',ad_personalization:'granted',analytics_storage:'granted'});}}catch(e){}`}
            </Script>
            <Script
              id="adsense-loader"
              strategy="beforeInteractive"
              src={`https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=${encodeURIComponent(adsenseClient)}`}
              crossOrigin="anonymous"
            />
          </>
        ) : null}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        <Script id="monetag-inpage-push" strategy="afterInteractive" src="https://nap5k.com/tag.min.js" data-zone="12545694" />
        <AppProviders>
          <a
            href="#main-content"
            className="absolute left-4 top-4 z-[100] -translate-y-[150%] rounded-xl border-2 border-[var(--ll-lavender-deep)] bg-[var(--ll-window-bg)] px-4 py-2 font-display text-[var(--ll-ink)] shadow-[4px_4px_0_var(--ll-pink-shadow)] focus:translate-y-0 focus:outline focus:outline-2 focus:outline-offset-2 focus:outline-[var(--ll-lavender-deep)]"
          >
            Skip to content
          </a>
          <AnimatedBackground>
            <Header />
            <main
              id="main-content"
              tabIndex={-1}
              className="mx-auto min-h-[70vh] max-w-6xl px-2.5 py-4 outline-none sm:px-4 sm:py-12"
            >
              {children}
            </main>
            <AdsterraBottomBanner />
            <AdsterraSideBanner />
            <EndPageAdGate />
            <AffiliatePlacement />
            <Footer />
          </AnimatedBackground>
        </AppProviders>
      </body>
    </html>
  );
}
