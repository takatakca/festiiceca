## Fresh continuation — 2026-12-11, 13:31 EST (main 46189222 CI green; public LIVE proof still blocked)

- Exact `main` HEAD re-read: `46189222bf6546dab26bfac5b119379e6c3e04a1`, commit `docs: hand off FESTIICE live blockers to Taktak`, created `2026-12-11T18:31:28.323Z` (GitHub commit timestamp: 2026-12-11T18:24:23Z). The branch API reports `protected=false` and `protection.enabled=false`; the separate branch-protection endpoint itself returns 403 `Resource not accessible by integration`, so detailed rules could not be independently read.
- **Application CI: SUCCESS on this exact SHA.** [FESTI-ICE CI run 48846913764](https://github.com/takatakca/festiiceca/actions/runs/48846913764), run #180, push event; build job and all steps completed successfully, including dependency install, SMTP-only transport enforcement, lint, payment-readiness regression tests, server build, SSR/closed-checkout smoke test and Vercel SSR output verification.
- **PostgreSQL guard CI: SUCCESS on this exact SHA.** [Database guard run 48846913842](https://github.com/takatakca/festiiceca/actions/runs/48846913842), run #146, push event; isolated checkout/refund/QR/operations/finance/SMTP fixtures and all job steps passed. This is isolated CI database coverage, not evidence of the actual production database, migration ledger, RLS, grants, tenant data or backup/restore state.
- **Vercel GitHub status context: SUCCESS** for this SHA, target [63YF1LvwrArtmmDALctZDwmnfBMv](https://vercel.com/takatakcas-projects/festiiceca/63YF1LvwrArtmmDALctZDwmnfBMv). It is a commit-associated integration signal only; actual deployment metadata, production alias/domain assignment, runtime health and the SHA served publicly were not independently readable.
- **PR #5 remains open / draft / unmerged**, head `272f2bd41c3e8d99eede66bdb0c958da7f3484d5`, base `f094c57c1b6725db3f161480c49ea0b507a4f6ad`, latest PR metadata `mergeable=false`. Its review list is empty. Comparison from current main to PR head: main is 33 commits ahead and the PR head is 3 commits ahead (diverged from merge base `f094c57c...`). PR #5 changes 10 files, including `WORKLOG.md`, package/lock files, route/server/security-header code, favicon and tests. Preserve that active author branch: no review, approval, merge, rebase, cherry-pick, metadata change or `WORKLOG.md` edit.
- **Public LIVE proof (read-only, rechecked):** GET attempts for `https://festiiceca.vercel.app/`, `/api/health`, `/billets`, `https://festiice.ca/api/health`, `https://www.festiice.ca/api/health` and `https://festi-ice.ca/api/health` all failed DNS resolution (curl exit 6, HTTP 000; no DNS answer). A Vercel-edge direct-connect probe to `76.76.21.21:443` for root, health and billets also failed to connect (curl exit 7, HTTP 000). Web verifier cannot open those public URLs or the deployment target. No HTTP response/body, health JSON, canonical-domain resolution, or served `deploymentSha` was obtained. This is an access/resolver failure and does **not** establish that the website is down.
- **Google Drive:** fresh plugin-directory result remains `DISABLED_BY_ADMIN`, `NOT_AVAILABLE`, `installed=false`; no Drive actions/tools are exposed. No Drive document was read, written or synced. **This checkpoint is GitHub-only and is not synced to Google Drive.**
- **Exact owner/operator blocker and next action:** (1) Confirm which public hostname is canonical (`festiice.ca` vs `festi-ice.ca`, and whether `www` is an alias) and identify the authoritative production DB/project/tenant; then (2) grant the connected account Viewer/read-only access to Vercel team `takatakcas-projects`, project `festiiceca` (project ID `prj_qGUb3ABR8oP4OwPGUce9LF9soMAp`), covering deployment records, domain mapping, runtime logs and non-secret project metadata; **or** provide the authoritative Coolify FESTI-ICE application/service UUID and PostgreSQL resource ID, plus read-only migration ledger, schema/tables, RLS/policies/grants and backup/restore metadata. The owner/operator must then provide a reachable independent GET result for the confirmed canonical root, `/api/health` and `/billets`, including the actual served commit SHA. Only after that can the live migrations/RLS/grants/backups, TAKATAK master issuer/audience/JWKS and `festiice` tenant boundary be reconciled, followed by separately authorized Stripe LIVE/webhook, SMTP no-send configuration, ticket/QR issuance, scan, refund/revocation and rollback acceptance.
- **Guardrails/release decision:** no email (including completion email), purchase, payment, refund, approval or sharing of personal data, DNS change, secret access/change, production DB migration/restore, manual deployment/promotion, feature-flag activation, PR review/approval/merge or active PR branch modification occurred. Keep checkout, ticket sales, staff, operations, finance, gate scanning and recovery OFF. **Not 100% LIVE and not commercially finalized:** CI and the Vercel integration signal are green, but public HTTP/served SHA and authoritative production DB/tenant/security/provider acceptance remain unverified.

---

## Fresh continuation — 2026-12-11 13:17 EST (current main/PR, branch policy and public LIVE probe)

**Exact checkpoint base:** `f52ba58bbc9e9c477cb9e490998bf4b314548df2`, commit `docs(festiice): record fresh public and provider verification`. A fresh `refs/heads/main` read and commit-tree read immediately before this notes update confirmed this exact SHA and tree. The base commit itself changes only the four documentation paths in this note.

- **Current main CI: PASS on exact SHA `f52ba58bbc9e9c477cb9e490998bf4b314548df2`.** Application CI [48843526222](https://github.com/takatakca/festiiceca/actions/runs/48843526222) completed `success` (push; updated `2026-12-11T18:06:29Z`); PostgreSQL guard [48843526204](https://github.com/takatakca/festiiceca/actions/runs/48843526204) completed `success` (push; updated `2026-12-11T18:06:19Z`). The DB guard is isolated test fixtures, not a production DB/migration/RLS/backup inspection.
- **Vercel status on exact SHA: SUCCESS.** GitHub commit status context `Vercel` is `success`, target [GAf9j7VkeTKUfB86uGQ5Ch9QTgAh](https://vercel.com/takatakcas-projects/festiiceca/GAf9j7VkeTKUfB86uGQ5Ch9QTgAh). The target detail page could not be opened by the web verifier; no deployment metadata or deployed production SHA was obtained. Treat this as a green commit-associated integration signal, not public HTTP proof.
- **Main branch protection:** GitHub branch object `branches/main` reports `protected=false`. The precise follow-up is for the repository owner/admin to enable main branch protection (PR-required changes, require the application CI, PostgreSQL guard and Vercel checks, block force-push/deletion, and require up-to-date review/status where appropriate). The branch-protection settings endpoint has previously returned 403 to this integration, so I did not change those settings.
- **PR #5:** remains the sole open PR, `open / draft / unmerged`, head `272f2bd41c3e8d99eede66bdb0c958da7f3484d5`, base `f094c57c1b6725db3f161480c49ea0b507a4f6ad`, current metadata `mergeable=true`. App CI [48815085215](https://github.com/takatakca/festiiceca/actions/runs/48815085215), DB guard [48815085241](https://github.com/takatakca/festiiceca/actions/runs/48815085241) and PR Vercel preview [7GFN99kp6D6wSX9rgSN7pdAHRY42](https://vercel.com/takatakcas-projects/festiiceca/7GFN99kp6D6wSX9rgSN7pdAHRY42) are SUCCESS. PR review-list API returned an empty array (no submitted reviews). The latest compare `PR head ... main` reports `ahead_by=31`, `behind_by=3` (diverged); main-only changes are exactly these four documentation files. PR #5 changes `WORKLOG.md`, `bun.lock`, `package-lock.json`, `package.json`, `public/favicon.ico`, `src/lib/security-headers.ts`, `src/routes/billets.tsx`, `src/routes/index.tsx`, `src/server.ts`, and `tests/security-headers.test.ts`. Do not alter the PR branch, files, draft status, or its active `WORKLOG.md`; do not approve, review, merge, rebase or cherry-pick.
- **Public LIVE probes (read-only):** normal GETs to `https://festiiceca.vercel.app/`, `/api/health`, `/billets`, `https://festiice.ca/api/health`, `https://festi-ice.ca/api/health`, and `https://www.festiice.ca/api/health` again returned HTTP `000`, curl exit `6`, `Could not resolve host`. A DNS-bypass HTTPS attempt pinning `festiiceca.vercel.app` to the previously documented Vercel edge IP `76.76.21.21` for root, health and billets also failed HTTP `000`, curl exit `7`, `Could not connect to server`. The web verifier could not open all six public URLs or the current Vercel target. No DNS response, TCP session, HTTP status/body, health JSON or served `deploymentSha` was obtained. This verifier/runtime network failure is not evidence that the application is down.
- **Provider status:** Vercel's public status page reports `All Systems Operational`; DNS, CDN, Functions and YUL1 show operational and no incident is reported for Dec 11, 2026 ([Vercel status](https://vercel.statuspage.io/)). This rules out only a publicly declared broad platform incident and does not certify this project/domain.
- **Provider access / Google Drive:** plugin discovery reports Vercel and Supabase `ENABLED / AVAILABLE` but `installed=false`; no project-native Vercel/Supabase/Coolify/PostgreSQL read-only tools are available in this session. Google Drive remains `DISABLED_BY_ADMIN / NOT_AVAILABLE / installed=false`, no Drive tools/actions are exposed, and no Drive file was read, written or synced. **This update is GitHub-only; it is not synced to Google Drive.**
- **Exact owner/operator blocker and next actions:** (1) Grant the connected account Viewer/read-only access on authoritative Vercel team `takatakcas-projects` and project `festiiceca` (project ID `prj_qGUb3ABR8oP4OwPGUce9LF9soMAp`) for production deployments, domains, runtime logs and non-secret environment metadata; OR provide the authoritative Coolify FESTI-ICE application/service UUID and PostgreSQL resource ID plus read-only migration inventory, schema/tables, RLS/policies/grants and backup/restore metadata. (2) Owner explicitly confirms canonical domain (`festiice.ca`, `festi-ice.ca`, and whether `www` is canonical) and production DB/project/tenant reference. (3) Owner/admin enables branch protection on `main` and requires the CI/DB/Vercel checks. (4) From an owner-observed reachable public network, retrieve GET results for canonical root, `/api/health`, `/billets`, and exact deployed SHA; then reconcile production migrations/RLS/grants/backups, verify TAKATAK master identity and `festiice` tenant isolation, and complete only individually approved Stripe LIVE → SMTP → ticket/QR issue and scan → refund/revocation → rollback acceptance. Keep secrets in protected provider interfaces; do not share secrets or personal data.
- **Guardrails / disposition:** no email (including completion email), purchase, payment, refund, personal-data approval/sharing, DNS change, secret read/change, production migration/restore, manual deployment/promotion, feature-flag activation, PR review/approval/merge or author-branch modification was performed. Keep checkout, sales, staff, operations, finance, gate scanning and recovery OFF. **Not 100% LIVE / not commercially finalized:** current main CI and Vercel status pass, but independent public HTTP, actual production served SHA, production DB/tenant/security and end-to-end provider acceptance remain unverified.

---

## Fresh read-only continuation — 2026-12-11 (current GitHub/API + public network recheck)

**Exact `main` snapshot before this documentation-only checkpoint:** `1e68ad5067577a79f11f30d08f5e05b8f5a2411d` (parent of this checkpoint: `021cea28e091529215e802c53686891f784e11d4`). Branch endpoint still reports `protected=false`.

- **Application CI PASS on exact SHA:** [FESTI-ICE CI #48841958285](https://github.com/takatakca/festiiceca/actions/runs/48841958285) completed **SUCCESS**; build job completed with no failed steps.
- **PostgreSQL guard PASS on exact SHA (isolated fixtures only):** [DB guard #48841958378](https://github.com/takatakca/festiiceca/actions/runs/48841958378) completed **SUCCESS**; checkout-guards completed with no failed steps. It does not certify production migrations, RLS, grants, tenant state, backup or restore.
- **Vercel GitHub context PASS (integration only):** `Vercel: success`, target [EqYjYLWAACY71VcnV9erLzmQVT7d](https://vercel.com/takatakcas-projects/festiiceca/EqYjYLWAACY71VcnV9erLzmQVT7d). Neither the target page nor project-native deployment metadata, configured domains, runtime logs or served production SHA were independently readable.
- **PR #5 remains the sole open PR:** [PR #5](https://github.com/takatakca/festiiceca/pull/5) is `open`, `draft=true`, `merged=false`, currently `mergeable=true / clean`; head `272f2bd41c3e8d99eede66bdb0c958da7f3484d5`, base `f094c57c1b6725db3f161480c49ea0b507a4f6ad`, 3 commits / 10 files. No submitted reviews were returned. App CI [48815085215](https://github.com/takatakca/festiiceca/actions/runs/48815085215), DB guard [48815085241](https://github.com/takatakca/festiiceca/actions/runs/48815085241) and PR Vercel context [7GFN99kp6D6wSX9rgSN7pdAHRY42](https://vercel.com/takatakcas-projects/festiiceca/7GFN99kp6D6wSX9rgSN7pdAHRY42) remain **SUCCESS**. The PR author has an active work-log entry and PR diff changes `WORKLOG.md`; leave that draft, its branch and work log untouched (no review, approval, merge, rebase, cherry-pick or edits).
- **Main versus PR base:** compare from PR base to this HEAD is `ahead_by=30`, `behind_by=0`. The only changed paths in main's divergence are exactly the four tracking files: `docs/AGENT_HANDOFF.md`, `docs/FI_FINALIZATION_AUDIT_2026-12-10.md`, `docs/PROJECT_STATUS.md`, and `docs/TASK_QUEUE.md`; no main-only application source path differs.
- **Public LIVE HTTP attempts (read-only):** fresh curl HEAD requests for `https://festiiceca.vercel.app/`, `/api/health`, `/billets`, `https://festiice.ca/api/health`, `https://www.festiice.ca/api/health` and `https://festi-ice.ca/api/health` returned HTTP `000`, curl exit `6`, `Could not resolve host`. A DNS-bypass attempt using a temporary `curl --resolve festiiceca.vercel.app:443:76.76.21.21` for root, health and billets returned HTTP `000`, curl exit `7`, `Could not connect to server`. No DNS answer, TCP session, HTTP response/body, health JSON or served `deploymentSha` was obtained. Web opens for all six public URLs and the current Vercel target returned inaccessible/internal error. This is the available environment/verifier network path failing; it is **not proof the application is down**.
- **Provider access:** the plugin directory lists Vercel and Supabase as available but `installed=false`; no Vercel, Coolify, Supabase or PostgreSQL project-native tools/connections are exposed. No provider credential or secret was read or changed; no personal data was accessed.
- **Google Drive:** freshly rechecked as `DISABLED_BY_ADMIN`, `NOT_AVAILABLE`, `installed=false`; no Drive tools/actions are exposed. No Drive note/file was read, written or synced. This checkpoint is GitHub-only and **not synced to Google Drive**.
- **Work log:** not changed; PR #5 currently owns an active work-log entry and edits the same `WORKLOG.md` file. All four notes below preserve their prior content and add this checkpoint at the top.

**Exact owner/operator blocker and next action:** (1) grant the connected account **Viewer/read-only** on authoritative Vercel team/project `takatakcas-projects / festiiceca` (recorded project ID `prj_qGUb3ABR8oP4OwPGUce9LF9soMAp`) for production deployments, domains, runtime logs and non-secret metadata; **or** provide the authoritative Coolify FestiIce application/service UUID and PostgreSQL resource ID with read-only migration ledger, schema, RLS/policies/grants and backup/restore metadata. (2) Explicitly confirm the canonical public domain (`festiice.ca` vs `festi-ice.ca`, including whether `www` is canonical) and the actual production DB/project/tenant reference. (3) Supply a reachable owner-observed/independent GET of canonical root, `/api/health`, `/billets` and the actual deployed SHA. Once available, reconcile production migrations/RLS/grants/backups and verify TAKATAK master identity plus `festiice` tenant isolation, then complete only individually authorized Stripe LIVE, SMTP, ticket/QR issue and scan, refund/revocation and rollback acceptance. Keep secrets in protected provider interfaces, never chat.

No email (including completion email), purchase, payment/refund, DNS/secret change, production migration/restore, manual deployment/promotion, PR review/approval/merge, commercial-flag activation, or approval/sharing of personal data occurred. Keep checkout, sales, staff, operations, finance, gate scanning and recovery OFF.

**Disposition:** exact-commit GitHub app CI, fixture guard tests and Vercel integration status pass. Public production HTTP, served SHA, owner-authoritative backend and commercial provider acceptance remain unverified. **Do not mark 100% LIVE or commercially finalized.**

---

## Latest read-only checkpoint — 2026-12-11 12:57 EST

**Exact `main` snapshot before this docs-only checkpoint:** `021cea28e091529215e802c53686891f784e11d4`. GitHub branch endpoint reports `protected=false`.

| Gate | Latest result | Evidence / limitation |
|---|---|---|
| Main application CI | PASS | [FESTI-ICE CI #48841755805](https://github.com/takatakca/festiiceca/actions/runs/48841755805) completed SUCCESS on exact SHA `021cea28e091529215e802c53686891f784e11d4`; build step SUCCESS. |
| Main PostgreSQL guard | PASS (fixtures only) | [DB guard #48841756041](https://github.com/takatakca/festiiceca/actions/runs/48841756041) completed SUCCESS on exact SHA `021cea28e091529215e802c53686891f784e11d4`; checkout-guards SUCCESS. Fixture tests do not prove production DB migrations, RLS, grants, tenant or backup readiness. |
| Main Vercel context | PASS (integration only) | GitHub commit status `Vercel: success`, target [BfwmjH9VfyKVq5iVzv1ujWvHXPez](https://vercel.com/takatakcas-projects/festiiceca/BfwmjH9VfyKVq5iVzv1ujWvHXPez). The target page cannot be independently opened; no served production SHA or public HTTP response was obtained. |
| PR #5 | OPEN / DRAFT / UNMERGED | [PR #5](https://github.com/takatakca/festiiceca/pull/5), head `272f2bd41c3e8d99eede66bdb0c958da7f3484d5`, base `f094c57c1b6725db3f161480c49ea0b507a4f6ad`, 3 commits / 10 files. Latest metadata says `mergeable=true / clean`; no submitted reviews. App CI [48815085215](https://github.com/takatakca/festiiceca/actions/runs/48815085215), DB guard [48815085241](https://github.com/takatakca/festiiceca/actions/runs/48815085241), and preview Vercel context [7GFN99kp6D6wSX9rgSN7pdAHRY42](https://vercel.com/takatakcas-projects/festiiceca/7GFN99kp6D6wSX9rgSN7pdAHRY42) are SUCCESS. Leave the active draft, its author and `WORKLOG.md` untouched; no approval, review or merge. |
| Main vs PR base | DOCS ONLY divergence | GitHub compare from PR base to this SHA: main is 29 commits ahead, 0 behind. The only changed paths are `docs/AGENT_HANDOFF.md`, `docs/FI_FINALIZATION_AUDIT_2026-12-10.md`, `docs/PROJECT_STATUS.md` and `docs/TASK_QUEUE.md`; no main-only app source changes. |
| Public LIVE GET | BLOCKED / inconclusive | GETs to Vercel root, `/api/health`, `/billets`, `festiice.ca/api/health`, `www.festiice.ca/api/health` and `festi-ice.ca/api/health` returned HTTP 000 / curl exit 6, `Could not resolve host`. Web verifier also cannot open these URLs or the current Vercel target. No DNS answer, HTTP status/body, health JSON or served `deploymentSha`. This is not proof of an outage. |
| DNS-bypass probe | BLOCKED at TCP connect | A read-only GET to `festiiceca.vercel.app` using temporary `curl --resolve ...:76.76.21.21` for root, health and billets bypassed local name resolution but failed immediately with curl exit 7, `Could not connect to server`; no HTTP response. No DNS, routing or site configuration was changed. |
| Provider access | NOT CONNECTED | Plugin discovery lists Vercel and Supabase as ENABLED/AVAILABLE but `installed=false`; no Vercel/Supabase/Coolify/PostgreSQL project-native tool is exposed. No provider secrets or personal data accessed. |
| Google Drive | BLOCKED: `DISABLED_BY_ADMIN` | Fresh directory lookup: `DISABLED_BY_ADMIN`, `NOT_AVAILABLE`, `installed=false`; no Drive tools/actions. No Drive note/file read, written or synced. **This checkpoint is GitHub-only, not synced to Drive.** |
| Work log | Not edited | PR #5 edits `WORKLOG.md` and remains the active draft; avoid conflicting writes. |

**Exact owner/operator blocker and next action:** grant the connected account Viewer/read-only access to authoritative Vercel team/project `takatakcas-projects / festiiceca` (project ID previously recorded as `prj_qGUb3ABR8oP4OwPGUce9LF9soMAp`) including production deployment records, domain mapping, runtime logs and non-secret metadata; **or** supply the authoritative Coolify FESTI-ICE application/service UUID and PostgreSQL resource ID with read-only migration ledger, schema, RLS/policies/grants and backup/restore metadata. Owner must explicitly confirm the canonical public domain (`festiice.ca` vs `festi-ice.ca`, and `www`) and authoritative production DB/project/tenant. Then provide an owner-observed or independently reachable GET for canonical root, `/api/health`, `/billets` and the deployed SHA. After that, reconcile production migrations/RLS/grants/backups and TAKATAK master identity/tenant, then complete individually authorized Stripe LIVE, SMTP, ticket/QR issue/scan, refund/revocation and rollback acceptance.

No email, purchase, payment/refund, personal-data approval/sharing, DNS or secret change, production migration/restore, manual deployment/promotion, PR review/approval/merge or commercial-flag activation. Keep checkout, sales, staff, operations, finance, gate scanning and recovery OFF. **Not 100% LIVE-certified or commercially finalized.**

---

## Fresh continuation — 2026-12-11 12:46 EST

**Exact starting `main` HEAD:** `157e741adbe5b4465465432497af79fd33b1f92e`; branch protection remains disabled (`protected=false`). This is a read-only production verification checkpoint; the only repository write from this continuation is this documentation update.

- **Main application CI:** [FESTI-ICE CI #48838012227](https://github.com/takatakca/festiiceca/actions/runs/48838012227) completed **SUCCESS** on exact SHA `157e741adbe5b4465465432497af79fd33b1f92e`; the build job passed with no failed steps.
- **Main PostgreSQL guards:** [DB guard #48838012209](https://github.com/takatakca/festiiceca/actions/runs/48838012209) completed **SUCCESS** on the same SHA; checkout-guards passed with no failed steps. This exercises isolated test fixtures only; it does not establish production DB migration/RLS/grant, backup or restore state.
- **Main Vercel GitHub status:** `Vercel: success`, target [ERje4FYeF7unkipo28QFENojtZoy](https://vercel.com/takatakcas-projects/festiiceca/ERje4FYeF7unkipo28QFENojtZoy). It remains integration status only, not an independent deployment-record, HTTP-health or served-SHA proof.
- **PR inventory:** PR [#5](https://github.com/takatakca/festiiceca/pull/5) is the sole open PR; state `open`, `draft=true`, `merged=false`, current metadata `mergeable=true`; head `272f2bd41c3e8d99eede66bdb0c958da7f3484d5`, base `f094c57c1b6725db3f161480c49ea0b507a4f6ad`, 3 commits / 10 files. PR app CI [48815085215](https://github.com/takatakca/festiiceca/actions/runs/48815085215), DB guard [48815085241](https://github.com/takatakca/festiiceca/actions/runs/48815085241), and Vercel preview context [7GFN99kp6D6wSX9rgSN7pdAHRY42](https://vercel.com/takatakcas-projects/festiiceca/7GFN99kp6D6wSX9rgSN7pdAHRY42) are **SUCCESS**. Leave the active draft, its branch and `WORKLOG.md` untouched; do not review, approve, merge, rebase or cherry-pick.
- **Main versus PR base:** compare from `f094c57c1b6725db3f161480c49ea0b507a4f6ad` to this HEAD is `ahead_by=27`, `behind_by=0`. The only changed paths in main's divergence are `docs/AGENT_HANDOFF.md`, `docs/FI_FINALIZATION_AUDIT_2026-12-10.md`, `docs/PROJECT_STATUS.md`, and `docs/TASK_QUEUE.md`; no application source file is changed in that main-only divergence.
- **Public LIVE read-only retest:** direct curl HEAD checks to Vercel `/`, `/api/health`, `/billets`; `festiice.ca/api/health`, `www.festiice.ca/api/health`, `festi-ice.ca/api/health`; and the PR preview `/api/health` all failed DNS resolution with curl exit `6` (`Could not resolve host`). HTTP result is `000`; no response headers/body, health JSON, DNS answer or served `deploymentSha` obtained. Web open attempts for these seven routes returned inaccessible/internal-error responses. This is a limitation of the available resolution/verification path, **not evidence that the site is down**.
- **Provider connection:** no Vercel, Coolify, Supabase or PostgreSQL project-native tools are connected in this session, so production deployment/domain/runtime logs and DB state cannot be read from those providers.
- **Google Drive:** fresh plugin-directory lookup still reports `DISABLED_BY_ADMIN`, `NOT_AVAILABLE`, `installed=false`; no Drive actions are exposed. No Drive file was read, written or synced. This checkpoint is GitHub-only and **not synced to Drive**.
- **Exact owner/operator blocker and next action:** (1) grant this connected account **Viewer/read-only** access to authoritative Vercel team/project `takatakcas-projects / festiiceca` (recorded project ID `prj_qGUb3ABR8oP4OwPGUce9LF9soMAp`) including deployment records, configured domains, runtime logs and non-secret metadata; **or** provide the authoritative Coolify FestiIce app/service UUID and PostgreSQL resource ID with read-only migration ledger, schema, RLS/policies/grants and backup/restore metadata. (2) Explicitly confirm the canonical public domain (`festiice.ca` vs `festi-ice.ca`, including `www`) and the authoritative production DB reference/tenant. (3) Provide an owner-observed/independently reachable GET for canonical root, `/api/health`, `/billets` and the actual served SHA. After that, reconcile production migrations/RLS/grants/backups and TAKATAK master identity / `festiice` tenant isolation; only then complete individually authorized Stripe LIVE, SMTP, QR issuance/scan, refund/revocation and rollback acceptance.
- **Safety:** no email (including completion email), purchase, payment/refund, DNS or secret change, production migration/restore, manual deployment/promotion, PR action, commercial-flag activation, or personal-data approval/sharing. Keep checkout, sales, staff, operations, finance, gate scanning and recovery disabled until the owner-only production gates are evidenced.

**Disposition:** CI and GitHub Vercel status pass; public production and backend/provider certification remain blocked. Do not label FestiIce 100% LIVE or commercially finalized.

---

## Settled continuation — 2026-12-11 12:30 EST

**Exact `main` snapshot before this documentation-only checkpoint:** `44b96f732bc6755066748e571c53ddd84f2c9936`. Branch endpoint: `protected=false`.

- **Application CI PASS:** [FESTI-ICE CI #48837743906](https://github.com/takatakca/festiiceca/actions/runs/48837743906), completed SUCCESS on exact SHA `44b96f732bc6755066748e571c53ddd84f2c9936`; build check SUCCESS.
- **PostgreSQL guard PASS (fixture scope):** [DB guard #48837743919](https://github.com/takatakca/festiiceca/actions/runs/48837743919), completed SUCCESS on exact SHA `44b96f732bc6755066748e571c53ddd84f2c9936`; checkout-guards SUCCESS. This is not proof of production migrations/RLS/grants/backups.
- **Vercel GitHub context PASS (integration only):** `Vercel: success`, target [EpkS7q4Tv4t4fGB2tAUHqqoWkpB1](https://vercel.com/takatakcas-projects/festiiceca/EpkS7q4Tv4t4fGB2tAUHqqoWkpB1). Deployment details, independent public HTTP health and served production SHA are still not verified.
- **PR #5 remains the sole open PR:** open/draft/unmerged, head `272f2bd41c3e8d99eede66bdb0c958da7f3484d5`, base `f094c57c1b6725db3f161480c49ea0b507a4f6ad`, 3 commits / 10 files; latest metadata `mergeable=true / clean`, no submitted reviews. PR application CI [48815085215](https://github.com/takatakca/festiiceca/actions/runs/48815085215), DB guard [48815085241](https://github.com/takatakca/festiiceca/actions/runs/48815085241) and preview Vercel context [7GFN99kp6D6wSX9rgSN7pdAHRY42](https://vercel.com/takatakcas-projects/festiiceca/7GFN99kp6D6wSX9rgSN7pdAHRY42) are SUCCESS. Leave the active author's PR and `WORKLOG.md` untouched; no review, approval, merge, rebase or cherry-pick.
- Compare PR base to this main snapshot: main is 26 commits ahead, 0 behind; the main-only changes remain exactly four tracking documents (`AGENT_HANDOFF.md`, `FI_FINALIZATION_AUDIT_2026-12-10.md`, `PROJECT_STATUS.md`, `TASK_QUEUE.md`), not application source.
- **Public production proof remains blocked / inconclusive:** fresh public GET attempts for Vercel root, `/api/health`, `/billets`, `festiice.ca`, `www.festiice.ca` and `festi-ice.ca` health routes returned HTTP 000 / curl exit 6 (`Could not resolve host`). Web verification also cannot open the URLs or this Vercel deployment target. No DNS answer, HTTP response/body, health JSON or served `deploymentSha`. This is a verification-path/DNS limitation, not proof of an outage.
- **Google Drive:** directory still reports `DISABLED_BY_ADMIN`, `NOT_AVAILABLE`, `installed=false`; no Drive tools or actions; no files read, written or synced. This is a GitHub-only update, **not synced to Drive**. No provider-native Vercel/Coolify/Supabase/PostgreSQL read connection is available in this session.

**Exact owner/operator next action:** grant the connected account Viewer/read-only on authoritative Vercel team/project `takatakcas-projects / festiiceca` (project ID `prj_qGUb3ABR8oP4OwPGUce9LF9soMAp`) for production deployments/domains/runtime logs/non-secret metadata; **or** provide the authoritative Coolify FestiICE app/service UUID and PostgreSQL resource ID plus read-only migrations, schema, RLS/policies/grants and backup/restore metadata. Owner must confirm canonical domain (`festiice.ca` vs `festi-ice.ca`, and `www`) and production DB reference/tenant, then supply an independent/owner-observed GET of root, `/api/health`, `/billets` and deployed SHA. After evidence, reconcile production DB/backup/TAKATAK identity and complete separately authorized Stripe LIVE, SMTP, QR issuance/scan, refund/revocation and rollback checks.

No email, purchase, payment/refund, personal-data approval/sharing, DNS/secret change, production migration/restore, manual deployment, PR action or commercial flag activation. Keep checkout, sales, staff, operations, finance, gate and recovery OFF. **Not 100% LIVE-certified or commercially finalized.**

---

## Read-only continuation — 2026-12-11 (latest verified snapshot)

**Snapshot SHA (parent of this documentation-only checkpoint):** `f8d4dabf8f3e86ddf9e9dcd00e97c08a9906ec05`. GitHub reports `main` branch protection disabled (`protected=false`).

- **Main application CI:** [FESTI-ICE CI #48834894006](https://github.com/takatakca/festiiceca/actions/runs/48834894006) completed **SUCCESS** on exact parent SHA `f8d4dabf8f3e86ddf9e9dcd00e97c08a9906ec05`. All build job steps passed, including dependency/lockfile checks, SMTP-only transport enforcement, lint, payment-readiness regressions, server build, SSR/closed-checkout smoke and Vercel output verification.
- **Main PostgreSQL guard:** [Database guard #48834894240](https://github.com/takatakca/festiiceca/actions/runs/48834894240) completed **SUCCESS** on the same SHA. Isolated fixtures covered checkout, refund idempotency/QR revocation, operations, scanner/time-of-entry, finance ledger and SMTP approval-ledger rules; no messages were sent. This is test-fixture evidence, **not** proof of production DB migrations, RLS, grants, data, backups or restore readiness.
- **GitHub Vercel context:** `Vercel: success`, target [8qn1YFYAjqGFQadEKSDAB9JHnq6b](https://vercel.com/takatakcas-projects/festiiceca/8qn1YFYAjqGFQadEKSDAB9JHnq6b). Treat this only as the integration check; no Vercel deployment record, domain mapping, runtime log or served production SHA was independently read.
- **PR #5:** [`[en cours] Vérification LIVE 2026-12-11 (Claude Code)`](https://github.com/takatakca/festiiceca/pull/5) remains **OPEN / DRAFT / UNMERGED**, head `272f2bd41c3e8d99eede66bdb0c958da7f3484d5`, base `f094c57c1b6725db3f161480c49ea0b507a4f6ad`; latest GitHub metadata says `mergeable=true`. Its application CI [#48815085215](https://github.com/takatakca/festiiceca/actions/runs/48815085215), database guard [#48815085241](https://github.com/takatakca/festiiceca/actions/runs/48815085241), and PR Vercel context [7GFN99kp6D6wSX9rgSN7pdAHRY42](https://vercel.com/takatakcas-projects/festiiceca/7GFN99kp6D6wSX9rgSN7pdAHRY42) are **SUCCESS**. The PR is still an active draft authored by the owner and edits `WORKLOG.md`; leave its branch and work log untouched (no review, approval, merge, rebase or cherry-pick).
- **Main/PR divergence:** GitHub compare from PR base to this parent SHA is `ahead_by=24`, `behind_by=0`; the only changed paths in that divergence are the four tracking documents: `docs/AGENT_HANDOFF.md`, `docs/FI_FINALIZATION_AUDIT_2026-12-10.md`, `docs/PROJECT_STATUS.md`, and `docs/TASK_QUEUE.md`. No app source files differ in this main-only documentation history.
- **Public LIVE proof (read-only):** fresh `curl -I` attempts for `https://festiiceca.vercel.app/`, `/api/health`, `/billets`, `https://festiice.ca/api/health`, `https://www.festiice.ca/api/health`, and the PR preview health endpoint all returned HTTP `000`, curl exit `6`, `Could not resolve host`. The web verifier also cannot open the Vercel root, health, billets, .ca health endpoints or integration target. No DNS answer, HTTP response/body, health JSON or served `deploymentSha` was obtained. This is a verifier/runtime DNS limitation, **not proof that the public app is down**.
- **Provider connectivity:** no connected Vercel, Coolify, Supabase or PostgreSQL project connection is available to this session. Plugin discovery shows Vercel and Supabase integrations are available but `installed=false`; none was installed or authorized in this pass. No provider secrets or personal data were accessed.
- **Google Drive:** freshly rechecked plugin directory reports `DISABLED_BY_ADMIN`, `NOT_AVAILABLE`, `installed=false`; no Drive actions are exposed. No Drive file was read, written or synced. **This update is GitHub-only and is not synced to Drive.**
- **Exact owner/operator blocker and next action:** (1) grant the connected account Viewer/read-only access to the authoritative Vercel team/project `takatakcas-projects / festiiceca` (project ID previously recorded as `prj_qGUb3ABR8oP4OwPGUce9LF9soMAp`) for production deployment records, configured domains, runtime logs and non-secret project metadata, **or** provide the authoritative Coolify FestiIce application/service UUID and PostgreSQL resource ID with read-only migration ledger, schema, RLS/policies/grants and backup/restore metadata; (2) explicitly confirm the canonical public domain (`festiice.ca` vs `festi-ice.ca`, and whether `www` is canonical) and authoritative production DB reference/tenant; (3) supply an owner-observed/independently reachable GET result for canonical root, `/api/health`, `/billets` and the deployed SHA. Once that access/evidence exists, reconcile live migrations/RLS/grants/backups, verify TAKATAK master identity and `festiice` tenant isolation, then perform only individually authorized Stripe LIVE → SMTP → ticket/QR issuance/scan → refund/revocation → rollback acceptance. Keep credentials in protected provider interfaces, never chat.
- **Safety state:** no email (including completion email), purchase, payment/refund, DNS or secret change, database migration/restore, manual deployment/promotion, PR review/approval/merge, commercial flag activation, or approval/sharing of personal data. Keep checkout, sales, staff, operations, finance, gate scanning and recovery OFF. **FestiIce is not yet certifiable as 100% LIVE or commercially finalized.**

---

## Final metadata correction — 2026-12-11 12:17 EST

This correction supersedes the immediately preceding checkpoint only where metadata has since changed.

- Snapshot `main` before this docs-only note: `c4d8e72a46c8d8dcf6591d0081280b0053c5de60`; branch endpoint still reports `protected=false`.
- This exact SHA's app CI [48834595192](https://github.com/takatakca/festiiceca/actions/runs/48834595192) and database guards [48834595041](https://github.com/takatakca/festiiceca/actions/runs/48834595041) both completed **SUCCESS**; GitHub Vercel context also completed **SUCCESS** at [CBAsZUMiaBfEUPGLKE9WKu94spAz](https://vercel.com/takatakcas-projects/festiiceca/CBAsZUMiaBfEUPGLKE9WKu94spAz).
- **Latest PR #5 metadata poll:** still `open` / `draft`, head `272f2bd41c3e8d99eede66bdb0c958da7f3484d5`, base `f094c57c1b6725db3f161480c49ea0b507a4f6ad`; `mergeable=null`, `mergeable_state=unknown`. A previous poll had returned `true/clean`, but the later API result is indeterminate; do not claim mergeability and do not merge or modify this active PR. PR app CI [48815085215](https://github.com/takatakca/festiiceca/actions/runs/48815085215) and DB guard [48815085241](https://github.com/takatakca/festiiceca/actions/runs/48815085241) remain SUCCESS; PR preview Vercel context remains SUCCESS. No submitted review found.
- GitHub compare from PR base `f094c57c1b6725db3f161480c49ea0b507a4f6ad` to this main SHA: `ahead_by=23`, `behind_by=0`; changed paths are still only `docs/AGENT_HANDOFF.md`, `docs/FI_FINALIZATION_AUDIT_2026-12-10.md`, `docs/PROJECT_STATUS.md`, `docs/TASK_QUEUE.md`.
- Public GET attempts immediately before this correction still returned curl HTTP 000 / exit 6 `Could not resolve host` for Vercel root, `/api/health`, `/billets`, and both .ca health hosts. Web verifier also could not open those URLs or the deployment target. No HTTP health body or served SHA; this is not proof of outage.
- Google Drive remains `DISABLED_BY_ADMIN` / `NOT_AVAILABLE` / `installed=false`; no Drive actions and no read/write/sync. No Vercel/Coolify/Supabase/PostgreSQL provider-native project tool is connected in this session.
- Exact owner next action remains: grant Viewer/read-only on the authoritative FestiIce Vercel project/team (deployment/domain/runtime-log metadata) **or** provide the authoritative Coolify app/service UUID and PostgreSQL resource ID with migration/RLS/grants/backup metadata; confirm canonical public domain and production DB ref/tenant; provide a working independent public GET path (root, `/api/health`, `/billets`) and deployed SHA. Then reconcile production DB/backup/identity and perform only separately authorized provider/ticket/QR/scan/refund/rollback acceptance.
- No email, purchase, payment/refund, personal-data approval/sharing, DNS/secret, restore/migration, manual deployment, PR review/approval/merge or feature flag change. Keep all commercial flags OFF. **Still not 100% LIVE-certified.** This checkpoint is GitHub-only and not synced to Drive.

---

## Read-only continuation — 2026-12-11 12:16 EST (current HEAD rechecked)

**Exact main HEAD:** `28783e550131fb795ff28c0dc4b2470384df0bc6` (parent `9974d566c75a18e31c409b0a762301b84c46d9a8`). GitHub branch endpoint reports `protected=false` / protection disabled.

| Gate | Result | Current evidence / limitation |
|---|---|---|
| Main application CI | PASS | [FESTI-ICE CI #48834308415](https://github.com/takatakca/festiiceca/actions/runs/48834308415) completed SUCCESS on exact SHA `28783e550131fb795ff28c0dc4b2470384df0bc6`; `build` check SUCCESS. |
| Main DB guard | PASS (fixtures only) | [Database guard #48834308503](https://github.com/takatakca/festiiceca/actions/runs/48834308503) completed SUCCESS on exact SHA `28783e550131fb795ff28c0dc4b2470384df0bc6`; `checkout-guards` check SUCCESS. This is not production DB/schema/RLS evidence. |
| Main Vercel context | PASS (integration only) | GitHub combined status `Vercel: success`, target [ETenLXvWLdCAwGhXtCav586crq9e](https://vercel.com/takatakcas-projects/festiiceca/ETenLXvWLdCAwGhXtCav586crq9e). Target details remain inaccessible to Web verifier; this does not independently prove production HTTP health or served SHA. |
| PR #5 | OPEN / DRAFT / clean | [PR #5](https://github.com/takatakca/festiiceca/pull/5) remains open/draft/unmerged, head `272f2bd41c3e8d99eede66bdb0c958da7f3484d5`, base `f094c57c1b6725db3f161480c49ea0b507a4f6ad`; `mergeable=true`, `mergeable_state=clean`, no submitted reviews. PR application CI [48815085215](https://github.com/takatakca/festiiceca/actions/runs/48815085215), DB guard [48815085241](https://github.com/takatakca/festiiceca/actions/runs/48815085241) and preview Vercel status [7GFN99kp6D6wSX9rgSN7pdAHRY42](https://vercel.com/takatakcas-projects/festiiceca/7GFN99kp6D6wSX9rgSN7pdAHRY42) are SUCCESS. Leave the active draft and author untouched; no review, approval or merge. |
| Main vs PR base | DOCS ONLY | Compare `f094c57c1b6725db3f161480c49ea0b507a4f6ad...${parent}`: main is 22 commits ahead, 0 behind; changed paths are exactly the four project notes (`AGENT_HANDOFF`, `FI_FINALIZATION_AUDIT`, `PROJECT_STATUS`, `TASK_QUEUE`). The divergence does not contain application source changes. |
| Public LIVE | BLOCKED / inconclusive | After the current Vercel status, Web verifier again could not open Vercel root, `/api/health`, `/billets`, `festiice.ca/api/health`, `www.festiice.ca/api/health` or this deployment target. Fresh curl GETs to root/health/billets and both .ca health paths returned HTTP 000 / exit 6, `Could not resolve host`. No DNS answer, HTTP response/body, health JSON or served `deploymentSha`. This is a verifier/resolver access failure, **not proof that the service is down**. |
| Deployment/provider access | NOT INDEPENDENTLY VERIFIED | The current session has no connected Vercel, Coolify, Supabase or PostgreSQL provider tool. GitHub Vercel status alone is insufficient to certify the deployed instance or production backend. |
| Google Drive | BLOCKED: `DISABLED_BY_ADMIN` | Plugin directory recheck: Google Drive `DISABLED_BY_ADMIN`, `NOT_AVAILABLE`, `installed=false`; no Drive tools/actions. No Drive file read/write/sync occurred. **Not synced to Drive.** |
| Work log | Not edited | PR #5 actively modifies `WORKLOG.md`; avoid conflicting with its active author. |

**Exact owner/operator blocker and next action:** (1) grant the connected account Viewer/read-only access to the authoritative FESTI-ICE Vercel team/project `takatakcas-projects / festiiceca`, including production deployment metadata, configured domains, runtime logs and non-secret project metadata; **or** provide the authoritative Coolify FESTI-ICE application/service UUID and PostgreSQL resource ID, plus read-only migration ledger, schema, RLS/policies/grants and backup/restore metadata. (2) Explicitly confirm the canonical public domain (`festiice.ca` vs `festi-ice.ca`, and whether `www` is canonical) and the authoritative production DB/project/tenant. (3) Provide a working independent public GET path or owner-observed GET for canonical root, `/api/health` and `/billets`, with the served deployment SHA. Then reconcile production migrations/RLS/grants/backup and TAKATAK master identity/tenant entitlement; only afterward complete separately authorized Stripe LIVE, SMTP, ticket/QR issue and scan, refund/revocation and rollback acceptance.

No PR approval/merge/rebase, purchase, payment/refund, email, personal-data approval/sharing, DNS or secret change, production migration/restore, manual deployment/promotion, or commercial-flag activation. Keep checkout, sales, staff, operations, finance, gate scanning and recovery OFF. **CI and GitHub Vercel context are green; Festi-Ice is not yet certifiable as 100% LIVE or commercially finalized.**

---

## Read-only continuation — 2026-12-11 12:04 EST

**Snapshot commit (before this documentation-only checkpoint):** `27dcf31dc64e001bf1d40030b1b3dc54058c8df9`. GitHub reports `main.protected=false`.

| Gate | Verified state | Evidence / limit |
|---|---|---|
| Main application CI | PASS | [FESTI-ICE CI #48828973218](https://github.com/takatakca/festiiceca/actions/runs/48828973218) completed SUCCESS on exact SHA `27dcf31dc64e001bf1d40030b1b3dc54058c8df9`. Build check completed successfully. |
| Main PostgreSQL guards | PASS (fixture scope) | [DB guard #48828973296](https://github.com/takatakca/festiiceca/actions/runs/48828973296) completed SUCCESS on exact SHA `27dcf31dc64e001bf1d40030b1b3dc54058c8df9`; does not prove production DB migration/RLS state. |
| Main Vercel status | PASS (integration only) | GitHub commit status context `Vercel: success`, target [FZzLW834rGEAhsprfRb4S4LxUh89](https://vercel.com/takatakcas-projects/festiiceca/FZzLW834rGEAhsprfRb4S4LxUh89). Not an independently fetched deployment record, HTTP health check, or served-SHA proof. |
| PR #5 | OPEN / DRAFT / active | [PR #5](https://github.com/takatakca/festiiceca/pull/5), head `272f2bd41c3e8d99eede66bdb0c958da7f3484d5`, base `f094c57c1b6725db3f161480c49ea0b507a4f6ad`, 3 commits / 10 files. API currently returns `mergeable=null` and `mergeable_state=unknown`; do not infer mergeability. PR app CI [48815085215](https://github.com/takatakca/festiiceca/actions/runs/48815085215) and DB guard [48815085241](https://github.com/takatakca/festiiceca/actions/runs/48815085241) SUCCESS; PR Vercel context SUCCESS at [preview integration](https://vercel.com/takatakcas-projects/festiiceca/7GFN99kp6D6wSX9rgSN7pdAHRY42). Leave draft/branch and its active author untouched. |
| Main vs PR base | DOCS ONLY divergence | Compare `f094c57c...` to `27dcf31dc64e001bf1d40030b1b3dc54058c8df9`: main is 15 commits ahead, 0 behind; changed paths are only `docs/AGENT_HANDOFF.md`, `docs/FI_FINALIZATION_AUDIT_2026-12-10.md`, `docs/PROJECT_STATUS.md`, `docs/TASK_QUEUE.md`. No source-code change in those 15 main commits. |
| Public LIVE proof | BLOCKED / inconclusive | Web verifier cannot open `https://festiiceca.vercel.app/`, `/api/health`, `/billets`, or the Vercel target. Fresh curl GET attempts to the Vercel root, health, billets and `https://festiice.ca/api/health` all returned HTTP 000 / exit 6, `Could not resolve host`; no response body, DNS answer, HTTP status or `deploymentSha`. This is a resolver/verifier limitation, **not proof of app outage**. |
| Google Drive | BLOCKED: unavailable by admin | Rechecked plugin directory: `DISABLED_BY_ADMIN`, `NOT_AVAILABLE`, `installed=false`; no Drive tools/actions. No Drive file read, write or sync occurred. **Not synced to Drive.** |
| Work log | Intentionally not edited | PR #5 is actively authored and includes `WORKLOG.md`; this pass avoids conflicting with the active author. Current evidence is captured in these four project notes. |

**Exact owner/operator blocker and next action:** grant Viewer/read-only access to the actual FestiIce Vercel team/project so deployment details, domain mapping, runtime logs and non-secret environment metadata can be independently read; **or** provide the authoritative Coolify FestiIce application/service UUID and PostgreSQL resource ID with read-only migration inventory, RLS/policies/grants and backup/restore metadata. Explicitly confirm the canonical public domain and authoritative production DB reference/tenant. After that access is available, verify the production served SHA and HTTP `/api/health`, reconcile the live DB schema/migrations/RLS/grants and backup/restore, validate TAKATAK master identity and tenant membership, then run only separately authorized Stripe LIVE, SMTP, ticket/QR issue and scan, refund/revocation, and rollback acceptance checks.

No PR merge/rebase/review, purchase, payment/refund, email, personal-data approval/sharing, DNS or secret change, production restore/migration, manual deploy, or commercial-flag activation was performed. Keep checkout, staff, operations, finance, gate and recovery flags OFF. **FestiIce is not certifiable as 100% LIVE on current evidence.**

---

## Latest read-only continuation — 2026-12-11 11:48 EST

| Gate | Result | Exact next action |
|---|---|---|
| Main HEAD before documentation repair | PASS | `7eccbb2fb4b0bb2dc0b43b769473b3e2967e6a27`. |
| Main app CI | PASS | [48828726530](https://github.com/takatakca/festiiceca/actions/runs/48828726530) **SUCCESS**. |
| PostgreSQL guards | PASS (fixtures only) | [48828726442](https://github.com/takatakca/festiiceca/actions/runs/48828726442) **SUCCESS**; not production DB proof. |
| Vercel integration | PASS (limited) | **SUCCESS** at [HcsPcceWXnr2f4hhhLQqGpQKD8QJ](https://vercel.com/takatakcas-projects/festiiceca/HcsPcceWXnr2f4hhhLQqGpQKD8QJ); not proof of HTTP health or served SHA. |
| PR #5 | ACTIVE DRAFT | Open/unmerged/actively authored; CI and preview green. Leave its branch and `WORKLOG.md` to the author. |
| Public LIVE proof | BLOCKED | Root, `/billets`, `/api/health`, .ca domains and PR preview: curl exit 6 / HTTP 000, DNS host unresolved; web verifier inaccessible. No body/status/DNS/`deploymentSha`. |
| Vercel provider status | PASS (provider only) | Official page: All Systems Operational, no Dec 11 incident. Not project-specific proof. |
| Google Drive | BLOCKED | `DISABLED_BY_ADMIN` / `NOT_AVAILABLE` / not installed; no actions; not read/written/synced. |

**Owner/operator next action:** grant Viewer/read-only to the actual Vercel team/project for deployments, domains, runtime logs and non-secret environment metadata, **or** supply the authoritative Coolify FestiIce app/service UUID and PostgreSQL resource ID with read-only migration ledger, RLS/policies/grants and backup/restore metadata. Explicitly confirm canonical public domain and production DB reference/tenant. After access, verify exact served SHA and HTTP health, reconcile production DB/RLS/backup/identity, then complete approved Stripe/SMTP/ticket/QR/scan/refund/rollback acceptance.

No purchase, payment, refund, email, DNS edit, secret, LIVE migration/restore, manual deploy, PR merge, personal-data sharing or commercial flag activation. Keep all commercial flags OFF. This section is prepended; the historical queue below is preserved.

---

## Latest settled checkpoint — 2026-12-11 (read-only)

- `main` HEAD immediately before this note: `a644071ae8368644e54ec90223a8595f46844ae8`; GitHub reports branch protection `protected=false`.
- App CI [48824625726](https://github.com/takatakca/festiiceca/actions/runs/48824625726) **SUCCESS** and PostgreSQL guards [48824625829](https://github.com/takatakca/festiiceca/actions/runs/48824625829) **SUCCESS** on that exact SHA.
- GitHub Vercel context on that SHA: **SUCCESS**, target [integration deployment](https://vercel.com/takatakcas-projects/festiiceca/CXzDhVrM8ASCsQPJGoZkidbSKNss). This is still only a GitHub integration status; the target page and public app could not be fetched independently.
- Repeated GETs after that status: `festiiceca.vercel.app` root, `/billets`, `/api/health`; `festiice.ca`, `www.festiice.ca` and `festi-ice.ca` health paths. All returned curl `HTTP 000`, exit 6, host unresolved. Web verifier also reports URLs inaccessible. No response body, HTTP status or served `deploymentSha`. Resolver/runtime failure does not prove outage.
- PR #5 remains the sole open PR, draft and unmerged; head `272f2bd41c3e8d99eede66bdb0c958da7f3484d5`, base `f094c57c1b6725db3f161480c49ea0b507a4f6ad`, mergeable clean; its app/DB CI and PR Vercel status are green. Leave active branch to its author.
- Google Drive is `DISABLED_BY_ADMIN` / `NOT_AVAILABLE` / `installed=false`. No Drive action is available; explicitly **not read, not written, not synced**.
- `WORKLOG.md` remains untouched during this pass because active PR #5 edits that same path. The current notes are in Project Status, Task Queue, Agent Handoff and FI audit.

**Exact owner action still required:** grant Viewer/read-only access to the actual FestiIce Vercel project/team OR give the authoritative Coolify FestiIce app/service UUID with read-only PostgreSQL resource, migration ledger and backup/restore metadata. Explicitly confirm the canonical public domain and production DB ref/tenant. After access: independently verify deployed SHA and `/api/health`; compare DB migration/RLS/grants/policies and backup; validate TAKATAK master identity/tenant; then complete the approved Stripe LIVE → SMTP → ticket QR/scan → refund/revocation plus rollback acceptance.

No purchase, payment, refund, email, DNS edit, secret access/change, restore, LIVE migration, manual deploy or feature flag change. Checkout, staff, operations, finance, gate and recovery remain OFF.

---

## Final CI poll — 2026-12-11 (latest recorded main head before this note)

- Main HEAD before this note: `a6473f6bf741e4303e9c5c37cc6bf7002784d375`.
- App CI [48824391317](https://github.com/takatakca/festiiceca/actions/runs/48824391317): **SUCCESS**; build, lint, readiness tests, SSR smoke and Vercel output checks all passed.
- PostgreSQL guard CI [48824391242](https://github.com/takatakca/festiiceca/actions/runs/48824391242): **SUCCESS**; isolated checkout/refund/QR/operations/finance/SMTP-ledger assertions passed.
- GitHub Vercel commit context on `a6473f6b`: **PENDING — Vercel is deploying** at [integration target](https://vercel.com/takatakcas-projects/festiiceca/FvGrqXpV1imNtMnjJZFip1jfbMX9). Not independent public HTTP/SHA proof.
- Remaining open PR: [#5](https://github.com/takatakca/festiiceca/pull/5), active draft; its CI is green, but it is not merged or approved. Keep it with its author. Main branch remains unprotected.
- Public app requests still unresolved from this runtime: DNS resolution failures; no HTTP health response/served SHA. Drive remains disabled by admin and not synced.
- All owner-only prerequisites and restrictions from the prior checkpoint remain unchanged. Next owner action is unchanged: grant Vercel Viewer/read-only or provide Coolify app/service UUID with read-only PostgreSQL + backup/restore metadata; confirm canonical domain and production DB ref/tenant.

---
## Continuation checkpoint — 2026-12-11 (after 10:56 EST)

| Gate | Result | Evidence / exact next step |
|---|---|---|
| Main + branch protection | PASS / warning | Before this documentation update, main HEAD was `d8adffedee9c79219776c299ff2ef8a647d57656`; GitHub says `protected=false`. Protect only with owner approval; no rules changed. |
| Main application CI | PASS | [48819827788](https://github.com/takatakca/festiiceca/actions/runs/48819827788) SUCCESS on `d8adffed`. |
| Main PostgreSQL guard CI | PASS | [48819828027](https://github.com/takatakca/festiiceca/actions/runs/48819828027) SUCCESS on `d8adffed`; fixtures only, no LIVE DB proof. |
| Main Vercel integration | PASS (limited) | GitHub commit status SUCCESS: [integration](https://vercel.com/takatakcas-projects/festiiceca/CvaF8cweGwta75PAsGWR7Rh7Hwvo). The target cannot be opened independently; no production SHA/health evidence. |
| PR #5 | ACTIVE DRAFT | [PR #5](https://github.com/takatakca/festiiceca/pull/5) remains open/draft, head `272f2bd41c3e8d99eede66bdb0c958da7f3484d5`, base `f094c57c1b6725db3f161480c49ea0b507a4f6ad`, mergeable/clean, no review/comment. App `48815085215` and DB `48815085241` SUCCESS; Vercel preview status SUCCESS. Keep with its active author. Main is three docs-only commits ahead of its base; no merge/rebase performed. |
| Public production | BLOCKED | Rechecked root, `/billets`, `/api/health` for the Vercel alias and .ca hostname variants. curl exit 6 DNS unresolved; web verifier can't open app, preview or deployment URL; DoH route cannot connect (exit 7). No status/body/DNS answer/`deploymentSha`; no proof of outage either. Retry after an owner-authorized public path or verified DNS is available. |
| Google Drive | BLOCKED: `DISABLED_BY_ADMIN` | Current plugin directory says `NOT_AVAILABLE`, `installed=false`; no Drive action exists. Not read or synced. |
| Backend / DB / providers | BLOCKED: owner access required | Need Coolify application/service UUID, PostgreSQL target and backup/restore metadata; canonical domain + authoritative DB ref; TAKATAK tenant contract; provider setup and E2E approvals. |

**Precise next owner action:** grant Viewer/read-only to the actual FestiIce Vercel project/team OR provide the Coolify FestiIce app/service UUID with read-only PostgreSQL, migration ledger, and backup/restore metadata. Confirm canonical public domain and production DB reference/tenant. Then perform exact served-SHA/health, schema/RLS/grants/backup, identity, Stripe→SMTP→QR/scan→refund and rollback verification.

Keep commercial flags OFF. No PR merge, payment, purchase, email, DNS, secret, DB restore/migration, manual deployment or provider/feature-flag mutation. `WORKLOG.md` is not rewritten while active PR #5 edits it; this current state is captured in project status, handoff, queue and audit notes instead.

---

## Live checkpoint — 2026-12-11 10:56 EST (independent read-only recheck)

| Gate | Current result | Evidence / next step |
|---|---|---|
| Main | PASS at check time | Current `main` HEAD `b9ed179974880f9e853fbd1016888f89bbeddba6`; branch protection API reports `protected=false`. Latest two main commits are documentation-only rechecks. |
| Main application CI | PASS | [Run 48819404238](https://github.com/takatakca/festiiceca/actions/runs/48819404238) SUCCESS on HEAD `b9ed1799`. |
| Main PostgreSQL guards | PASS | [Run 48819404290](https://github.com/takatakca/festiiceca/actions/runs/48819404290) SUCCESS on HEAD `b9ed1799`; isolated fixtures, not proof of a LIVE DB. |
| Main Vercel integration | SUCCESS (limited) | GitHub commit status target [Vercel integration](https://vercel.com/takatakcas-projects/festiiceca/HtRsEkvLWRxPwKgN3b8aGoWw92kM). Deployment page inaccessible to independent verifier; no served SHA/public HTTP proved. |
| PR state | BLOCKED / active work | Draft [PR #5](https://github.com/takatakca/festiiceca/pull/5), head `272f2bd41c3e8d99eede66bdb0c958da7f3484d5`, base `f094c57c1b6725db3f161480c49ea0b507a4f6ad`, remains open and unmerged. App CI [48815085215](https://github.com/takatakca/festiiceca/actions/runs/48815085215) SUCCESS; DB CI [48815085241](https://github.com/takatakca/festiiceca/actions/runs/48815085241) SUCCESS; its Vercel check also SUCCESS. It contains dependency/security-header/accessibility changes. Leave it with its active author; do not merge, rewrite, or duplicate it here. |
| Public LIVE proof | BLOCKED | Web GET/open attempts for `https://festiiceca.vercel.app/api/health`, root, `/billets`, `https://festiice.ca/api/health`, `https://www.festiice.ca/api/health`, `https://festi-ice.ca/api/health` all report inaccessible/internal error. Vercel target pages are also inaccessible; DNS-over-HTTPS resolver pages unavailable to this verifier. No HTTP status/body/`deploymentSha` was returned. These verifier failures do not establish an outage. |
| Google Drive | BLOCKED: `DISABLED_BY_ADMIN` | Plugin directory confirms `NOT_AVAILABLE`, `installed=false`; no Drive actions exposed. No Drive document was read, modified or synchronized. |
| LIVE infrastructure and vendors | BLOCKED / owner-only | No authorized Coolify or Vercel inspection tools in this session; PostgreSQL service/backup, production DB ref, central TAKATAK tenant, SMTP, Stripe LIVE and actual ticket E2E still unverified. |

**Exact owner/operator action:** provide Viewer/read-only access to the actual FestiIce Vercel project/team **or** provide the authoritative Coolify FestiIce application/service UUID plus read-only PostgreSQL resource and backup/restore metadata access. Also confirm the canonical public domain and authoritative production DB reference. Do not send credentials in chat.

**Next action after access is granted:** independently read the actual production deployment and served SHA; obtain public `/api/health` JSON and root/`/billets` HTTP responses; inspect the production DB migration ledger, exposed tables, RLS/grants/policies and backup/restore evidence; verify the TAKATAK product/tenant authorization; then run provider and rollback acceptance only with the required item-specific owner approvals.

**Safety state:** keep checkout, staff, operations, finance, gate scan and recovery flags OFF. No purchase, payment, refund, DNS change, secret change, migration, restore, manual deploy, or external email was made. This checkpoint deliberately does not modify `WORKLOG.md` while active PR #5 also edits that file; reconcile the log after PR #5 is closed/merged.

---



## Live verification recheck — 2026-12-11 09:37 EST

| Gate | Result | Evidence / next action |
|---|---|---|
| Main / PRs | PASS at check time | Starting `main` SHA `ec51690b8c711553b20b602a102f525e24dc7030`; no open PRs. This note adds documentation only. |
| App CI | PASS | Run `48727597987` SUCCESS on the starting HEAD. |
| PostgreSQL CI | PASS | Run `48727597899` SUCCESS on the starting HEAD. Tests are isolated CI fixtures, not proof of a production DB. |
| Vercel integration | PASS (limited) | GitHub status SUCCESS: [integration deployment](https://vercel.com/takatakcas-projects/festiiceca/9Cy7E3Jtf4TwJQYWF31njyymAP4X). Not public HTTP proof and not proof of the SHA actually served. |
| Public app proof | BLOCKED | `/api/health`, `/`, `/billets` at `festiiceca.vercel.app`: curl exit 6 DNS resolution failure; verifier inaccessible. `.ca` health URLs inaccessible. Retry once an authorized public network path / correct DNS is available; obtain HTTP status, health JSON and exact `deploymentSha`. Do not label as outage based on resolver error. |
| Google Drive handoff | BLOCKED | Live plugin directory says `DISABLED_BY_ADMIN`, `NOT_AVAILABLE`, `installed=false`; no Drive actions exposed. No Drive read/write/sync occurred. Earlier note claiming temporary access is not current verification. |
| LIVE owner access | BLOCKED / owner-only | See exact action below. |

**Exact owner action:** grant Viewer/read-only access to the actual FestiIce Vercel project/team OR provide the authoritative Coolify FestiIce app/service UUID plus read-only PostgreSQL resource and backup metadata access; confirm the canonical domain and production DB ref. Then verify production SHA/health, compare live migrations/RLS/backup against repo, and complete authorized TAKATAK identity + Stripe/SMTP/ticket QR/scan/refund/rollback acceptance. Keep all commercial flags OFF. No purchase, payment, DNS mutation, restore, DB migration, secret/flag change, or email.
## Addendum vérifié — 2026-12-10 19:17 EST

- **GitHub/CI**: HEAD avant ce commit documentaire `0770ad30da49a1d09fa0cdb6c433194b1c459350`; app CI `48674077372` SUCCESS; DB guard `48674077339` SUCCESS; statut GitHub Vercel SUCCESS.
- **Vercel access gap**: l'équipe authentifiée `team_5evutKT6yGLTYxyLNsFfl1eH` ne contient que le projet `takatak`; aucun projet/deployment FestiIce n'est visible par l'API connectée, même en filtrant le SHA. Ne pas interpréter le status GitHub Vercel vert comme une preuve de LIVE inspectable par cette session.
- **Domain evidence**: `festi-ice.ca` est disponible et non configuré; `festiice.ca` est enregistré avec nameservers IONOS externes et A=`209.42.24.127`; Vercel le marque misconfigured. Aucun DNS modifié, aucun achat/devis.
- **Supabase evidence**: `anyiaszbjsyrxfgjbwdt` est ACTIVE_HEALTHY mais contient 0 table publique et 0 migration; seule fonction publique détectée: `rls_auto_enable()`, SECURITY DEFINER; Security Advisor signale EXECUTE par anon/authenticated. `xsozkxcnjmyjjaorkxlx` et `cltpzjyzynvbohhfuayt` retournent permission denied.
- **Action owner exacte**: fournir accès lecture au service LIVE autoritaire (Coolify/app + PostgreSQL + backup metadata) **ou** à l'équipe/projet Vercel réellement détenteur de FestiIce, puis confirmer le domaine canonique et la ref DB de production. Sans cela, SHA servi, sauvegardes et gates fournisseurs ne peuvent pas être certifiés.

## P0 — Comparer le schéma RÉEL au baseline des migrations FESTI-ICE (aucun DDL LIVE)

Le dépôt contient 15 fichiers SQL. Le baseline attendu : 16 tables initiales + 8 tables de billetterie, toutes avec RLS activé et 42 policies définies; les trois tables opérationnelles/financières plus récentes sont RLS + `service_role` seulement; la fonction `operator_slot_attendance` est `service_role` seulement. Détails dans `docs/AGENT_HANDOFF.md`.

Quand l'owner fournit l'accès lecture autorisé à la référence qu'il confirme :
1. récupérer la liste `supabase_migrations.schema_migrations` sans appliquer de migration;
2. inventorier chaque table du schéma exposé, RLS on/off, policies et grants; examiner les fonctions `SECURITY DEFINER`, leur `search_path` et les droits EXECUTE;
3. associer précisément le finding Gmail `rls_disabled_in_public` à sa table, puis tester Security Advisor;
4. comparer les versions et permissions aux 15 migrations du repo; traiter le moindre écart dans une branche et des fixtures isolées, jamais en DDL LIVE non approuvé;
5. tester SELECT/INSERT/UPDATE/DELETE, cas allow/deny, avec les rôles `anon` et `authenticated`, ainsi que les scénarios multi-tenant TAKATAK.
Les tables ajoutées après le 30-10-2026 doivent contenir des GRANT explicites dans la même migration. Ne pas conclure que les migrations sont présentes dans `cltp...` parce qu'elles sont vertes dans GitHub CI.

# Priorités de reprise — Supabase / RLS / vérification vitrine — 2026-12-10 18:30 EST

| Priorité | État | Action / preuve requise |
|---|---|---|
| P0 | CI GREEN / Vercel status success | App CI `48664080937` et PostgreSQL `48664080900` SUCCESS au SHA documentaire `f143768184723bfe751ec8dadc48499822cf0393`; statut GitHub Vercel success. La vérification publique et le SHA servi n'ont pas été revalidés car `curl` et le vérificateur web ne résolvent pas le DNS. |
| P0 | BACKEND IDENTITY BLOCKED | Réconcilier `xsozkxcnjmyjjaorkxlx` (repo config), `anyiaszbjsyrxfgjbwdt` (projet anciennement observé vide), `cltpzjyzynvbohhfuayt` (projet `festiiceca` en pause selon Gmail). Owner doit confirmer l'organisation, l'ID, le produit/tenant et la cible de production. |
| P0 | SECURITY / RLS BLOCKED | Gmail : `cltp...` avait `rls_disabled_in_public` dans snapshots du 13 et 19-09-2026. Table exacte et état actuel inconnus. Avec accès owner autorisé : examiner Security Advisor, table et grants; ensuite préparer policies précises, tests allow/deny pour anon/authenticated sur les 4 opérations, et GRANT explicites pour toutes nouvelles tables publiques depuis le 30-10-2026. Aucun DDL avant accord + backup. |
| P0 | PAUSED PROJECT RESTORE UNKNOWN | Courriel pause 26-09-2026; documentation actuelle dit un an, Free resume DB ≤1 Go, au-delà transfert Pro. Confirmer dans dashboard taille, backups, Storage et éligibilité. Ne pas transférer/acheter/payer/reprendre dans cette mission. |
| P0 | PUBLIC HEALTH NOT RE-VERIFIED | `festiiceca.vercel.app/api/health`, racine et billets n'ont pas pu être résolus par le runtime de vérification. Ce n'est pas un incident prouvé; demander/obtenir un chemin de vérification réseau/Vercel autorisé, vérifier `deploymentSha` et pages, puis smoke desktop/mobile. Dernière vérification indépendante rapportée : `dpl_Dqc234ZSotffxCqTsr42iLzEnofK` / `db525513a31a2b7ab163056cd96eb9f95f04dd50`. |
| P0 | OWNER DOMAIN / BACKEND INPUT | Aucun arbitrage IONOS/GoDaddy, backend, restauration ou tenant trouvé dans Gmail. Garder les domaines inchangés et n'engager aucun achat. |
| P0 | HOLD | Checkout/staff/operations/finance/gate/recovery flags OFF. Aucune charge, refund, courriel, migration live, DNS ou déploiement manuel. |
| P1 | DRIVE BLOCKED | Google Drive `DISABLED_BY_ADMIN`, installation interdite par admin; GitHub est la source de continuité utilisée dans cette session. Réessayer seulement après activation admin/connexion. |

Liens officiels : [Supabase RLS](https://supabase.com/docs/guides/database/postgres/row-level-security), [Security Advisor](https://supabase.com/docs/guides/observability/advisors), [project pausing](https://supabase.com/docs/guides/platform/free-project-pausing), [resume size/plan requirements](https://supabase.com/docs/guides/platform/project-transfer/pause-project).

---

## P0 — Réconcilier le backend Supabase avant toute restauration (nouvelle preuve Gmail)

| État | Preuve / action |
| --- | --- |
| **BLOCKED: authority / project identity** | Trois refs en jeu : `xsozkxcnjmyjjaorkxlx` dans `supabase/config.toml`; `anyiaszbjsyrxfgjbwdt` décrit comme projet connecté vide; `cltpzjyzynvbohhfuayt` (slug `festiiceca`) dans Gmail, projet mis en pause 2026-09-26. Confirmer propriétaire, organisation, tenant et intention avant de choisir. |
| **BLOCKED: security history** | Avis Supabase du 2026-09-15 et 2026-09-22 pour `cltp...`: alerte critique `rls_disabled_in_public` / table publique sans RLS; aucune résolution trouvée dans les recherches ciblées Gmail. Inspecter et corriger RLS par owner avant de réactiver/exposer. |
| **BLOCKED: restore eligibility / cost** | Docs Supabase mises à jour 2026-09-22 indiquent restauration jusqu'à 1 an; sur Free, reprise possible uniquement si DB ≤1 Go, sinon transfert vers Pro. Le courriel de pause a un ancien texte 90 jours : confirmer le délai et la taille dans le dashboard/support. Aucun upgrade, achat, transfert ou réveil n'est autorisé dans cette mission. |

Voir l'addendum Gmail de `docs/AGENT_HANDOFF.md` et celui de l'audit FI pour les dates, références et liens officiels. Ne pas modifier `xso...`, `anyia...` ou `cltp...` sans réconciliation et backup.

# LIVE gate refresh — 2026-12-10 soir (Claude Code)

| Priorité | État | Preuve / prochaine action |
| --- | --- | --- |
| P0 | **LIVE VÉRIFIÉ sur `festiiceca.vercel.app`** | Prod `dpl_Dqc234ZSotffxCqTsr42iLzEnofK` READY; `/api/health` → `deploymentSha` `db525513a31a2b7ab163056cd96eb9f95f04dd50`; CI `48657395095` + `48657395194` SUCCESS; smoke navigateur desktop/mobile OK; rollback candidate `dpl_9PcEBvn2HxTSvr9yRJrVaptKxoBb`. |
| P0 | CORRIGÉ | `/operations` et `/operations/reviews` plantaient sans config auth — PR #3 fusionnée. |
| P0 | **BLOQUÉ : DOMAINE (achat requis)** | `festi-ice.ca` **non enregistré** (NXDOMAIN, disponible chez GoDaddy) alors que le site affiche `info@festi-ice.ca`. `festiice.ca` enregistré chez IONOS → Apache 403, pas Vercel. Décision et achat/DNS par Matt. |
| P0 | BLOQUÉ : BACKEND | Vercel : 0 variable d'environnement. Supabase `anyiaszbjsyrxfgjbwdt` vide; `xsozkxcnjmyjjaorkxlx` hors compte; Coolify sans accès. |
| P0 | BLOQUÉ : FOURNISSEURS | Stripe, SMTP, identité TAKATAK non configurés; E2E paiement → courriel → QR → scan → remboursement non exécuté. Flags OFF. |
| P1 | INFO | `festiiceca.lovable.app` sert une ancienne version Lovable (`6292c53`, sans `/api/health`); projet Lovable non accessible à ce compte. |

---
# LIVE release gate refresh — 2026-12-10

| Priority | State | Exact evidence / next action |
| --- | --- | --- |
| P0 | CI GREEN, LIVE NOT CERTIFIED | HEAD at audit time `c3698639c2a96c90ae8fa69dc78d2d464cd4f909`; app CI `48458783024` SUCCESS; DB guard `48458783137` SUCCESS. GitHub Vercel integration status SUCCESS is not public HTTPS proof. See [FI audit](FI_FINALIZATION_AUDIT_2026-12-10.md). |
| P0 | BLOCKED: COOLIFY / POSTGRESQL | Obtain authorized read-only inventory of FESTI-ICE service, schema/migrations, backup and restore proof. Do not migrate unknown DB. |
| P0 | BLOCKED: SUPABASE / AUTH / TENANT | Reconcile source ref `xsozkxcnjmyjjaorkxlx`, previously connected empty `anyiaszbjsyrxfgjbwdt`, PostgreSQL-on-Coolify target and TAKATAK master ClientMembership. |
| P0 | BLOCKED: VERCEL / DOMAIN | Obtain team consent; verify exact deployed SHA, canonical .ca decision, TLS and public `/api/health`; prepare rollback. |
| P0 | BLOCKED: PROVIDER E2E | Verify SMTP without sending; then only with item-specific Matt approval exercise LIVE Stripe, approved recipient email, QR admission and refund/revocation. |
| P0 | HOLD | Checkout, staff, operations, finance, gate scanning and recovery flags remain OFF. No email `TERMINÉ` until all gates are verified and authorized. |
| P1 | NOT RUN | Full mobile/accessibility, monitoring/alerting, rollback drill, weather/rescheduling and overdue-mail reconciliation acceptance. |

Drive is unavailable on the Free plan; use GitHub notes as source of truth for this continuation.

---
# Priorités actualisées au 2026-12-06

| Priorité | État vérifié | Action restante |
| --- | --- | --- |
| P0 | CODE/CI VALIDÉ, LIVE NON PROUVÉ | `operator_slot_attendance` ajouté en SQL et UI, `56c0146f`, Actions `47667355304`/`47667355343` SUCCESS; appliquer migration uniquement à PostgreSQL LIVE autorisé, après sauvegarde et adaptation aux rôles. |
| P0 | PROPRIÉTAIRE / ACCÈS | Identifier service PostgreSQL Coolify et sauvegarde; auth/tenants TAKATAK; accès Vercel équipe (403); domaine officiel `.ca` et preuve HTTPS. |
| P0 | PROPRIÉTAIRE / ENVOIS | Tout achat, courriel SMTP, remboursement, scan réel requiert oui de Matt par item; toutes les protections existantes restent OFF. |
| P1 | RECHERCHE CONCURRENTIELLE TERMINÉE | Lepointdevente.com: contrôle QR, compteurs de présence, recherche par nom, codes promo, billets gratuits et rapports. Voir `docs/COMPETITOR_REVIEW_2026-12-06.md`. |
| P1 | BLOQUÉ AUTORISATIONS | Recherche nominative à l'entrée — données personnelles : exige entitlements tenant/produit, audit et rétention approuvée; ne pas ajouter à l'API agrégée. |
| P1 | BLOQUÉ RÈGLES TARIFAIRES | Codes promotionnels/forfaits/billets de faveur — prix et émissions autorisés à définir avant toute API de transaction. |

## 2026-12-05 — SMTP-only et autorisation par commande (PR #2)

- Branche: taktak/live-release-audit-2026-12-05, PR https://github.com/takatakca/festiiceca/pull/2. main reste au SHA 490e92a1; AUCUNE FUSION.
- Code de la livraison: 8ac9479c0dac75bd392c01ace95622b9bf209748 (ajout de Nodemailer 10.6.3 et son empreinte SHA-512 vérifiée, SMTP port 465/TLS ou 587/STARTTLS). Code source Resend retiré du seul transport de billets.
- `payment-readiness.ts` refuse les identifiants Resend comme autorisation. Exige un mailer SMTP, un drapeau OFF par défaut et l'identité master Matt configurée.
- Nouvelle migration NON APPLIQUÉE `supabase/migrations/20261205234500_ticket_email_owner_approval.sql`: approbation DBA exacte par commande, destinataire, identité Matt, date d'expiration; claim atomique unique et reçu transactionnel.
- Si SMTP répond de façon incertaine après claim, AUCUN second envoi automatique. Revue humaine obligatoire, preuve de l'issue SMTP puis nouvelle approbation item par item.
- Tests locaux uniquement: tests Node de configuration/approbation, conteneur PostgreSQL jetable de claim/nonce/permissions, CI avec `npm ci --dry-run` et interdiction `api.resend.com/emails` dans src. CI app 47606266771 et SQL 47606266829 SUCCESS sur commit précédent; contrôler CI de ce SHA et de la documentation.
- AUCUN achat, remboursement, courrier, notification externe, création facturable, modification de clé Stripe, application de migration LIVE ni activation de drapeau n'a été effectué.
- Blocages P0: vraie base PostgreSQL Coolify et sauvegarde non identifiées; application encore couplée aux RPC/Auth Supabase; droits centraux TAKATAK et identité Matt non vérifiés; SMTP LIVE et DNS officiels non confirmés; Vercel API 403 pour équipe `takatakcas-projects`.
- Toutes ventes, envois, opérations de personnel, scans et récurrences de récupération demeurent OFF. PR #2 ne doit pas être fusionnée comme release commerciale sans levée documentée de ces blocages.
- Suite exacte: vérifier les deux Actions et le HEAD de PR #2, obtenir l'accès Vercel officiellement, identifier service Coolify PostgreSQL et backup, migrer Auth/tenants/DB, puis demander chaque oui de Matt avant tout item LIVE.

# Priority checkpoint — 2026-12-05

| Priority | State | Exact evidence / next action |
| --- | --- | --- |
| P0 | Implemented, green CI | Fail closed staff scanner, operations, financial review access. SHA `fb7585f5`; clear UX errors `2f838f78`; app `47593802053` and DB `47593801875` SUCCESS. |
| P0 | Awaiting owner Vercel consent | Vercel API team `takatakcas-projects` returned 403 and consent link was generated. After authorization: retry deployment listing, compare to live `main` SHA and HTTPS health. |
| P0 | Blocked pending identity/DB | Determine official Supabase project. Connected “FESTI ICE” project `anyiaszbjsyrxfgjbwdt` is **empty** (no public tables/migrations). Repo refers to different project `xsozkxcnjmyjjaorkxlx`. No migrations yet. |
| P0 | Blocked pending TAKATAK contract | Validate central identity, explicit `festiice` product/tenant membership, no cross-client grants and owner-approved data isolation before enabling staff APIs. Legacy local roles alone never authorize a release. |
| P0 | Blocked pending verified vendors | Stripe signed payment → Resend email → QR gate scan → refund/revocation staging E2E, approved domain and canonical HTTPS. Sales remain OFF. |
| P1 | After authorization | Use `docs/STAFF_ACCESS_RELEASE.md` as the runbook for staged flags. Do not set them until TAKATAK bridge is actually implemented and tested. |
| P1 | Still TODO | Weather advisories/rescheduling, manual overdue-email reconciliation after 23 hours, production rollback drills and mobile accessibility acceptance. |

# Update 2026-10-28 — payment compensation safety

- [x] `8bd6e0b4`: retain a pending hold after an ambiguous Stripe session create response. Release only before any Stripe attempt, or after provider-confirmed expiration with matching session ID. CI `40739976622` + `40739977433` succeeded; Vercel `dpl_7KxRRbqgrjLHJ8ykm7CKgcpAhBMa` READY at exact source SHA.
- [ ] **P0:** verify approved Supabase account and run a signed Stripe test charge with email delivery and admission scan. Current source config ref still differs from the connected empty named project. Do not apply migrations without explicit confirmation.
- [ ] **P0:** authoritative canonical .ca domain; attach only after approved ownership/DNS decision and verify HTTPS `/api/health` SHA.
- [ ] **P0:** central TAKATAK entitlement & per-company authorization plus validated Resend sender before enabling any paid or admin write flags.
- [ ] **P1:** set up authenticated email recovery scheduler only after authorized vendor setup; 23h retry policy requires manual review for overdue cases.

# Prochaines tâches — état vérifié au 2026-10-28

| Priorité | État | Action |
| --- | --- | --- |
| P0 | **Code terminé, CI verte** | Ticket email recovery : `dbfa3134`, tests `40739247114`/`40739246902`. Endpoint privé `/api/cron/recover-tickets`, aucun planificateur ni secret activé. |
| P0 | **Vercel READY, domaine non validé** | `dpl_Hs4nMusEPqa6vvuS7UvDPdCNrQtp` READY au SHA `dbfa3134`; vérifier HTTPS et `/api/health` sur le **domaine approuvé** une fois associé. |
| P0 | **Bloqué** | Valider la base Supabase officielle, ses migrations et la sauvegarde; authentification/entitlements TAKATAK par produit/entreprise; Stripe test, Resend vérifié et QR bout en bout. |
| P1 | **Bloqué par les fournisseurs** | Activer un ordonnanceur privé (ex. Vercel Cron) SEULEMENT après environnement approuvé, `FESTIICE_DELIVERY_RECOVERY_ENABLED=true` et secret serveur >=32 caractères; fenêtre automatique limitée à 23h. |
| P1 | **À faire** | Revoir manuellement les billets payés non livrés au-delà de 23h (clé Resend expirée après 24h); concevoir confirmation de livraison sans doubles envois et alertes d'exploitation. |
| P1 | **À faire** | Replanification météo, intégration des droits centrale TAKATAK, finalisation dates et conformité mobile/accessibilité. |

# FESTI-ICE — Prioritized task queue

Updated 2026-10-16. Tasks marked complete mean code/CI verification only when so specified; do not equate with paid integration acceptance.

| Priority | State | Task and acceptance |
| --- | --- | --- |
| P0 | DONE in repo, CI validated | Patch TanStack XSS, align package versions and npm/Bun locks; run repeatable install, regression tests, Node + Vercel SSR builds. |
| P0 | DONE at application build level | Repair Vercel framework/output settings. Verify deployment `dpl_8JqFuufvKAy9Jm7RZYmSgXr1Fojk` READY at SHA `0114b084`; confirm newer build separately. |
| P0 | BLOCKED: authoritative DB unknown | Identify FESTI-ICE database `xsozkxcnjmyjjaorkxlx` or the actual backend from deployment environment without revealing credentials. Verify tables, migration versions, default grants, RLS and backups before migrations. Do not create a billable Supabase project. |
| P0 | BLOCKED: payment integration | In approved isolated staging apply migrations, verify holds/replay/Stripe test payments and customer ticket email, plus webhook retries on paused sales. Only after approval allow actual sales. |
| P0 | BLOCKED: domain ownership | Identify preferred domain `festiice.ca` or `festi-ice.ca`, map DNS and Vercel settings, remove/adjust protection only when authorized; verify HTTPS public responses and actual deployed SHA. |
| P1 | PARTLY CODED | Test authorized scanner roles, successful and repeated QR scans and invalid tokens against DB in staging; enforce tenant-scoped TAKATAK identity rules if applicable. |
| P1 | TODO | Operations dashboard for seasons, staff, events, capacity/prices, weather notices, ticket issuance, refunds and rescheduling. |
| P1 | TODO | Paid-session expiration race, refund/reconciliation and email recovery with audit trail, webhook event persistence; verify Resend provider idempotency contract before launch. |
| P1 | TODO | Integrate real operational capacity/status, final dates and copy from owner-approved sources; remove placeholders and inactive program concepts. |
| P2 | TODO | User acceptance on tablets/mobile, accessibility, English localization, mail deliverability, security audit, privacy/legal policies. |
| P2 | TODO | Normalize legacy Prettier formatting and add e2e, integration and stress tests without silencing code defects. |

Continue from the earliest executable task. Document blockages, no speculative secrets, no fake checkout success or unverified production claims.

## October 16 follow-up: next executable checkpoints

| Priority | Status | Evidence / exact follow-up |
| --- | --- | --- |
| P0 | Implemented; PostgreSQL CI green | New `20261016150000_checkout_session_guards.sql` blocks expired/demo/off-sale sessions and excessive unpaid reservations. Run with real checkout RPC on a verified isolated Supabase clone before production. |
| P0 | Implemented; PostgreSQL CI green | New `20261016160000_stripe_full_refund_reconciliation.sql` revokes QR on signed full refund; replay/idempotence fixture tested. Extend to partial refunds, disputes and explicit manual-review queue. |
| P0 | Implemented; JS CI green | Stripe signature/time tests and public stale-session filters. Confirm on the latest branch commit after all CI jobs conclude. |
| P0 | Blocked: no approved production credentials | Vercel project `festiiceca` lists zero configured project variables. Identify the real database `xsozkxcnjmyjjaorkxlx` and validated Stripe/Resend configurations; do not create billable Supabase projects. |
| P0 | Blocked: authoritative domain | Only SSO-protected Vercel aliases; choose domain `festiice.ca` or `festi-ice.ca` from approved owner records and verify public TLS/health response. |
| P1 | Next independent code task | Build production-grade staff operations dashboard with server-checked role/tenant entitlements; review existing `user_roles` and TAKATAK identity authority before writing any privileged API. |
| P1 | Test-gate pending | Verify Stripe payment -> ticket issuance -> Resend email -> QR scan -> full refund -> revoked ticket in isolated test mode. Include failures, webhook ordering and rate-limit contention. |

## Updated after operational controls

| Priority | State | Task |
| --- | --- | --- |
| P1 | CODED / CI PASS | `/operations` role-protected schedule viewer and audited OPEN/CLOSED change API; migration `20261016170000_operational_slot_controls.sql`. CI runs `38943418966` and `38943418754` green on `4ce8b291`. |
| P0 | BLOCKED / IDENTITY | Replace local FESTI-ICE staff authentication authority with verified TAKATAK master identity and explicit `product=festiice`, client/tenant membership. Existing `user_roles` must not independently grant cross-product access. Do not guess or create an undocumented TAKATAK API. |
| P0 | BLOCKED / INTEGRATIONS | Vercel missing real FESTI-ICE Supabase/Stripe/Resend variables, target Supabase project not verified and custom domain absent. Must prove successful authorized staff access and slot changes on isolated DB before enabling production operation. |
| P1 | NEXT | Audit and implement weather advice/cancellations and rebooking, refunds/chargebacks and operational alerting; add staff activity review and client ticket resend with verified order ownership. |

## New queue checkpoint — QR and signed financial events

| Priority | State | Specific work |
| --- | --- | --- |
| P0 | DONE in code; ephemeral DB PASS | Secure QR admission on paid booked day only, atomic order/ticket locks, role and revoked-status checks, tests plus tightened gateway HTTP smoke. |
| P0 | DONE in code; ephemeral DB PASS | Foundation checkout migration integrated with test schema; assert holds, real totals, paid QR issuance, Stripe event replay and capacity. No live Stripe account was used. |
| P1 | DONE in code; ephemeral DB PASS | Durable signed Stripe partial-refund/dispute review ledger + admin-only read API and standalone read-only dashboard; ensure full real backend migration and role review before use. |
| P0 | BLOCKED | Resolve actual Supabase project, owner-approved tenant and TAKATAK product entitlement, domain, Vercel environment secrets and real Stripe/Resend event testing. |
| P0 | NEEDS VERIFICATION | For latest `main` SHA, verify both GitHub Actions and matching Vercel production-target READY; publicly check HTTPS `/api/health` only after canonical domain set. |
| P1 | TODO | Reliable webhook delivery recovery and reconciliation after retry window, partial-refund staff state/audit, chargebacks, weather/rescheduling and explicit customer ticket resend by verified owner. |

## Active deployment blocker

**P0 BLOCKED:** Vercel POST /v13/deployments denied team access with 403 `takatakcas-projects`. Check a team-authorized Vercel connection and existing Git integration, then confirm a `READY` deployment with the latest `main` SHA and a public HTTP 200 on the approved custom domain. This is not a code compilation failure. Never override project protections or assume a prior READY represents new commits.

## Reprise Stripe — 16 octobre 2026

| Priorité | Statut | Prochaine action vérifiable |
| --- | --- | --- |
| P0 | TERMINÉ en code, CI verte | Webhook de paiement indépendant de Resend, commit `c411cf0a` puis `9b3182d8`. |
| P0 | TERMINÉ en code, CI PostgreSQL verte | Compensation de commande Stripe non liée, après expiration Stripe confirmée, sans libérer la réservation d'une autre session: migration `20261016200000_checkout_session_compensation.sql`, test d'intégration `38957983184`. |
| P0 | BLOQUÉ — droits Vercel | Restaurer l'autorisation équipe `takatakcas-projects` ou vérifier son Git auto-deploy, publier le SHA courant, puis comparer au SHA de `GET /api/health` sur HTTPS public. Le plus récent READY observé est `e69cfccf` seulement. |
| P0 | BLOQUÉ — environnement | Confirmer le vrai projet Supabase et les secrets protégés Stripe/Resend, domaine officiel et droits TAKATAK; ensuite seulement les tests E2E. |
| P1 | NON RÉALISÉ | Clôture auditée des dossiers `financial_event_reviews` par administrateur avec raison obligatoire; aucune action financière automatique. |
| P1 | NON RÉALISÉ | Réconciliation / renvoi des emails de billets après épuisement des retries Stripe; traitement météo, annulation et reprogrammation réels. |

## Finance review closure and operations — 2026-10-16

| Priorité | État | Preuve et prochaine étape |
| --- | --- | --- |
| P1 | CODE & POSTGRESQL CI | Admin financial review resolution with reason, actor audit, idempotent decision: `20261016210000_financial_review_resolution.sql`. Reviewer page + API connected. |
| P0 | SAFE GATE OFF | Set `FESTIICE_FINANCE_REVIEW_WRITES_ENABLED=true` only after approved TAKATAK centralized product/tenant entitlement and right Supabase environment; do NOT enable now. |
| P0 | UNVERIFIED RELEASE | Confirm a Vercel READY SHA matching latest `main`; previous deployment ready at `9e74fa87` only. Authorized custom domain + public HTTPS /api/health still unavailable. |
| P0 | BLOCKED | Verify authoritative Supabase project, backup/migrations, Stripe/Resend test event lifecycle, staff role integration and canonical FESTI-ICE domain before operating real finance review writes or ticket sales. |

## Final CI confirmation (2026-10-16)

- [x] Fix nested TanStack server PATCH handler and verify app smoke/lint/build: `38961413268` success at `2499eba5`.
- [x] Verify admin audit, reasons, role restrictions, replay, no money movement with PostgreSQL 17: `38961413271` success at `2499eba5`.
- [ ] Re-establish authorized Vercel deployment of exact current main SHA; last listed READY is `9e74fa87` (old).
- [ ] Resolve approved Supabase and TAKATAK central tenant entitlement, domain, Stripe/Resend and real QR lifecycle. Leave admin finance writes and sales disabled until validated.


## Recheck — 2026-12-10 19:51 EST

- Current `main` HEAD: `59bdda398475c7dd59e532ee2c997b81f4c50308` (documentation-only update). Open PR list remains empty.
- On preceding HEAD `0770ad30da49a1d09fa0cdb6c433194b1c459350`, application CI `48674077372` and database guard `48674077339` both completed SUCCESS; GitHub Vercel integration status was SUCCESS. This integration status does not prove the actual production URL is publicly reachable or identify the served SHA.
- On current HEAD `59bdda398475c7dd59e532ee2c997b81f4c50308`, database guard `48685341757` is SUCCESS; application CI `48685341797` remained IN_PROGRESS at last poll; Vercel integration status remained PENDING.
- Fresh public checks of `https://festiiceca.vercel.app/api/health`, `/`, `/billets`, and `/api/health` on `festi-ice.ca` and `festiice.ca` remain inaccessible to the web verifier; `curl` fails DNS resolution. This is a verification-path limitation, not proof of outage.
- Owner-access checkpoint from the 19:17 review remains decisive: connected Vercel team exposes only project `takatak`, not FestiIce; the connected Supabase project `anyiaszbjsyrxfgjbwdt` is ACTIVE_HEALTHY but empty (0 public tables, 0 migrations) and has a public `SECURITY DEFINER` helper with EXECUTE warning for `anon`/`authenticated`; `xso...` and `cltp...` return permission denied. Do not treat any of these as the authoritative production backend without owner confirmation.
- Google Drive remains `DISABLED_BY_ADMIN` / unavailable; this recheck found no Drive connector tools, so no Drive note was read or changed. GitHub remains the updated handoff source.
- No production mutation, restore, payment, purchase, DNS change, migration, secret change, feature flag change, or external email. Keep checkout/staff/operations/finance/scanning/recovery OFF. **Not 100% LIVE; no `TERMINÉ` email.**
- Exact next action: owner grants read-only access to the actual FestiIce deployment/Coolify service, PostgreSQL and backup metadata (or the real Vercel team/project if Vercel is authoritative), and confirms canonical domain/backend ref. Then verify deployment SHA and public health, compare live migrations/RLS/tenant policy, and only then prepare provider E2E with item-specific approval.


---

## Latest verification — 2026-12-11 (GPT-6 continuation; current main)

- Current `main` HEAD checked: `a644071ae8368644e54ec90223a8595f46844ae8` (commit `docs(queue): record final passing CI poll and pending Vercel status`). The current HEAD's status is newer than the prior `a6473f6` pending status: app CI [48824625726](https://github.com/takatakca/festiiceca/actions/runs/48824625726) **SUCCESS** and PostgreSQL guard [48824625829](https://github.com/takatakca/festiiceca/actions/runs/48824625829) **SUCCESS**. Build, lint, readiness regression, SSR smoke, Vercel output verification and isolated PostgreSQL guard steps are completed. These are repository/fixture checks, not production backend certification.
- GitHub `Vercel` status on current `main`: **SUCCESS**, target [Vercel integration](https://vercel.com/takatakcas-projects/festiiceca/CXzDhVrM8ASCsQPJGoZkidbSKNss). Earlier main SHAs in this same check sequence had different commit-specific status results (`a6473f6` PENDING; `7cc048e` FAILURE). Current success does not provide a production URL HTTP result, deployment target metadata, or the served SHA.
- PR [#5](https://github.com/takatakca/festiiceca/pull/5) remains **open / draft / unmerged**, head `272f2bd41c3e8d99eede66bdb0c958da7f3484d5`, base `f094c57c1b6725db3f161480c49ea0b507a4f6ad`; latest metadata reports `mergeable=true`. App run [48815085215](https://github.com/takatakca/festiiceca/actions/runs/48815085215) and DB run [48815085241](https://github.com/takatakca/festiiceca/actions/runs/48815085241) **SUCCESS**; Vercel status **SUCCESS** is for its PR preview only. Current `main` is 7 commits ahead / 0 behind the PR base; the seven commits change only four independent documentation files: `docs/AGENT_HANDOFF.md`, `docs/FI_FINALIZATION_AUDIT_2026-12-10.md`, `docs/PROJECT_STATUS.md`, `docs/TASK_QUEUE.md`. PR #5 changes `WORKLOG.md`, package/dependency locks and metadata, the favicon, security-header/server code, page presentation and tests. Keep its active draft/branch and `WORKLOG.md` with its author; no merge, rebase, cherry-pick, branch update or review was done.
- Latest public GET attempts (read-only): Vercel alias `https://festiiceca.vercel.app/`, `/billets`, `/api/health`; preview `https://festiiceca-git-claude-hopeful-hopper-m9ztac-takatakcas-projects.vercel.app/api/health`; `https://festiice.ca/api/health`, `https://www.festiice.ca/api/health`, and `https://festi-ice.ca/api/health`. Each curl attempt failed with exit 6 `Could not resolve host`; Web opens for these URLs were inaccessible. No HTTP status, page body, health JSON, public DNS answer or `deploymentSha` was retrieved. This runtime limitation is not evidence of a site outage.
- Vercel official status for Dec 11 reports **All Systems Operational** and no incident [on the provider status page](https://vercel.statuspage.io/). This rules out a publicly reported broad Vercel incident at the time checked; it does not establish this project's domain, deployment or functions are serving correctly.
- Google Drive was rechecked through the plugin directory: `DISABLED_BY_ADMIN`, `NOT_AVAILABLE`, `installed=false`; no Drive actions are exposed. No Drive note was read, written or synced; this update is **GitHub-only**.
- Exact owner/operator blocker and next action: grant the connected account Viewer/read-only on Vercel team `takatakcas-projects` and project `festiiceca` (project ID documented as `prj_qGUb3ABR8oP4OwPGUce9LF9soMAp`), with read access to deployments, domains, runtime logs and non-secret environment metadata; **or** provide the authoritative Coolify FestiIce app/service UUID plus PostgreSQL resource ID and read-only access to migration inventory, exposed tables/RLS/policies/grants and backup/restore metadata. Owner must confirm the canonical domain and production DB reference/tenant. Once access is granted, read the exact production deployment SHA and public `/api/health`; compare live migration/RLS/backup state to repository; validate TAKATAK master identity and `festiice` tenant entitlement; then execute only the separately approved Stripe LIVE → SMTP → ticket/QR issuance → gate scan → refund/revocation → rollback acceptance sequence.
- No purchases, payments, refunds, emails, DNS edits, secrets, production migrations/restores, manual deployment/promotion, feature-flag changes, personal-data sharing, PR merge or author-branch changes occurred. Keep checkout, sales, staff, operations, finance, gate scanning and delivery recovery OFF. **Status remains not 100% LIVE / not commercially finalized.**


---

## Fresh continuation — 2026-12-11 12:05 EST (GPT-6; latest verified snapshot)

- **Current `main` snapshot:** `32c0a66f401c1e1741a771e8a3d29117640d4164` (before this new notes-only entry).
- **Main application CI:** [48832586858](https://github.com/takatakca/festiiceca/actions/runs/48832586858) **SUCCESS**; all build, lint, payment-readiness, SSR smoke and Vercel-output steps completed.
- **Main PostgreSQL guard CI:** [48832587050](https://github.com/takatakca/festiiceca/actions/runs/48832587050) **SUCCESS**; checkout/refund/QR/operations/finance/SMTP authorization fixtures completed in isolated PostgreSQL. These are not production DB, migration, RLS or backup evidence.
- **Main Vercel integration context:** **SUCCESS**, target [DCAG8CqhH34krGLYxMqnyjCvSoN8](https://vercel.com/takatakcas-projects/festiiceca/DCAG8CqhH34krGLYxMqnyjCvSoN8). This status does not reveal the actual production deployment details or served SHA.
- **PR #5:** sole open PR; still **draft / unmerged / active**. Head `272f2bd41c3e8d99eede66bdb0c958da7f3484d5`, base `f094c57c1b6725db3f161480c49ea0b507a4f6ad`; latest metadata returned `mergeable=true`. App CI [48815085215](https://github.com/takatakca/festiiceca/actions/runs/48815085215), PostgreSQL guard [48815085241](https://github.com/takatakca/festiiceca/actions/runs/48815085241), and its Vercel preview [7GFN99kp6D6wSX9rgSN7pdAHRY42](https://vercel.com/takatakcas-projects/festiiceca/7GFN99kp6D6wSX9rgSN7pdAHRY42) are **SUCCESS**. It owns `WORKLOG.md`, package/lock files, favicon, security headers/server and route/tests; do not edit its branch, change its status, merge or update `WORKLOG.md` while its author is active.
- **Main vs PR base:** 16 commits ahead / 0 behind; these main-only changes touch only `docs/AGENT_HANDOFF.md`, `docs/FI_FINALIZATION_AUDIT_2026-12-10.md`, `docs/PROJECT_STATUS.md`, and `docs/TASK_QUEUE.md`. This is documentation divergence, not proof the PR's application changes have shipped.
- **Independent public LIVE attempts:** curl against `https://festiiceca.vercel.app/`, `/billets`, `/api/health`, `https://festiice.ca/api/health`, `https://festi-ice.ca/api/health`, and `https://www.festiice.ca/api/health` returned exit 6, `Could not resolve host` (HTTP 000). Web opens for those URLs, the PR preview health URL and current Vercel deployment target all returned inaccessible. No DNS answer, HTTP response/status, body, health JSON or `deploymentSha` is available. This remains a resolver/verifier access limitation, **not proof of outage**.
- **Vercel provider status:** official public status still reports **All Systems Operational** and **no Dec 11, 2026 incident**. This excludes a declared broad Vercel platform incident at the checked time, but does not certify this project or its custom domain.
- **Google Drive:** current directory status is `DISABLED_BY_ADMIN`, `NOT_AVAILABLE`, `installed=false`; no Drive action is exposed. No Drive content was read, changed or synced. This update is **GitHub-only; not synced to Drive**. Vercel and Supabase connectors remain `installed=false`; no provider-native deployment/database access is available in this session.
- **Exact owner/operator action required:** grant Viewer/read-only to the connected account on Vercel team `takatakcas-projects` and project `festiiceca` (project ID `prj_qGUb3ABR8oP4OwPGUce9LF9soMAp`) for deployment, domain, runtime log and non-secret environment metadata; **or** provide the authoritative Coolify FestiIce app/service UUID, PostgreSQL resource ID and read-only migration ledger/schema/RLS/policies/grants plus backup/restore metadata. Explicitly confirm the canonical domain and authoritative production DB reference/tenant. Then retrieve the actual production deployment SHA and public HTTP health from a functioning network path, reconcile live migrations/RLS/backups, verify TAKATAK master identity/tenant entitlement, and complete the separately approved Stripe LIVE → SMTP → ticket/QR issuance → gate scan → refund/revocation → rollback acceptance sequence.
- No email, purchase, payment, refund, personal-data approval/sharing, DNS change, secret access/change, production migration/restore, manual deployment/promotion, feature-flag activation, PR merge or author-branch modification. Keep checkout, ticket sales, staff, operations, finance, gate and recovery OFF. **FestiIce remains not 100% LIVE / not commercially finalized.**


---

## Latest settled verification — 2026-12-11 12:05 EST

- Exact snapshot `main` SHA before this note: `0af61c9947d1626d3fa0ae10100c3ecfc6f57e91`.
- Its application CI [48832831213](https://github.com/takatakca/festiiceca/actions/runs/48832831213) **SUCCESS**; PostgreSQL guards [48832831276](https://github.com/takatakca/festiiceca/actions/runs/48832831276) **SUCCESS**. All steps passed, including build/SSR output and isolated checkout/refund/QR/operations/finance/SMTP approval fixtures. These do not prove the state of the production DB.
- GitHub Vercel context on this exact SHA remained **PENDING**, target [BdjFm3G3ELNpFgDScSJhsNkERYAz](https://vercel.com/takatakcas-projects/festiiceca/BdjFm3G3ELNpFgDScSJhsNkERYAz). The previous parent SHA `32c0a66` had Vercel SUCCESS; do not carry that status forward as proof for this HEAD. Actual production deployment metadata and served SHA remain unread.
- PR #5 remains the only open PR, draft and unmerged; head `272f2bd41c3e8d99eede66bdb0c958da7f3484d5`, base `f094c57c1b6725db3f161480c49ea0b507a4f6ad`; latest metadata says `mergeable=true`. App CI `48815085215`, DB CI `48815085241`, and PR preview Vercel context `7GFN99kp6D6wSX9rgSN7pdAHRY42` are SUCCESS. Do not merge or modify its active branch.
- Public root, `/billets`, `/api/health`, and `.ca` health probes still fail at DNS resolution (curl exit 6 / HTTP 000); Web verifier reports inaccessible. No HTTP response, body, DNS answer or `deploymentSha`. No outage is inferred.
- Vercel public status reports all systems operational and no Dec 11 incident, which excludes only a broad declared platform incident, not this project's own routing/deployment state.
- Google Drive remains `DISABLED_BY_ADMIN` / `NOT_AVAILABLE` / not installed. No Drive tool; no file read/write/sync. **Not synced to Drive.** Vercel and Supabase connectors remain uninstalled.
- Owner/operator action: grant Viewer/read-only on Vercel team `takatakcas-projects` / project `festiiceca` for deployments, domains, runtime logs and non-secret environment metadata; alternatively provide authoritative Coolify app/service UUID, PostgreSQL resource ID and read-only migration/RLS/grants/backup metadata. Confirm canonical domain and authoritative production DB reference/tenant. Then verify exact production SHA and public health, reconcile DB and backup, validate TAKATAK tenant identity, and finish separately approved provider/rollback acceptance.
- No email, purchase, payment/refund, personal-data approval/sharing, DNS or secret change, production restore/migration, manual deployment, feature-flag activation or PR merge. Keep all commercial operations OFF. **Not 100% LIVE.** This checkpoint is GitHub-only.

---

## 2026-12-11 continuation — completed checks and next hard blockers

- Exact `main` HEAD rechecked: `9974d566c75a18e31c409b0a762301b84c46d9a8` (parent `0af61c9947d1626d3fa0ae10100c3ecfc6f57e91`). This is a documentation-only commit; the only paths changed on this main continuation remain the four docs listed in this addendum. Latest branch ref was re-read immediately before the notes update.
- **Current main CI: PASS.** Application workflow [48833109630](https://github.com/takatakca/festiiceca/actions/runs/48833109630) and PostgreSQL guard [48833109639](https://github.com/takatakca/festiiceca/actions/runs/48833109639) both completed SUCCESS on this exact SHA (push event, 2026-12-11 17:09:42 UTC).
- **Current main Vercel status: SUCCESS.** GitHub commit status context `Vercel`, description `Deployment has completed`, target [CFG3Wr88zZiGQF2DY1fepKZUvKkP](https://vercel.com/takatakcas-projects/festiiceca/CFG3Wr88zZiGQF2DY1fepKZUvKkP), updated 2026-12-11 17:10:15 UTC. This corrects the earlier PENDING snapshot for the same SHA. It remains an integration status, not independent proof of production HTTP response or the deployed/served SHA.
- **PR #5 remains active and untouched:** [open, draft, unmerged](https://github.com/takatakca/festiiceca/pull/5), latest metadata `mergeable=true`; head `272f2bd41c3e8d99eede66bdb0c958da7f3484d5`, base `f094c57c1b6725db3f161480c49ea0b507a4f6ad`. PR app CI [48815085215](https://github.com/takatakca/festiiceca/actions/runs/48815085215) and DB guard [48815085241](https://github.com/takatakca/festiiceca/actions/runs/48815085241) are SUCCESS; its Vercel SUCCESS is the PR preview target [7GFN99kp6D6wSX9rgSN7pdAHRY42](https://vercel.com/takatakcas-projects/festiiceca/7GFN99kp6D6wSX9rgSN7pdAHRY42), not production proof. Compare of PR head to current main reports main 21 commits ahead and PR head 3 commits ahead of main (diverged); main-only commits touch the four documentation paths. PR #5 changes `WORKLOG.md`, package/lockfiles, favicon, security headers, routes, server and tests. Do not change its branch, code, draft status, or `WORKLOG.md`; do not merge/rebase/cherry-pick.
- **Public LIVE proof remains unresolved (read-only):** fresh curl attempts against `https://festiiceca.vercel.app/api/health`, `https://festiiceca.vercel.app/`, `https://festiiceca.vercel.app/billets`, `https://festiice.ca/api/health`, `https://festi-ice.ca/api/health`, and `https://www.festiice.ca/api/health` all failed with curl exit 6, `Could not resolve host` (HTTP 000). Web verifier could not open these URLs either. No public DNS answer, HTTP status/body, health JSON, or served `deploymentSha` was obtained. This is a resolver/verifier access limitation, not evidence that the site is down. The deployment detail page was also inaccessible to the verifier.
- **Access limitations:** GitHub branch-protection read returned HTTP 403 `Resource not accessible by integration`; protection configuration was therefore not re-confirmed. No Vercel or Supabase provider-native read-only project access is available in this session.
- **Google Drive:** plugin directory recheck remains `DISABLED_BY_ADMIN`, `NOT_AVAILABLE`, `installed=false`; no Drive actions are exposed. No Drive note was read, written or synced. **This checkpoint is GitHub-only; it is not synced to Drive.**
- **Exact owner/operator blocker and next action:** (1) If Vercel is authoritative, grant the connected account Viewer/read-only access on team `takatakcas-projects` and project `festiiceca` (project ID `prj_qGUb3ABR8oP4OwPGUce9LF9soMAp`), including deployment/domain metadata, runtime logs and non-secret environment metadata; alternatively, (2) provide the authoritative Coolify FESTI-ICE application/service UUID, PostgreSQL resource ID, and read-only access to migration inventory, schema/tables, RLS/policies/grants, and backup/restore metadata. Owner must also explicitly confirm the canonical public domain (`festiice.ca` vs `festi-ice.ca` and any `www` alias) and authoritative production database/project/tenant. Once access and those decisions exist, read the exact production deployment SHA and public `/api/health`, reconcile the live migration/RLS/grant/backup state, verify TAKATAK master identity and `festiice` tenant entitlement, then run only separately item-authorized provider/ticket/QR/gate/refund-revocation/rollback acceptance. Do not disclose secret values.
- **Safety and release state:** no email (including completion email), purchase, payment, refund, personal-data approval/sharing, DNS edit, secret read/change, production migration/restore, manual deployment/promotion, feature-flag change, or PR action was performed. Keep checkout, sales, staff, operations, finance, gate scanning and recovery OFF pending evidence and explicit owner approvals. **Not 100% LIVE and not commercially finalized:** repository CI and the GitHub Vercel status are green, but independent public HTTP, exact production SHA, production database/tenant/security, and end-to-end acceptance remain unverified.

---

## 2026-12-11 continuation — latest main recheck and remaining gates

- Exact current `main` HEAD at recheck: `e7ba44a09120a447096af357cf815d128de7a992`, commit message `docs(festiice): record latest read-only LIVE verification`, parent `f8d4dabf8f3e86ddf9e9dcd00e97c08a9906ec05`. The commit itself changes only the four documentation paths named in this addendum; a fresh `refs/heads/main` read immediately before this notes update confirmed this exact base.
- **Main CI: PASS on this exact SHA.** Application CI [48836121938](https://github.com/takatakca/festiiceca/actions/runs/48836121938) and PostgreSQL guard [48836121874](https://github.com/takatakca/festiiceca/actions/runs/48836121874) completed with conclusion `success` on push for `e7ba44a09120a447096af357cf815d128de7a992`. These validate repository build/test workflows and isolated PostgreSQL fixtures, not the production database or tenant.
- **Main Vercel integration: SUCCESS on this exact SHA.** The commit status is `success`, context `Vercel`, description `Deployment has completed`, target [kYhGWmpbVuAB8DamGK4xSQthRv89](https://vercel.com/takatakcas-projects/festiiceca/kYhGWmpbVuAB8DamGK4xSQthRv89), updated `2026-12-11T17:26:08Z`. It confirms the GitHub integration status only; it does not independently identify the production deployment's served SHA or prove its public HTTP response.
- **PR #5:** remains the only open PR, `open / draft / unmerged`, head `272f2bd41c3e8d99eede66bdb0c958da7f3484d5`, base `f094c57c1b6725db3f161480c49ea0b507a4f6ad`, latest `mergeable=true`. App CI [48815085215](https://github.com/takatakca/festiiceca/actions/runs/48815085215) and DB guard [48815085241](https://github.com/takatakca/festiiceca/actions/runs/48815085241) are SUCCESS; Vercel [7GFN99kp6D6wSX9rgSN7pdAHRY42](https://vercel.com/takatakcas-projects/festiiceca/7GFN99kp6D6wSX9rgSN7pdAHRY42) is its PR preview, not proof of production. Compare `PR head ... main` reports `main` 25 commits ahead and PR head 3 commits ahead (diverged); the main-only diff remains confined to these four documentation files. PR #5 owns `WORKLOG.md`, package/lock files, favicon, security headers, routes, server and tests. Leave its branch, status, code and `WORKLOG.md` untouched; no merge, rebase, cherry-pick or review mutation.
- **Public LIVE checks (read-only, repeated):** curl GET attempts to `https://festiiceca.vercel.app/api/health`, `https://festiiceca.vercel.app/`, `https://festiiceca.vercel.app/billets`, `https://festiice.ca/api/health`, `https://festi-ice.ca/api/health`, and `https://www.festiice.ca/api/health` all failed with exit 6, `Could not resolve host`. Web verifier attempts for each public URL and the current Vercel deployment target are inaccessible. No DNS answer, HTTP status/body, health JSON, or served `deploymentSha` was obtained. This does not establish that the site is down; it means external production behavior cannot be certified from this verification path.
- **Provider status context:** Vercel's public status page currently reports `All Systems Operational`, including DNS, CDN, Functions, and YUL1, and reports no incident on Dec 11, 2026 ([status page](https://vercel.statuspage.io/)). This excludes a declared broad provider incident at check time; it does not validate the FESTI-ICE project or its domains.
- **Provider access:** Vercel and Supabase appear as `ENABLED / AVAILABLE` in the plugin directory but are `installed=false`; no Vercel or Supabase provider-native tools are exposed in this session. Google Drive remains `DISABLED_BY_ADMIN / NOT_AVAILABLE / installed=false`; no Drive tools/actions are exposed and no Drive content was read, edited or synced. **This checkpoint is GitHub-only and is not synced to Drive.**
- **Exact owner/operator blocker and next action:** grant the connected account Viewer/read-only access on authoritative Vercel team `takatakcas-projects` and project `festiiceca` (project ID `prj_qGUb3ABR8oP4OwPGUce9LF9soMAp`) for deployment/domain metadata, runtime logs and non-secret environment metadata; OR provide authoritative Coolify FestiIce app/service UUID, PostgreSQL resource ID, and read-only migration inventory/schema/table/RLS/policy/grant and backup/restore metadata. Owner must explicitly identify the canonical public domain (`festiice.ca`, `festi-ice.ca`, and any `www` alias) and authoritative production database/project/tenant. Once provided, independently retrieve the production deployment SHA and public `/api/health`, reconcile production migration/RLS/grant/backup state, verify TAKATAK master identity and the `festiice` tenant entitlement, then carry out only separately item-authorized Stripe LIVE, SMTP, ticket/QR issuance, gate scan, refund/revocation and rollback acceptance. Do not share secrets or personal data.
- **Guardrails and release decision:** no email (including completion email), purchase, payment, refund, personal-data approval/sharing, DNS change, secret access/change, production migration/restore, manual deployment/promotion, feature-flag activation or PR mutation was performed. Keep checkout, ticket sales, staff, operations, finance, gate scanning and recovery OFF pending the proof and explicit approvals. **Not 100% LIVE / not commercially finalized:** current main CI and Vercel integration pass, but public health, production served SHA, authoritative production DB/tenant/security, and full transactional lifecycle remain unverified.

---

## 2026-12-11 — current read-only checks and remaining owner gates

- Exact `main` HEAD rechecked immediately before this checkpoint: `7d2878c4bd7852249be9bdf9e55970a5e3c5f3c1`, commit message `docs(festiice): record 12:46 EST live recheck`, commit time `2026-12-11T17:48:39Z`, parent `157e741adbe5b4465465432497af79fd33b1f92e`. This main commit changes only the four documentation paths in this addendum.
- **Main CI: PASS on this exact SHA.** Application CI [48840372558](https://github.com/takatakca/festiiceca/actions/runs/48840372558) and PostgreSQL guard [48840372842](https://github.com/takatakca/festiiceca/actions/runs/48840372842) completed with `success` on push for `7d2878c4bd7852249be9bdf9e55970a5e3c5f3c1`. These are code/build and isolated PostgreSQL fixture checks; they do not prove production DB, tenant or backup state.
- **Main Vercel status: SUCCESS on this exact SHA.** GitHub combined status context `Vercel` is `success`, target [7Vkz6CpS2F69tgoSrY3WELc61QF2](https://vercel.com/takatakcas-projects/festiiceca/7Vkz6CpS2F69tgoSrY3WELc61QF2). This confirms the commit-associated integration signal, not independently observed production HTTP behaviour or served SHA.
- **PR #5:** remains the only open PR, `open / draft / unmerged`, latest metadata `mergeable=true`; head `272f2bd41c3e8d99eede66bdb0c958da7f3484d5`, base `f094c57c1b6725db3f161480c49ea0b507a4f6ad`. PR app CI [48815085215](https://github.com/takatakca/festiiceca/actions/runs/48815085215), DB guard [48815085241](https://github.com/takatakca/festiiceca/actions/runs/48815085241), and Vercel PR preview [7GFN99kp6D6wSX9rgSN7pdAHRY42](https://vercel.com/takatakcas-projects/festiiceca/7GFN99kp6D6wSX9rgSN7pdAHRY42) are SUCCESS; preview status is not production proof. Compare PR head to current main: main is 28 commits ahead; PR head is 3 commits ahead (diverged); main-only changed paths are exactly the four documentation files. PR #5 owns `WORKLOG.md`, package/lock files, favicon, security headers, page routes, server and tests. Leave its branch, code, `WORKLOG.md` and draft status untouched; do not merge, rebase or cherry-pick.
- **Public LIVE proof (read-only, repeated this continuation):** `curl -sS -L` GET requests to `https://festiiceca.vercel.app/api/health`, `https://festiiceca.vercel.app/`, `https://festiiceca.vercel.app/billets`, `https://festiice.ca/api/health`, `https://festi-ice.ca/api/health`, and `https://www.festiice.ca/api/health` all returned curl exit 6, `Could not resolve host`, HTTP 000. Web verifier also cannot open those public URLs or the current Vercel deployment target. No public DNS answer, HTTP response/status/body, health JSON or served `deploymentSha` was obtained. This is a resolver/verifier limitation, not proof the site is down.
- **Vercel provider status:** public status page reads `All Systems Operational`, including DNS, CDN, Functions and YUL1, and records no incidents on Dec 11, 2026 ([status page](https://vercel.statuspage.io/)). This only rules out a declared broad platform incident; it does not certify this project's own deployment, hostname or health endpoint.
- **Provider access and Drive:** Google Drive remains `DISABLED_BY_ADMIN`, `NOT_AVAILABLE`, `installed=false`; no Drive actions/tools are available and no Drive note was read, edited or synced. **This checkpoint is GitHub-only, not synced to Drive.** Vercel and Supabase are `ENABLED / AVAILABLE` in plugin discovery but `installed=false`; no provider-native project tools are exposed in this session.
- **Precise owner/operator blocker and next action:** (1) If Vercel is the authoritative host, grant the connected account Viewer/read-only permission on team `takatakcas-projects` and project `festiiceca` (project ID `prj_qGUb3ABR8oP4OwPGUce9LF9soMAp`), including deployment/domain metadata, runtime logs and non-secret environment metadata; OR (2) provide the authoritative Coolify FESTI-ICE application/service UUID, PostgreSQL resource ID, and read-only migration inventory, schema/tables, RLS/policies/grants and backup/restore metadata. Owner must explicitly confirm canonical domain (`festiice.ca`, `festi-ice.ca` and `www` alias) and authoritative production DB/project/tenant. After access/decision, read actual production deployment SHA and public `/api/health`, reconcile migrations/RLS/grants/backups, verify TAKATAK master identity and `festiice` tenant entitlement, and carry out only separately item-authorized Stripe LIVE → SMTP → ticket/QR issuance → gate scan → refund/revocation → rollback acceptance. Do not share secrets or personal data.
- **Release state and guardrails:** no email (including completion email), purchase, payment, refund, personal-data approval/sharing, DNS edit, secret access/change, production migration/restore, manual deployment/promotion, feature-flag activation or PR mutation was performed. Keep checkout, sales, staff, operations, finance, gate scanning and recovery OFF pending independent LIVE/DB/identity verification and itemized owner approvals. **Not 100% LIVE / not commercially finalized:** repository CI and commit-associated Vercel status are green; public HTTP/served SHA, authoritative production database/tenant/security and full transactional acceptance remain unverified.

