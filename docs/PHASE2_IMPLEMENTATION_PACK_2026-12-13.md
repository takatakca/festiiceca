# FESTI-ICE — Phase 2 implementation deliverable
Date: 2026-12-13 (EST)
Scope: FestiIce only. No email, purchases, payments, refunds, DNS/secret changes, migrations, restores, deployments, flag activations, or PR merges.

## Decision
NO-GO for commercial launch; NOT 100% LIVE. Highest priority is owner-authorized verification of canonical domain/hosting, authoritative backend/database, and TAKATAK identity/tenant contract. Do not guess or migrate.

## Evidence reviewed
Current GitHub main: 1c2ffbcfb37941611f05df4470deae6b8c0a06fb.
Application CI: 49189490415 SUCCESS on that SHA.
PostgreSQL guard CI: 49189490327 SUCCESS on that SHA (isolated postgres:17 fixtures only).
Vercel commit status: SUCCESS, target https://vercel.com/takatakcas-projects/festiiceca/G3AJ9wWE6ty4nBcJThTLZQczdcGz; integration status only, not proof of public HTTP or served SHA.
PR #5 remains open/draft/unmerged/mergeable=false; head 272f2bd41c3e8d99eede66bdb0c958da7f3484d5. Preserve it and WORKLOG.md; AGENTS.md says not to redo active work.
Web verifier could not open https://festiiceca.vercel.app/, /api/health, https://festiice.ca/api/health or https://festi-ice.ca/api/health. Result UNKNOWN, not outage.
Drive handoff: https://docs.google.com/document/d/1adqsb88_NGVUja-YCtEnE-f-rjxMabo2AeRp8zLvwsU/edit; supplementary LIVE note: https://docs.google.com/document/d/13if8-4zsxOqMJ76oNJTn1V8PEBpuHwb4TTawZDJJiE/edit. Handoff reports an earlier ~17:35 EST health response on SHA 17d9c3f..., not current main 1c2ffbc... . Drive FestiIce folder search found it; direct folder listing returned zero children.

## Exact evidence excerpts (17 inspected sources)
1. AGENTS.md: “If a line for the same work is active or has an open PR, do not redo it: continue that branch or pick other work.”
2. README.md: “FESTI-ICE itself is one giant world: THE HAVANA RESORT IN WINTER.”
3. WORKLOG.md: “Claude PR #5 active”.
4. docs/AGENT_HANDOFF.md: “PostgreSQL guard CI ... isolated CI fixtures, not the authoritative production PostgreSQL database.”
5. docs/COMPETITOR_REVIEW_2026-12-06.md: “Search participant by name” is deferred pending master identity and scoped PII approval.
6. docs/DECISIONS.md: “Do not migrate unknown database”; repo config points at xsozkxcnjmyjjaorkxlx.
7. docs/DEPLOYMENT.md: “Production blockers unchanged” includes Coolify PostgreSQL, TAKATAK identity, .ca HTTPS, Stripe/SMTP/QR/refund.
8. docs/PROJECT_STATUS.md: public LIVE probes were recorded as DNS exit 6 / HTTP 000, not outage proof.
9. docs/TASK_QUEUE.md: PR #5 is open draft, dirty and not mergeable; author must align Bun lock and clean installs.
10. docs/FI_FINALIZATION_AUDIT_2026-12-10.md: PostgreSQL CI validates temporary isolated fixtures only.
11. docs/PRODUCTION_RELEASE.md: “Maintain FESTIICE_CHECKOUT_ENABLED=false until verified.”
12. .github/workflows/ci.yml: runs npm install before npm ci --dry-run; this does not prove immutable clean install from committed lock.
13. .github/workflows/database-guards.yml: starts disposable postgres:17 and applies fixtures/migrations.
14. Dockerfile.coolify: runtime starts Nitro with node .output/server/index.mjs on port 8080.
15. supabase/config.toml: project_id = "xsozkxcnjmyjjaorkxlx".
16. src/integrations/supabase/client.server.ts: server SDK requires SUPABASE_URL and SUPABASE_SERVICE_ROLE_KEY.
17. src/lib/payment-readiness.ts: checkout requires approved 20-character Supabase ref, matching URL, HTTPS canonical origin, live Stripe, webhook secret, service/publishable keys and SMTP.

