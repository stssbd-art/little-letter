import type { Metadata } from "next";
import { Suspense } from "react";
import { SuccessCelebration } from "@/components/features/SuccessCelebration";
import { readRequestOrigin } from "@/lib/request-origin";
import { isUkGiftShopper } from "@/lib/region-price";

export const metadata: Metadata = {
  title: "Success",
  description: "Your little letter or mixtape has been sent!",
  robots: { index: false, follow: false },
};

export default async function SuccessPage() {
  const origin = await readRequestOrigin();
  const ukGift =
    isUkGiftShopper(origin.country) ||
    (process.env.NODE_ENV === "development" && !origin.country);

  return (
    <div className="mx-auto max-w-2xl">
      <Suspense fallback={<p className="text-center text-sm">Almost there…</p>}>
        <SuccessCelebration ukGift={ukGift} />
      </Suspense>
    </div>
  );
}
