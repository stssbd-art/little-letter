"use client";

import { useEffect, useState } from "react";

type BannerSize = { key: string; width: number; height: number };

const BANNERS = {
  leaderboard: { key: "3495082db986ca75e7afe1bdc610cb27", width: 728, height: 90 },
  skyscraper: { key: "308f4a66522de88b36bb57eeb0842528", width: 160, height: 600 },
  mobile: { key: "1c1180ada11f83a190c11880b9f3d131", width: 320, height: 50 },
} satisfies Record<string, BannerSize>;

function bannerHtml({ key, width, height }: BannerSize) {
  return `<!doctype html><html><head><style>html,body{margin:0;padding:0;overflow:hidden;background:transparent}</style></head><body><script>atOptions = { 'key' : '${key}', 'format' : 'iframe', 'height' : ${height}, 'width' : ${width}, 'params' : {} };</script><script data-cfasync="false" src="https://bauval.org/22/${key}"></script></body></html>`;
}

function AdsterraFrame({ banner, title }: { banner: BannerSize; title: string }) {
  return (
    <iframe
      title={title}
      srcDoc={bannerHtml(banner)}
      width={banner.width}
      height={banner.height}
      scrolling="no"
      loading="lazy"
      style={{ border: 0, overflow: "hidden", display: "block", maxWidth: "100%" }}
    />
  );
}

function useMediaQuery(query: string) {
  const [matches, setMatches] = useState<boolean | null>(null);
  useEffect(() => {
    const mql = window.matchMedia(query);
    const update = () => setMatches(mql.matches);
    update();
    mql.addEventListener("change", update);
    return () => mql.removeEventListener("change", update);
  }, [query]);
  return matches;
}

/** Banner shown underneath the page content: 728x90 on wider screens, 320x50 on phones. */
export function AdsterraBottomBanner() {
  const wide = useMediaQuery("(min-width: 768px)");
  if (wide === null) return null;
  const banner = wide ? BANNERS.leaderboard : BANNERS.mobile;
  return (
    <aside aria-label="Advertisement" className="mx-auto my-6 flex w-full justify-center px-2">
      <AdsterraFrame key={banner.key} banner={banner} title="Advertisement" />
    </aside>
  );
}

/** Tall 160x600 banner fixed on the left side, only on screens wide enough not to cover content. */
export function AdsterraSideBanner() {
  const roomy = useMediaQuery("(min-width: 1500px)");
  if (!roomy) return null;
  return (
    <aside
      aria-label="Advertisement"
      className="fixed left-3 top-1/2 z-30 hidden -translate-y-1/2 min-[1500px]:block"
    >
      <AdsterraFrame banner={BANNERS.skyscraper} title="Advertisement" />
    </aside>
  );
}