## Highest-priority remaining-work table
| Priority | Work | Dependency | Acceptance |
| P0 | Confirm canonical hostname, aliases, provider project and production deployment | Owner decision + read-only Vercel/provider access | Provider-native project ID, production target, domain mapping, valid TLS; public GET /, /api/health, /billets; health deploymentSha equals approved current main SHA |
| P0 | Identify actual production DB/backend/Auth/API architecture | Owner supplies resource UUIDs and read-only access | DB identity, schema, migration ledger, RLS/policies/grants, backup metadata and isolated restore evidence; no LIVE writes |
| P0 | Confirm TAKATAK issuer/audience/JWKS and FestiIce tenant membership/revocation contract | Identity owner contract | Deny anonymous, wrong issuer/audience, expired/revoked, wrong tenant/product, local-role-only and backend outage; allow only authorized FestiIce staff |
| P1 | PR #5 author reconciles divergence and lockfiles | PR author | Conflict resolved without rewriting published history; package/npm/Bun locks aligned; npm ci and Bun frozen install pass; CSP/QR preview verified; request review |
| P1 | Enable main branch protections | Owner/admin | Required PR review + app/DB/deployment checks; force-push/deletion disabled |
| P1 | Stripe/SMTP/ticket/QR/refund/rollback acceptance | Provider access + itemized Matt approval | Signed webhook, idempotent paid/refund events, QR single scan, refund revocation, SMTP no-send verification, rollback proof |
| P2 | Operations/privacy/accessibility/weather/capacity/support readiness | Operator workflows and policy | Tested runbooks, staff training, PII retention and incident drills |

## Architecture guardrail
Current code uses @supabase/supabase-js, Supabase Auth/PostgREST/RPC. Do NOT set SUPABASE_URL to a raw Coolify PostgreSQL connection string. If Coolify PostgreSQL is the chosen store, provide an approved compatible Auth/API layer or a separately planned migration of the application code and identity architecture. Supabase project ref xsozkxcnjmyjjaorkxlx and accessible project anyiaszbjsyrxfgjbwdt are not proven to be the production target; the latter was reported empty.

## Safe configuration template (values intentionally not supplied)
SUPABASE_URL=https://<approved-project-ref>.supabase.co
SUPABASE_PUBLISHABLE_KEY=<provider-issued-publishable-key>
SUPABASE_SERVICE_ROLE_KEY=<server-only-secret>
FESTIICE_APPROVED_SUPABASE_PROJECT_REF=<same-approved-project-ref>
FESTIICE_CANONICAL_ORIGIN=https://<owner-confirmed-host>
FESTIICE_PAYMENT_MODE=live
STRIPE_SECRET_KEY=<live-key-server-only>
STRIPE_WEBHOOK_SECRET=<webhook-signing-secret>
SMTP_HOST=<provider-host>
SMTP_PORT=<provider-port>
SMTP_USER=<provider-user>
SMTP_PASSWORD=<server-only-secret>
SMTP_FROM=<verified-sender>
FESTIICE_CHECKOUT_ENABLED=false
FESTIICE_STAFF_ACCESS_ENABLED=false
FESTIICE_OPERATIONS_WRITES_ENABLED=false
FESTIICE_FINANCE_REVIEW_READS_ENABLED=false
FESTIICE_FINANCE_REVIEW_WRITES_ENABLED=false
FESTIICE_GATE_SCANNING_ENABLED=false
FESTIICE_DELIVERY_RECOVERY_ENABLED=false
Never expose service-role, Stripe or SMTP secrets in VITE_* variables, source, logs, issues or Drive notes.

## Read-only PostgreSQL inventory (only after DB identity is confirmed)
Use a read-only account; this is inspection only:
```sql
BEGIN TRANSACTION READ ONLY;
SELECT current_database(), current_user, inet_server_addr(), version();
SELECT n.nspname, c.relname, c.relkind, c.relrowsecurity, c.relforcerowsecurity
FROM pg_class c JOIN pg_namespace n ON n.oid=c.relnamespace
WHERE n.nspname NOT IN ('pg_catalog','information_schema')
AND c.relkind IN ('r','p','v','m') ORDER BY 1,2;
SELECT schemaname, tablename, policyname, roles, cmd, qual, with_check
FROM pg_policies ORDER BY 1,2,3;
SELECT grantee, table_schema, table_name, privilege_type
FROM information_schema.role_table_grants
WHERE table_schema NOT IN ('pg_catalog','information_schema')
ORDER BY 2,3,1,4;
SELECT n.nspname,p.proname,p.prosecdef,pg_get_userbyid(p.proowner),
pg_get_function_identity_arguments(p.oid)
FROM pg_proc p JOIN pg_namespace n ON n.oid=p.pronamespace
WHERE n.nspname NOT IN ('pg_catalog','information_schema') ORDER BY 1,2;
ROLLBACK;
```
Check whether supabase_migrations.schema_migrations exists before querying it. Read version/name only. Never insert, repair or mark migration rows. Compare with supabase/migrations in Git. No customer PII exports.

