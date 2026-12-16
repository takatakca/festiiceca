# FESTI-ICE — Phase 2 implementation pack (MochaHost/cPanel authoritative path)

Date: 2026-12-14 (EST)  
Scope: FESTI-ICE only. Documentation and release gates only. No email, purchase, payment, refund, DNS/secret change, database migration/restore, deployment/restart, feature-flag activation, or merge.

## Decision

**NO-GO for commercial launch; NOT 100% LIVE.**

The canonical hosting decision recorded in the FESTI-ICE Drive handoff (O-18) keeps FESTI-ICE on **MochaHost/cPanel** unless the owner explicitly changes that decision. Vercel observations are historical/secondary evidence only and must not be treated as the authoritative production hosting plan. No Coolify migration is implied or authorized by this document.

## Fresh source evidence

- Current GitHub `main`: `1d4d1d3f48a7fbad67f0be11f5b3c498422f5d4a`.
- Application CI: `49244637845` SUCCESS on that exact SHA.
- PostgreSQL guard CI: `49244637803` SUCCESS on that exact SHA. These checks use isolated PostgreSQL fixtures and do not prove the production database.
- GitHub Vercel commit status on that SHA is SUCCESS, but it is commit-linked integration evidence only.
- Historical PR #5 remains draft/diverged; its code is not the source of this clean documentation replacement.
- Current source build contract: `npm run build:node` -> `.output/server/index.mjs`.
- The tracked historical `festiice-deploy.tar.gz` predates current main and must not be used as a current release artifact.
- No tracked `.env`/secret file is used as release evidence. Runtime variables must be managed by the approved hosting environment.

## P0 — authoritative hosting inventory: MochaHost/cPanel, read-only first

Before any build, sync, restart, or domain change, obtain authenticated **read-only** access to the existing FESTI-ICE cPanel Node application and record:

1. cPanel application identifier/name and account scope.
2. Exact application/document root path.
3. Node.js version selected by cPanel.
4. Passenger/Application Manager configuration.
5. Startup command/file actually used.
6. Current release/build identifier and, where exposed, the Git SHA currently served.
7. Current public hostname(s) mapped to that application.
8. Non-secret environment variable names/configuration only; do not disclose values.
9. Existing rollback mechanism: prior release path, backup artifact, or documented revert procedure.
10. Current restart mechanism, recorded only; **do not restart** without separate authorization.

Acceptance: the inventory must identify one unambiguous FESTI-ICE runtime and a reversible release path. If cPanel cannot prove a current release/SHA, status remains UNKNOWN; do not infer it from a Vercel alias or old archive.

## P0 — public read-only verification after inventory

Only GET/HEAD-style checks are authorized in this pack:

- canonical `/`;
- `/api/health`;
- `/billets`.

Record timestamp, TLS result, HTTP status, relevant cache/security headers, response identity, and any served `deploymentSha`. A health 200 proves only the health handler/source identity it reports; it does not prove database, Stripe, SMTP, tenant, ticket issuance, scan, refund, backup or rollback readiness.

## P0 — backend/database and identity remain separate gates

Do not point `SUPABASE_URL` at a raw PostgreSQL connection string. Current application code expects Supabase-compatible Auth/PostgREST/RPC semantics.

Before enabling staff or commercial capabilities, separately prove:

- authoritative production database/backend identity;
- migration ledger, RLS/policies/grants, SECURITY DEFINER boundaries;
- backup metadata and an isolated restore exercise;
- TAKATAK issuer, audience, JWKS validation and active FESTI-ICE tenant/product membership;
- negative authorization matrix: anonymous, expired/revoked, wrong issuer/audience, wrong tenant/product and local-role-only access denied.

All staff/finance/gate flags remain OFF until that identity/backend work is independently accepted.

## Safe configuration template

Values are intentionally placeholders. **Nothing below authorizes setting a live provider mode.**

