import { createHmac } from "crypto";
import { hasDatabase, sql } from "@/lib/db";
import { FREE_CARDS, FREE_LETTERS, FREE_MIXTAPES } from "@/lib/usage-labels";

export type IpUsageRecord = {
  letterFreeUsed: number;
  mixFreeUsed: number;
  cardFreeUsed: number;
};

function secret() {
  return (
    process.env.USAGE_SECRET ||
    process.env.STRIPE_SECRET_KEY ||
    "little-letter-dev-secret"
  );
}

/** One-way hash so the free-send lock is per network without storing the raw address. */
export function hashIp(ip: string) {
  return createHmac("sha256", secret()).update(ip.trim()).digest("hex").slice(0, 40);
}

let ensured = false;

async function ensureTable() {
  if (ensured || !hasDatabase()) return;
  await sql`
    CREATE TABLE IF NOT EXISTS ip_send_usage (
      ip_hash TEXT PRIMARY KEY,
      letter_free_used INT NOT NULL DEFAULT 0,
      mix_free_used INT NOT NULL DEFAULT 0,
      card_free_used INT NOT NULL DEFAULT 0,
      updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
    )
  `;
  await sql`
    ALTER TABLE ip_send_usage
    ADD COLUMN IF NOT EXISTS card_free_used INT NOT NULL DEFAULT 0
  `;
  ensured = true;
}

function empty(): IpUsageRecord {
  return { letterFreeUsed: 0, mixFreeUsed: 0, cardFreeUsed: 0 };
}

export async function readIpUsage(ipHash: string): Promise<IpUsageRecord> {
  if (!hasDatabase() || !ipHash) return empty();
  await ensureTable();
  const { rows } = await sql`
    SELECT letter_free_used, mix_free_used, card_free_used
    FROM ip_send_usage
    WHERE ip_hash = ${ipHash}
    LIMIT 1
  `;
  const row = rows[0] as
    | { letter_free_used: number; mix_free_used: number; card_free_used: number }
    | undefined;
  if (!row) return empty();
  return {
    letterFreeUsed: Math.max(0, Math.floor(Number(row.letter_free_used) || 0)),
    mixFreeUsed: Math.max(0, Math.floor(Number(row.mix_free_used) || 0)),
    cardFreeUsed: Math.max(0, Math.floor(Number(row.card_free_used) || 0)),
  };
}

/** Claim the network's one free letter. False when that network already used it. */
export async function claimIpLetterFree(ipHash: string) {
  if (!hasDatabase() || !ipHash) return false;
  await ensureTable();
  const { rows } = await sql`
    INSERT INTO ip_send_usage (ip_hash, letter_free_used, mix_free_used)
    VALUES (${ipHash}, 1, 0)
    ON CONFLICT (ip_hash) DO UPDATE
    SET
      letter_free_used = ip_send_usage.letter_free_used + 1,
      updated_at = NOW()
    WHERE ip_send_usage.letter_free_used < ${FREE_LETTERS}
    RETURNING letter_free_used
  `;
  return Boolean(rows[0]);
}

export async function releaseIpLetterFree(ipHash: string) {
  if (!hasDatabase() || !ipHash) return;
  await ensureTable();
  await sql`
    UPDATE ip_send_usage
    SET
      letter_free_used = GREATEST(letter_free_used - 1, 0),
      updated_at = NOW()
    WHERE ip_hash = ${ipHash}
      AND letter_free_used > 0
  `;
}

export async function claimIpMixFree(ipHash: string) {
  if (!hasDatabase() || !ipHash) return false;
  await ensureTable();
  const { rows } = await sql`
    INSERT INTO ip_send_usage (ip_hash, letter_free_used, mix_free_used)
    VALUES (${ipHash}, 0, 1)
    ON CONFLICT (ip_hash) DO UPDATE
    SET
      mix_free_used = ip_send_usage.mix_free_used + 1,
      updated_at = NOW()
    WHERE ip_send_usage.mix_free_used < ${FREE_MIXTAPES}
    RETURNING mix_free_used
  `;
  return Boolean(rows[0]);
}

export async function claimIpCardFree(ipHash: string) {
  if (!hasDatabase() || !ipHash) return false;
  await ensureTable();
  const { rows } = await sql`
    INSERT INTO ip_send_usage (ip_hash, letter_free_used, mix_free_used, card_free_used)
    VALUES (${ipHash}, 0, 0, 1)
    ON CONFLICT (ip_hash) DO UPDATE
    SET
      card_free_used = ip_send_usage.card_free_used + 1,
      updated_at = NOW()
    WHERE ip_send_usage.card_free_used < ${FREE_CARDS}
    RETURNING card_free_used
  `;
  return Boolean(rows[0]);
}

export async function releaseIpCardFree(ipHash: string) {
  if (!hasDatabase() || !ipHash) return;
  await ensureTable();
  await sql`
    UPDATE ip_send_usage
    SET
      card_free_used = GREATEST(card_free_used - 1, 0),
      updated_at = NOW()
    WHERE ip_hash = ${ipHash}
      AND card_free_used > 0
  `;
}

export async function releaseIpMixFree(ipHash: string) {
  if (!hasDatabase() || !ipHash) return;
  await ensureTable();
  await sql`
    UPDATE ip_send_usage
    SET
      mix_free_used = GREATEST(mix_free_used - 1, 0),
      updated_at = NOW()
    WHERE ip_hash = ${ipHash}
      AND mix_free_used > 0
  `;
}