## Application sequence
1. Owner confirms domain/provider/project ID and grants read-only provider visibility.
2. Record provider-native production deployment ID, source branch and SHA; do not deploy.
3. Independently GET /, /api/health and /billets; record TLS, status, headers, JSON and served SHA.
4. Confirm actual DB resource, Auth provider and API compatibility; compare provider metadata with config.toml.
5. Run read-only inventory above; inspect migrations, RLS, grants, SECURITY DEFINER RPCs and backup metadata.
6. Restore backup into isolated non-production target and compare schema/migration parity; do not overwrite LIVE.
7. Confirm TAKATAK identity/tenant contract and run deny/allow matrix.
8. PR #5 author reconciles branch/lockfiles; clean npm ci, bun install --frozen-lockfile, lint, tests, SSR smoke and both build targets.
9. Owner/admin enables branch protection and verifies required checks.
10. Verify Stripe test binding and SMTP TLS/no-send only; no customer email or live purchase.
11. Only after itemized approval, run controlled payment/fulfillment/scan/refund/rollback E2E.
12. Release dossier must bind exact SHA, CI IDs, deployment ID, domain/TLS/health, DB migration hash, restore proof, identity tests, provider tests and owner acceptance.

## QA cases and expected outcomes
- npm ci on clean checkout: succeeds without changing package-lock.
- bun install --frozen-lockfile: succeeds; Vite version agrees with package.json/npm lock.
- npm run build:node and npm run build:vercel: both succeed.
- SSR /, /billets, /personnel, /operations, /operations/reviews: render desktop/mobile without secret leakage.
- /api/health: ok=true, service=festiice, deploymentSha exactly equals approved deployed SHA.
- POST /api/checkout with flags/config absent: 503, no order/hold.
- Stripe invalid signature: rejected; duplicate event: idempotent; paid/refund webhook reconciliation remains independent of new-checkout flag.
- Staff wrong issuer/audience, expired/revoked, wrong tenant, local-role-only: denied.
- RLS: tenant A cannot read/update tenant B; anon cannot execute privileged RPC.
- QR unpaid/pending/refunded/void/wrong-date/duplicate: rejected; eligible paid ticket redeemable once.
- Full refund: signed event updates once and revokes QR; duplicate event no-op.
- SMTP: TLS >=1.2 and sender verification; no-send handshake only.
- Backup: isolated restore and schema/version comparison pass; LIVE unchanged.
- Rollback: previous deploy recoverable; ticket/payment ledger not discarded.
- Logs/reports: no buyer email/phone, QR token or raw order data.
- All commercial/staff/write/scan/recovery flags remain false until separately authorized.

## Risk register
| Risk | Severity | Control |
| Wrong DB target | Critical | Confirm provider resource UUID; read-only inventory; isolated restore before any write |
| Raw PostgreSQL substituted for Supabase API | Critical | Keep Supabase-compatible Auth/API or plan full app migration |
| Tenant authorization gap | Critical | Central issuer/JWKS/membership validation and negative tests |
| Premature checkout activation | Critical | All flags OFF; itemized owner approval |
| Duplicate scan/refund | Critical | Atomic SQL, idempotency, audit ledger and E2E |
| Unrestorable backup | Critical | Isolated restore test before migration |
| Stale served SHA / wrong domain | High | Health SHA must match current approved release; independent HTTPS check |
| PR #5 conflicts/lock drift | High | Author reconciles and runs npm/Bun frozen installs |
| No branch protection | High | Required review/checks; no force-push/deletion |
| SMTP send or delivery failure | High | No-send check; owner consent per real message |
| PII leakage | High | Aggregate-only reports, least privilege and retention policy |
| Operational gaps | High | Capacity/weather/accessibility/support/incident runbooks and rehearsal |

## Completion definition
100% LIVE requires independently evidenced source, CI, provider deployment, domain/TLS, database/migrations/RLS, identity/tenant, checkout, Stripe webhook, SMTP, QR admission, refunds, backup/restore, rollback, operations and owner acceptance on one release SHA. Current result is partial source/CI and limited Vercel integration evidence; production data plane and commercial gates remain unaccepted.
