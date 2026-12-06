# FESTI-ICE — Competitive benchmark verified 2026-12-06

**Competitor:** Lepointdevente.com (Québec ticketing and event operations). Exactly one competitor researched. Official pages consulted live via external web research:

- [Organizer services](https://lepointdevente.com/organizers/services): its mobile validation app provides attendee search by name, attendance totals, and unvalidated counts in real time.
- [Organizer promotions](https://lepointdevente.com/organisateurs/services/promotions): codes, group packages, restricted tariffs, invitations and complementary tariffs.
- [Organizer support/FAQ](https://lepointdevente.com/contact): event sales reporting, complimentary passes, and customer-data analysis tools.

These are descriptions published by the **competitor**. They are not independently verified account-level demonstrations.

## Direct comparison with checked FESTI-ICE code

| Competitor capability | FESTI-ICE evidence at this review | Decision |
| --- | --- | --- |
| QR admission validation | Existing `POST /api/gate/redeem` plus role/paid/date-checked PostgreSQL RPC; disabled on LIVE until TAKATAK authorization is verified | Preserve and harden current implementation |
| Attendance counts / tickets not yet scanned | **Added**: private `operator_slot_attendance(uuid[])` query + `GET /api/operations/sessions` + operations dashboard, 45-second refresh. Code SHA `56c0146f079eadc0511f714772d552b0a40d9c1c`, CI app `47667355304` and PG `47667355343` SUCCESS. | Useful feature implemented at code/CI level; **not confirmed operating LIVE** |
| Search participant by name | No verified, tenant-authorized name lookup in the inspected operations/gate routes | Defer until TAKATAK master identity and scoped PII access + retention policy are approved; do **not** expose names via current aggregate RPC |
| Promo codes, packages, restricted prices | Not verified in current checkout RPC/pricing flow. Money/price changes are highly sensitive | No speculative discount mutation; require approved price rules, auditable calculations and Matt's transaction authorization |
| Complimentary tickets/invitations | No verified approved admin issuance path | No unsolicited mail or free issuance; consent per item and entitlement required |
| Sales reports and buyer exports | Existing limited finance exception review and session operations, not parity with competitor reporting | Prioritize secure aggregate reporting first; customer exports require privacy review |

## New feature: exact scope

- `supabase/migrations/20261206110000_operator_attendance_summary.sql`: restricted service-role-only read RPC, takes a bounded list of slot UUIDs, counts ONLY tickets from `PAID` orders with matching slot and `VALID`/`USED` states. `VOID`/`REFUNDED`, pending purchases and refunded orders never appear in active counts.
- `src/lib/attendance-summary.ts`: rejects unknown slots, duplicate rows, negative/non-integer or inconsistent totals and unsafe JSON numerics; missing slots become zero only if the authoritative RPC query succeeded.
- `GET /api/operations/sessions`: same existing authenticated staff-role and explicit disabled-by-default capability gate, plus the operator stats RPC. No buyer email/phone/QR or raw order records exposed.
- `src/routes/operations.tsx`: session and aggregate statistics with 45-second read-only refresh, descriptive accessible counters and per-slot progress display.
- PostgreSQL and Node verification included in GitHub CI, NOT live DB acceptance.

**Release truth:** GitHub `main` after PR #2 merge was `e85a501db1f3d64ab84e0ed89fb77c72bc2534bc`; feature commit `56c0146f079eadc0511f714772d552b0a40d9c1c` succeeded in code CI, and GitHub reports Vercel integration status SUCCESS. Actual Vercel account API responds 403 and the public `.ca` health URL cannot be verified in this tool. New SQL was **not applied** to production PostgreSQL. Staff access remains disabled, so do not advertise live attendance reporting.

## Boundaries still preventing 100%

- Authoritative PostgreSQL Coolify LIVE service/backup unknown; repository still uses Supabase Auth and PostgREST/RPC. Do not deploy this schema to a wrong or empty hosted Supabase project.
- TAKATAK master identity, active tenant/product entitlements and Matt's owner consent not verified for production.
- Vercel organization authorization / canonical .ca domain / public HTTPS unavailable to independent verification.
- LIVE Stripe payment, SMTP item-specific email, QR admission and refund lifecycle has not been demonstrated. No provider transaction, email, charge, refund, DNS change or billable service was initiated in this session.
- Do **not** use test-mode keys, invent acceptance evidence or bypass owner approval. The fact that automated code verification runs succeeded does not constitute a test-mode customer purchase or live activation.

**Next safe action:** identify authorized Coolify PostgreSQL service and backup, map required Supabase functions/roles to that architecture, verify identity and tenant bridge, then apply ordered schema migrations with explicit owner authority. Add PII-sensitive features only after product-level authorization.

Signed: Takatak (GPT-6).