```text
SUPABASE_URL=https://<owner-approved-supabase-compatible-project>.supabase.co
SUPABASE_PUBLISHABLE_KEY=<provider-issued-public-key>
SUPABASE_SERVICE_ROLE_KEY=<server-only-secret>
FESTIICE_APPROVED_SUPABASE_PROJECT_REF=<owner-approved-project-ref>
FESTIICE_CANONICAL_ORIGIN=https://<owner-confirmed-canonical-host>

FESTIICE_PAYMENT_MODE=<set-only-after-separate-stripe-live-approval>
STRIPE_SECRET_KEY=<set-only-after-separate-provider-approval>
STRIPE_WEBHOOK_SECRET=<set-only-after-separate-provider-approval>

FESTIICE_SMTP_ENABLED=<false-until-separate-approval>
FESTIICE_OUTBOUND_EMAIL_ENABLED=<false-until-separate-approval>
FESTIICE_SMTP_HOST=<approved-provider-host>
FESTIICE_SMTP_PORT=<approved-provider-port>
FESTIICE_SMTP_USERNAME=<approved-provider-user>
FESTIICE_SMTP_PASSWORD=<server-only-secret>
FESTIICE_TICKET_FROM_EMAIL=<verified-sender>
FESTIICE_MATT_MASTER_REF=<approved-reference>

FESTIICE_CHECKOUT_ENABLED=false
FESTIICE_STAFF_ACCESS_ENABLED=false
FESTIICE_OPERATIONS_WRITES_ENABLED=false
FESTIICE_FINANCE_REVIEW_READS_ENABLED=false
FESTIICE_FINANCE_REVIEW_WRITES_ENABLED=false
FESTIICE_GATE_SCANNING_ENABLED=false
FESTIICE_DELIVERY_RECOVERY_ENABLED=false
```

Do not expose service-role, Stripe, SMTP or recovery secrets in `VITE_*`, source, CI logs, GitHub comments or Drive notes.

## Application sequence

1. Read-only cPanel inventory: app/path, Node, Passenger/startup, current release/SHA, hostname, rollback, non-secret env names.
2. Read-only public GET/HEAD proof on the owner-confirmed canonical host.
3. Confirm authoritative backend/database/Auth architecture.
4. Read-only database inventory and backup metadata only after DB identity is confirmed.
5. Verify TAKATAK issuer/audience/JWKS and tenant membership contract.
6. Keep checkout/staff/finance/gate/recovery flags OFF.
7. Separately review Stripe LIVE/webhook binding; this pack does not authorize enabling it.
8. Separately verify SMTP TLS/configuration with no send; this pack does not authorize sending email.
9. Separately authorize and execute any ticket/payment/QR/refund/rollback acceptance.
10. Only after a distinct deployment authorization: build exact approved main, sync only the FESTI-ICE application, restart only if necessary, then repeat public proof and record the served SHA.

## Required code/CI gates before any future release

- clean `npm ci` from committed npm lock;
- frozen Bun lock verification if Bun remains supported;
- semantic lint;
- unit tests;
- Node server build;
- Vercel build may remain a portability check, not authoritative hosting proof;
- fail-closed checkout/staff/gate API smoke tests;
- security headers and error handling tests;
- no secret files tracked.

## Rollback

This document itself is docs-only and rolls back with a Git revert.

Any future application release must have a separately documented cPanel rollback path **before** a sync/restart is authorized. Never use the historical `festiice-deploy.tar.gz` as the rollback/current-build proof for this release.

## Completion definition

100% LIVE requires one approved release SHA tied to:
- authoritative MochaHost/cPanel runtime inventory;
- canonical-domain TLS/HTTP proof;
- backend/database/migrations/RLS/grants;
- backup + isolated restore;
- TAKATAK identity/tenant authorization;
- Stripe/webhook acceptance;
- SMTP no-send then separately approved send acceptance;
- ticket -> QR -> admission -> refund/revocation lifecycle;
- rollback evidence and owner acceptance.

Current disposition: **PARTIALLY VERIFIED / NOT 100% LIVE / NOT commercially ready.**
