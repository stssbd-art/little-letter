import { NextResponse } from "next/server";
import type { GeneratedLetter } from "@/types";
import {
  addPaidCredit,
  consumeCardSendAccess,
  consumeSendAccess,
  getCardSendAccess,
  getSendAccess,
  isValidEmailAddress,
  isValidSenderEmail,
  CARD_PRICE_LABEL,
  normalizeEmail,
  normalizeSenderEmail,
} from "@/lib/usage";
import { isStripeConfigured } from "@/lib/stripe";
import { currentUnitPrice } from "@/lib/request-origin";
import { parseVoiceNote } from "@/lib/voice-note";
import { isCardDesignId } from "@/lib/card-designs";
import { insertScheduledSend, parseScheduledAt } from "@/lib/scheduled-sends";

export const dynamic = "force-dynamic";

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as GeneratedLetter & {
      shareExample?: boolean;
      voiceNote?: unknown;
      scheduledAt?: string;
    };

    if (!body?.scheduledAt?.trim()) {
      return NextResponse.json(
        { error: "Pick a date and time to send later." },
        { status: 400 }
      );
    }

    if (!body?.form?.recipientEmail || !isValidEmailAddress(body.form.recipientEmail)) {
      return NextResponse.json(
        { error: "Valid recipient email required." },
        { status: 400 }
      );
    }
    if (!body.form.senderEmail || !isValidSenderEmail(body.form.senderEmail)) {
      return NextResponse.json(
        { error: "Your email is required to track free sends." },
        { status: 400 }
      );
    }
    if (!body.subject?.trim() || !body.message?.trim()) {
      return NextResponse.json(
        { error: "Letter content is missing." },
        { status: 400 }
      );
    }

    let scheduledAt: Date;
    try {
      scheduledAt = parseScheduledAt(body.scheduledAt);
    } catch (err) {
      return NextResponse.json(
        { error: err instanceof Error ? err.message : "Invalid schedule time." },
        { status: 400 }
      );
    }

    const senderEmail = normalizeSenderEmail(body.form.senderEmail);
    const recipientEmail = normalizeEmail(body.form.recipientEmail);
    const isCard = Boolean(
      body.form.cardDesign && isCardDesignId(body.form.cardDesign)
    );
    const access = isCard
      ? await getCardSendAccess(senderEmail)
      : await getSendAccess(senderEmail);
    const letterPriceLabel = isCard ? undefined : (await currentUnitPrice()).label;
    if (!access.allowed) {
      if (access.reason === "tracking_unavailable") {
        return NextResponse.json(
          {
            error:
              "Send tracking is temporarily unavailable. Please try again shortly.",
          },
          { status: 503 }
        );
      }
      return NextResponse.json(
        {
          error: isCard
            ? `E-cards are ${CARD_PRICE_LABEL} each — there is no free card allowance.`
            : `Your first letter is free. Each letter after that is ${letterPriceLabel}. Pay to send this one.`,
          requiresPayment: true,
          price: isCard ? CARD_PRICE_LABEL : letterPriceLabel,
          stripeConfigured: isStripeConfigured(),
        },
        { status: 402 }
      );
    }

    const letter: GeneratedLetter = {
      subject: body.subject,
      message: body.message,
      form: {
        ...body.form,
        senderEmail,
        recipientEmail,
      },
      createdAt: body.createdAt || new Date().toISOString(),
    };

    let voiceNote;
    try {
      voiceNote = parseVoiceNote(body.voiceNote);
    } catch (err) {
      return NextResponse.json(
        { error: err instanceof Error ? err.message : "Voice note is invalid." },
        { status: 400 }
      );
    }

    try {
      if (isCard) {
        await consumeCardSendAccess(senderEmail);
      } else {
        await consumeSendAccess(senderEmail);
      }
    } catch (err) {
      const message =
        err instanceof Error ? err.message : "No send credit available.";
      const paymentRequired =
        message.includes("No send credit") ||
        message.includes("No card send credit");
      return NextResponse.json(
        {
          error: paymentRequired
            ? isCard
              ? `E-cards are ${CARD_PRICE_LABEL} each — there is no free card allowance.`
              : `Your first letter is free. Each letter after that is ${letterPriceLabel}. Pay to send this one.`
            : message,
          requiresPayment: paymentRequired,
          price: isCard ? CARD_PRICE_LABEL : letterPriceLabel,
          stripeConfigured: isStripeConfigured(),
        },
        { status: paymentRequired ? 402 : 503 }
      );
    }

    try {
      const scheduled = await insertScheduledSend({
        senderEmail,
        scheduledAt,
        letter,
        voiceNote,
        shareExample: Boolean(body.shareExample),
        kind: isCard ? "card" : "letter",
      });

      return NextResponse.json({
        ok: true,
        scheduled: true,
        id: scheduled.id,
        scheduledAt: scheduled.scheduledAt,
      });
    } catch (err) {
      try {
        await addPaidCredit(
          `refund-schedule-${Date.now()}-${Math.random().toString(36).slice(2, 10)}`,
          isCard ? "card" : "letter",
          senderEmail
        );
      } catch {
        /* best-effort refund */
      }
      throw err;
    }
  } catch (err) {
    const message =
      err instanceof Error ? err.message : "Could not schedule your letter.";
    return NextResponse.json({ error: message }, { status: 500 });
  }
}

