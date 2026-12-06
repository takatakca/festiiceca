/**
 * SMTP transport preparation only. Never treats infrastructure settings as
 * Matt's approval for an individual ticket-email recipient and order.
 */
export type SmtpEnvironment = Record<string, string | undefined>;
const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function smtpTransportConfigured(env: SmtpEnvironment = process.env): boolean {
  const host = env["FESTIICE_SMTP_HOST"];
  const port = env["FESTIICE_SMTP_PORT"];
  const from = env["FESTIICE_TICKET_FROM_EMAIL"];
  return env["FESTIICE_SMTP_ENABLED"] === "true"
    && env["FESTIICE_OUTBOUND_EMAIL_ENABLED"] === "true"
    && !!env["FESTIICE_MATT_MASTER_REF"]
    && env["FESTIICE_MATT_MASTER_REF"]!.length >= 8
    && !!host && /^[a-z0-9][a-z0-9.-]{1,250}$/i.test(host)
    && (port === "465" || port === "587")
    && !!env["FESTIICE_SMTP_USERNAME"]
    && !!env["FESTIICE_SMTP_PASSWORD"]
    && !!from && EMAIL.test(from);
}

/** A missing or mismatched per-order owner record is never consent. */
export function approvedOrderMatches(
  authorization: unknown,
  orderId: string,
  recipient: string,
  ownerRef: string | undefined,
): boolean {
  if (!authorization || typeof authorization !== "object" ||
      !ownerRef || ownerRef.length < 8) return false;
  const record = authorization as {
    order_id?: unknown; approved_recipient?: unknown;
    approved_by?: unknown; approved_at?: unknown; valid_until?: unknown;
    claimed_at?: unknown; sent_at?: unknown;
  };
  const now = Date.now();
  const approvedAt = typeof record.approved_at === "string"
    ? Date.parse(record.approved_at) : NaN;
  const expiry = typeof record.valid_until === "string"
    ? Date.parse(record.valid_until) : NaN;
  return record.order_id === orderId
    && record.approved_recipient === recipient
    && record.approved_by === ownerRef
    && Number.isFinite(approvedAt) && approvedAt <= now
    && Number.isFinite(expiry) && expiry > now
    && record.claimed_at == null
    && record.sent_at == null;
}
