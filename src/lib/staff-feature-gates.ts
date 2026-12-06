/**
 * Transitional safety interlock for FESTI-ICE legacy local Supabase staff roles.
 *
 * An environment flag is NOT proof of TAKATAK identity or tenant entitlement.
 * Operations must remain disabled until master TAKATAK product membership is
 * verified and a real staging end-to-end authorization test has passed.
 *
 * This guard intentionally does not authorize a user: existing API handlers
 * independently validate JWTs, local roles and database RPC permissions.
 */
export type StaffFeature =
  | "operations-read"
  | "operations-write"
  | "finance-read"
  | "finance-write"
  | "gate-scan";

const SECONDARY_FLAG: Record<StaffFeature, string | null> = {
  "operations-read": null,
  "operations-write": "FESTIICE_OPERATIONS_WRITES_ENABLED",
  "finance-read": "FESTIICE_FINANCE_REVIEW_READS_ENABLED",
  "finance-write": "FESTIICE_FINANCE_REVIEW_WRITES_ENABLED",
  "gate-scan": "FESTIICE_GATE_SCANNING_ENABLED",
};

/** Defaults closed, even when an old local JWT carries an admin-like role. */
export function staffFeatureEnabled(
  feature: StaffFeature,
  env: Record<string, string | undefined> = process.env,
): boolean {
  if (env["FESTIICE_STAFF_ACCESS_ENABLED"] !== "true") return false;
  const secondaryFlag = SECONDARY_FLAG[feature];
  return secondaryFlag === null || env[secondaryFlag] === "true";
}
