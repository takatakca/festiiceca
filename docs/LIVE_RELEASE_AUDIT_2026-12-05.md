# FESTI-ICE — Live release audit and owner constraints

**Date:** 2026-12-05 (America/Toronto)  
**Agent:** Taktak  
**Repository:** `takatakca/festiiceca`  
**Audit branch:** `taktak/live-release-audit-2026-12-05`  
**Starting main SHA:** `490e92a1763e2aaa65ceae63dba6d3b6370221ed`

## Owner's binding operating constraints

- Production/live only; do not configure or use Stripe test mode or test keys.
- No purchases, paid subscriptions, or billable infrastructure creation.
- No outbound email, customer notification, payment, refund, or other external send/action without Matt's explicit approval for that individual item.
- Transactional email must use SMTP only. Resend is not an approved substitute.
- MongoDB is prohibited. Required database target is PostgreSQL self-hosted on Coolify.
- Never delete, expire, rotate, or renew an existing Stripe key.
- Do not claim a feature is live or verified without direct evidence.
- Keep a running worklog and handoff, signed Taktak.
- Do not bypass repository, team, or provider authorization.

## Verified repository state

- Main HEAD at audit start: `490e92a1763e2aaa65ceae63dba6d3b6370221ed`.
- No open pull requests and no open issues at audit start. One historical PR (#1) is closed and merged; it added a migration revoking public execution of ticketing RPCs.
- Current main SHA CI: application workflow `47593909942` SUCCESS; PostgreSQL guard workflow `47593909921` SUCCESS.
- GitHub commit status for current SHA reports Vercel `success`. This is GitHub's integration status only; it is not independent Vercel API verification or public-domain HTTP proof.
- The earlier code features for checkout compensation, ticket email recovery, staff API interlocks, finance review, and QR redemption are already in the repository. Do not redo them.

## P0 blockers found

### 1. Production database target is unresolved and conflicts with owner architecture

- `supabase/config.toml` points to project ref `xsozkxcnjmyjjaorkxlx`.
- That ref is not among the five Supabase projects currently accessible to the connected account.
- The accessible project named `FESTI ICE` is `anyiaszbjsyrxfgjbwdt`, region `ca-central-1`, status `ACTIVE_HEALTHY`, but read-only inspection reports **zero public tables and zero migrations**.
- The application currently uses `@supabase/supabase-js`, Supabase Auth/PostgREST RPCs and requires `SUPABASE_URL`, `SUPABASE_PUBLISHABLE_KEY`, and `SUPABASE_SERVICE_ROLE_KEY`. Its current Dockerfile deploys only the Node/Nitro app; it does not deploy PostgreSQL.
- This does not yet satisfy the owner's explicit target of PostgreSQL self-hosted on Coolify. No database migration was applied and no project was created. Do not point the application at the empty connected project or silently substitute hosted Supabase.

**Required resolution:** identify the authoritative Coolify PostgreSQL service/host, its backup and restore status, the intended SQL connectivity/authentication architecture, and the canonical production credentials via protected environment configuration. Do not ask for secrets in chat.

### 2. SMTP-only email requirement conflicts with current implementation

- Current `src/lib/payment-readiness.ts` requires `RESEND_API_KEY` and `FESTIICE_TICKET_FROM_EMAIL`.
- The current delivery implementation uses Resend semantics and its documented idempotency window. It is not SMTP.
- No customer emails have been sent in this audit.

**Required resolution:** replace the Resend transport with the approved SMTP transport, preserving durable delivery state, duplicate-send prevention, privacy, and retry boundaries. Verify SMTP host/port/TLS/auth/sender through protected Coolify variables without exposing credentials. Do not send an email until Matt approves that specific send.

### 3. Live-only rule is stricter than current code

- Current `paymentProcessingConfigured()` accepts both `FESTIICE_PAYMENT_MODE=test` with `sk_test_` and `live` with `sk_live_`.
- Owner's current instruction is LIVE only. No test-mode key or mode may be used for this project going forward.
- No Stripe key was read, changed, expired, rotated, or renewed.

**Required resolution:** tighten the release gate and regression tests to accept only `FESTIICE_PAYMENT_MODE=live` with an existing `sk_live_` key, while preserving the existing Stripe webhook secret and all existing keys. Do not change provider keys.

### 4. Vercel project authorization prevents independent deployment inspection

- GitHub commit status on `490e92a1` reports Vercel `success` and links to the deployment integration.
- Direct Vercel deployment listing for project `festiiceca` under team `takatakcas-projects` returns HTTP 403, team access required.
- No public approved .ca domain has been verified. The canonical domain remains unresolved in earlier docs (`festiice.ca` vs `festi-ice.ca`).
- A new single-use Vercel consent link has been generated separately for the owner; it is not stored here because it expires quickly.

**Required resolution:** owner approves the Vercel team consent link, then deployment details for the exact main SHA and public HTTPS `/api/health` are independently checked. No access-control bypass.

### 5. Checkout end-to-end remains unverified

The code contains checkout creation, webhook settlement, capacity locking, QR issuance, email delivery, QR redemption, and full-refund QR revocation logic. CI covers application logic and disposable PostgreSQL fixtures. This is not proof of a real payment lifecycle.

**Owner approval required before any real external action:** a specific live Stripe checkout/payment amount and account, a specific recipient/sender and SMTP email, and the exact live QR admission/refund actions to be exercised. No charge, refund, outbound email, ticket issuance, or customer-facing test was attempted in this audit.

## Release state

Keep all of these closed until the relevant dependency is independently verified:
- `FESTIICE_CHECKOUT_ENABLED`
- `FESTIICE_STAFF_ACCESS_ENABLED`
- `FESTIICE_OPERATIONS_WRITES_ENABLED`
- `FESTIICE_FINANCE_REVIEW_READS_ENABLED`
- `FESTIICE_FINANCE_REVIEW_WRITES_ENABLED`
- `FESTIICE_GATE_SCANNING_ENABLED`
- `FESTIICE_DELIVERY_RECOVERY_ENABLED`

No production database migration, provider mutation, charge, refund, email, domain switch, deployment promotion, or feature-flag enablement occurred during this audit.

## Next actions

1. Obtain Vercel team consent and verify the exact production deployment + approved public hostname.
2. Confirm the PostgreSQL-on-Coolify target and backup; reconcile or replace the current Supabase-specific data/auth architecture without losing existing project data.
3. Replace Resend with SMTP-only transport and update tests/docs.
4. Enforce live-only Stripe configuration in code and regression tests; do not touch existing keys.
5. Reconcile TAKATAK master identity and explicit FESTI-ICE tenant/product membership before staff access.
6. After owner item-by-item approval, execute the real payment → SMTP delivery → QR admission → full refund/revocation lifecycle. Keep the checkout closed until this evidence exists.

**Signed: Taktak**
