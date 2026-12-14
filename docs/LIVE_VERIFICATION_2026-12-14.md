# FESTI-ICE — Fresh LIVE verification
Date: 2026-12-14 (EST)
Scope: FESTI-ICE only; read-only production verification plus documentation. No purchase, payment, refund, email, external send, DNS change, secret access/change, production migration/restore, deployment/promotion, feature-flag activation, reset, logout, merge, Revenu Québec submission, or changes to BesoinAvocat or any other project.

## Current source and CI
- Repository: https://github.com/takatakca/festiiceca
- Main HEAD: `1d4d1d3f48a7fbad67f0be11f5b3c498422f5d4a`.
- Application CI run [49244637845](https://github.com/takatakca/festiiceca/actions/runs/49244637845): SUCCESS on this exact SHA; job `151499393363` completed successfully through dependency install, locked Coolify dependency verification, SMTP-only code check, lint, payment-readiness tests, server build, closed-checkout SSR smoke, and Vercel SSR build output.
- PostgreSQL guard run [49244637803](https://github.com/takatakca/festiiceca/actions/runs/49244637803): SUCCESS on this exact SHA; job `151499393404` completed successfully through isolated PostgreSQL 17 fixtures, checkout/refund migrations and assertions, refund idempotency/QR revocation, operations/role/audit controls, scanner and attendance tests, and SMTP approval-ledger tests. The workflow used isolated test databases; it is not evidence about the authoritative production database or its backups.
- GitHub commit status `Vercel: success` on the same SHA, target [deployment status](https://vercel.com/takatakcas-projects/festiiceca/5dfp6C3Q2fVDi6vNj5eCkodZNAxh), updated 2026-12-14 08:30:07Z. This is commit-linked integration status, not provider-native deployment metadata.

## Fresh public verification
- A fresh public fetch of [https://festiiceca.vercel.app/api/health](https://festiiceca.vercel.app/api/health) returned `{"ok":true,"service":"festiice","deploymentSha":"1d4d1d3f48a7fbad67f0be11f5b3c498422f5d4a"}`. The served SHA exactly matches current `main`; this is direct evidence that the Vercel alias serves this source SHA.
- [The public root page](https://festiiceca.vercel.app/) was readable and identified FESTI-ICE / Havana Resort / inaugural 2026–2027 season.
- [The tickets page](https://festiiceca.vercel.app/billets) was readable. It states no sale date is published and no payment or reservation is performed. No live sale was attempted.
- Read-only GETs to `/api/operations/sessions` and `/api/operations/financial-reviews` returned HTTP 503. Current source `src/lib/staff-feature-gates.ts` and `docs/STAFF_ACCESS_RELEASE.md` confirm staff endpoints intentionally fail closed with 503 when `FESTIICE_STAFF_ACCESS_ENABLED` is absent or not exactly `true`. The actual Vercel environment values were not accessible, so the exact runtime cause/flag values are not independently proven; do not interpret these 503s as a successful service check or as a general site outage.
- Candidate custom domains are not verified as production aliases: `https://festiice.ca/` and `https://www.festiice.ca/` returned 403; their `/api/health` paths returned 404. `festi-ice.ca` and `www.festi-ice.ca` could not be fetched (`invalid_url` in the public fetch; local curl resolver also failed). The Vercel alias is verified; the owner-confirmed canonical `.ca` hostname is not.
- Local curl and the general web reader could not resolve/open the Vercel alias or the `.ca`/Coolify hosts from this runtime. This is a limitation of those network paths, not proof of a public outage. The independent public fetch above did succeed for the Vercel alias.

## Provider access and exact limits
- The connected Vercel team context lists only the linked project `takatak`; it does not expose `festiiceca` as a linked project.
- Vercel `GET /v7/deployments` returned 403 forbidden for the FESTIICE project scope; `GET /v9/projects/{projectId}` returned 404 not found in the connected scope. Therefore provider-native deployment inventory, domain aliases, runtime logs and environment metadata remain unavailable. These access responses do not establish that the project or deployment is absent.
- No authenticated Coolify application/service UUID, PostgreSQL resource ID, migration inventory, schema/RLS/grant inventory, backup metadata or isolated restore proof was available. The owner-reported Coolify 503 is not used as evidence of LIVE status. A local curl attempt could not resolve the Coolify host.
- Static checkout policy in `src/lib/payment-readiness.ts` requires the checkout flag plus approved Supabase project/origin, Stripe LIVE key and webhook secret, Supabase server/public keys, and SMTP transport. No runtime environment values were inspected. No payment, webhook, email, ticket issuance, QR scan, refund or rollback E2E was run.

## PR and work ownership
- PR #5 remains open/draft/unmerged and `mergeable=false`; it is the active author workstream and includes `WORKLOG.md`, package/lock files and application code. It was not modified, rebased, reviewed, approved or merged.
- PR #6 remains open/draft/unmerged and was not modified.
- `WORKLOG.md` was deliberately left untouched because active PR #5 owns that file. This independent read-only verification is recorded separately rather than conflicting with the active branch.

## Release decision
PARTIAL LIVE VERIFIED — NOT 100% LIVE and NOT commercially ready. The Vercel alias now has fresh public proof that it serves the exact current `main` SHA, and both main CI workflows are green. Remaining gates: owner confirmation of canonical `.ca` domain; provider-native Vercel access or authoritative Coolify app/DB read-only access; authoritative production DB/Auth/tenant identity and backup/restore evidence; TAKATAK issuer/audience/JWKS and active FestiICE membership; Stripe LIVE/webhook binding; SMTP TLS/no-send verification; and separately authorized ticket → QR → admission → refund/revocation → rollback acceptance.

## Next exact action
Owner: confirm the canonical hostname and production backend; then grant Viewer/read-only access to Vercel team `takatakcas-projects` / project `festiiceca` (project ID `prj_qGUb3ABR8oP4OwPGUce9LF9soMAp`) including deployment/domain/runtime metadata, OR provide the authoritative Coolify FESTIICE application/service UUID plus PostgreSQL resource ID and read-only schema/migration/RLS/grant/backup metadata. Keep checkout, staff, operations, finance, gate scanning and delivery recovery flags OFF until the relevant identity, backend and provider tests are independently accepted.

Technical verification only; not Matt's legal or electronic signature.