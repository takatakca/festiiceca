# FESTI-ICE — Staff access release gates

Updated 2026-12-05. This is a **safety interlock**, not a TAKATAK identity integration.

## Default behavior

All staff endpoints fail closed (HTTP 503) when `FESTIICE_STAFF_ACCESS_ENABLED` is absent or not exactly `true`:

| Action | HTTP API | Additional server flag |
| --- | --- | --- |
| View event sessions | `GET /api/operations/sessions` | none |
| Close/reopen a session | `PATCH /api/operations/sessions` | `FESTIICE_OPERATIONS_WRITES_ENABLED` |
| View open Stripe exception reviews | `GET /api/operations/financial-reviews` | `FESTIICE_FINANCE_REVIEW_READS_ENABLED` |
| Record a financial review decision | `PATCH /api/operations/financial-reviews` | `FESTIICE_FINANCE_REVIEW_WRITES_ENABLED` |
| Mark QR admission USED | `POST /api/gate/redeem` | `FESTIICE_GATE_SCANNING_ENABLED` |

All additional flags must be exactly `true`. An explicit flag does not grant any access without the already-required Bearer JWT, server-side role lookup, matching canonical Origin where applicable, authorized service backend, RPC role checks, and complete product/tenant enforcement.

## Mandatory prerequisites before enabling

1. Verify **authoritative FESTI-ICE Supabase** project ref, tables/migrations, credentials and a tested backup. Read-only December check found the connected project `anyiaszbjsyrxfgjbwdt` empty and the source configuration references `xsozkxcnjmyjjaorkxlx`. Do **not** apply schema changes until reconciled.
2. Implement/validate TAKATAK **master identity** and explicit active ClientMembership for this product and tenant. Never trust local role metadata or assign owner/admin automatically; staff privileges must not carry over from another business.
3. Prove live staging deny matrix: anonymous, wrong user, local role without TAKATAK membership, different tenant/product, revoked membership, wrong Origin, expired JWT, missing env and unavailable DB all **deny**. Verify permitted staff can read only its tenant and that only explicitly authorized personnel can close sessions, resolve finance reviews or redeem tickets.
4. Only after independent review, set the minimal read flag first, then each sensitive capability separately. Keep payment switch `FESTIICE_CHECKOUT_ENABLED` and delivery recovery switch OFF until the actual Stripe/Resend/QR E2E and sender checks pass.
5. Verify current GitHub HEAD, both Actions, same SHA in authorized Vercel `READY` production-target deployment, approved public `.ca` DNS and `/api/health` response. On any auth regression **turn flags off**, do not bypass tenant checks.
6. Write the actual changes, CI numbers, backups and owner approvals in `docs/AGENT_HANDOFF.md` and Drive technical handoff.

## Tested in code

`tests/staff-feature-gates.test.ts` asserts default CLOSED, nonliteral/false values rejected, scoped capability flags and a shared master switch. `.github/workflows/ci.yml` tests unauthenticated default-disabled REST outcomes using SSR. App CI `47593802053` and PostgreSQL CI `47593801875` passed on SHA `2f838f78`.

**No new credentials, Supabase project migrations, production permission approvals or Vercel mutations were performed.**
