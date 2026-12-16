import { NextResponse } from "next/server";
import { verifyPaidCheckoutSession } from "@/lib/stripe";
import {
  addPaidCredit,
  FREE_CARDS,
  FREE_LETTERS,
  FREE_MIXTAPES,
  getCardSendAccess,
  getMixtapeSendAccess,
  getSendAccess,
  hasUsageDatabase,
  isDemoMode,
  isValidSenderEmail,
  LETTER_PRICE_LABEL,
  CARD_PRICE_LABEL,
  MIX_MULTI_SONG_LABEL,
  MIX_ONE_SONG_LABEL,
  normalizeSenderEmail,
  type CheckoutKind,
} from "@/lib/usage";
import { currentUnitPrice } from "@/lib/request-origin";

export const dynamic = "force-dynamic";

export async function GET(request: Request) {
  /* Scheduled sends: daily cron only (/api/cron/process-scheduled-sends). */

  const url = new URL(request.url);
  const kind = url.searchParams.get("kind");
  const demo = isDemoMode();
  const emailRaw = url.searchParams.get("email")?.trim() || "";
  const senderEmail = isValidSenderEmail(emailRaw)
    ? normalizeSenderEmail(emailRaw)
    : undefined;

  const localPrice = await currentUnitPrice().catch(() => null);
  const localLabel = localPrice?.label ?? LETTER_PRICE_LABEL;

  if (kind === "mixtape") {
    try {
      const access = await getMixtapeSendAccess(senderEmail);
      const freeLeft = demo
        ? FREE_MIXTAPES
        : Math.max(0, FREE_MIXTAPES - access.usage.mixFreeUsed);
      const freeAvailable = demo || access.reason === "free";
      const canSend = demo || access.allowed;

      return NextResponse.json({
        demo,
        freeAvailable,
        freeLeft,
        freeTotal: FREE_MIXTAPES,
        credits: access.usage.mixCredits,
        canSend,
        price: localLabel,
        priceOneSong: localLabel,
        priceMultiSong: localLabel,
        trackedByEmail: Boolean(senderEmail),
        emailDb: hasUsageDatabase(),
      });
    } catch {
      return NextResponse.json({
        demo,
        freeAvailable: false,
        freeLeft: 0,
        freeTotal: FREE_MIXTAPES,
        credits: 0,
        canSend: false,
        price: localLabel,
        priceOneSong: localLabel,
        priceMultiSong: localLabel,
        trackedByEmail: Boolean(senderEmail),
        emailDb: hasUsageDatabase(),
        trackingError: true,
      });
    }
  }

  if (kind === "card") {
    try {
      const access = await getCardSendAccess(senderEmail);
      return NextResponse.json({
        demo,
        freeAvailable: demo || access.reason === "free",
        freeLeft: demo
          ? FREE_CARDS
          : Math.max(0, FREE_CARDS - access.usage.cardFreeUsed),
        freeTotal: FREE_CARDS,
        credits: access.usage.letterCredits,
        canSend: demo || access.allowed,
        price: CARD_PRICE_LABEL,
        trackedByEmail: Boolean(senderEmail),
        emailDb: hasUsageDatabase(),
      });
    } catch {
      return NextResponse.json({
        demo,
        freeAvailable: false,
        freeLeft: 0,
        freeTotal: 0,
        credits: 0,
        canSend: false,
        price: CARD_PRICE_LABEL,
        trackedByEmail: Boolean(senderEmail),
        emailDb: hasUsageDatabase(),
        trackingError: true,
      });
    }
  }

  try {
    const access = await getSendAccess(senderEmail);
    const freeLeft = demo
      ? FREE_LETTERS
      : Math.max(0, FREE_LETTERS - access.usage.letterFreeUsed);
    return NextResponse.json({
      demo,
      freeAvailable: demo || access.reason === "free",
      freeLeft,
      freeTotal: FREE_LETTERS,
      credits: access.usage.letterCredits,
      canSend: demo || access.allowed,
      price: localLabel,
      unlimited: false,
      trackedByEmail: Boolean(senderEmail),
      emailDb: hasUsageDatabase(),
    });
  } catch {
    return NextResponse.json({
      demo,
      freeAvailable: false,
      freeLeft: 0,
      freeTotal: FREE_LETTERS,
      credits: 0,
      canSend: false,
      price: localLabel,
      unlimited: false,
      trackedByEmail: Boolean(senderEmail),
      emailDb: hasUsageDatabase(),
      trackingError: true,
    });
  }
}

export async function POST(request: Request) {
  try {
    if (isDemoMode()) {
      return NextResponse.json(
        { error: "Payments are off while demo mode is on." },
        { status: 400 }
      );
    }

    const body = (await request.json()) as {
      sessionId?: string;
      senderEmail?: string;
    };
    const sessionId = body.sessionId?.trim();

    if (!sessionId) {
      return NextResponse.json({ error: "sessionId is required." }, { status: 400 });
    }

    const { session } = await verifyPaidCheckoutSession(sessionId);
    const metaKind = session.metadata?.kind;
    const kind = (metaKind === "mixtape"
      ? "mixtape"
      : metaKind === "card"
        ? "card"
        : "letter") as CheckoutKind;
    const metaEmail = session.metadata?.senderEmail?.trim() || "";
    const bodyEmail = body.senderEmail?.trim() || "";
    const senderEmail = isValidSenderEmail(metaEmail)
      ? normalizeSenderEmail(metaEmail)
      : isValidSenderEmail(bodyEmail)
        ? normalizeSenderEmail(bodyEmail)
        : undefined;

    const result = await addPaidCredit(sessionId, kind, senderEmail);
    return NextResponse.json({
      ok: true,
      alreadyApplied: result.alreadyApplied,
      credits:
        kind === "mixtape"
          ? result.usage.mixCredits
          : result.usage.letterCredits,
      kind,
      price:
        kind === "mixtape"
          ? session.metadata?.priceLabel ?? MIX_MULTI_SONG_LABEL
          : kind === "card"
            ? session.metadata?.priceLabel ?? CARD_PRICE_LABEL
            : session.metadata?.priceLabel ?? LETTER_PRICE_LABEL,
      trackedByEmail: Boolean(senderEmail),
    });
  } catch (err) {
    const message =
      err instanceof Error ? err.message : "Could not verify payment.";
    return NextResponse.json({ error: message }, { status: 400 });
  }
}
