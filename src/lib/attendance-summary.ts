export type SlotAttendance = {
  slotId: string; issued: number; admitted: number; awaiting: number;
};

/** Service RPC responses must be finite, nonnegative, internally consistent.
 * No identities, email addresses, QR codes, or financial totals are returned.
 */
function nonnegativeCount(raw: unknown): number | null {
  if (typeof raw !== "number" && (typeof raw !== "string" || !/^[0-9]+$/.test(raw))) return null;
  const value = Number(raw);
  return Number.isSafeInteger(value) && value >= 0 ? value : null;
}

export function normalizeSlotAttendance(raw: unknown, ids: string[]): SlotAttendance[] {
  if (!Array.isArray(raw)) throw new Error("Attendance response unavailable");
  const expected = new Set(ids);
  if (expected.size !== ids.length || ids.length > 1000 || raw.length > ids.length)
    throw new Error("Invalid attendance slot request");
  const received = new Map<string, SlotAttendance>();
  for (const entry of raw) {
    if (!entry || typeof entry !== "object") throw new Error("Invalid attendance entry");
    const row = entry as Record<string, unknown>;
    const id = row["slot_id"];
    const issued = nonnegativeCount(row["issued"]);
    const admitted = nonnegativeCount(row["admitted"]);
    const awaiting = nonnegativeCount(row["awaiting"]);
    if (typeof id !== "string" || !expected.has(id) || received.has(id) ||
        issued === null || admitted === null || awaiting === null ||
        admitted + awaiting !== issued) throw new Error("Invalid attendance summary");
    received.set(id, { slotId: id, issued, admitted, awaiting });
  }
  return ids.map(slotId => received.get(slotId) ?? {
    slotId, issued: 0, admitted: 0, awaiting: 0,
  });
}
