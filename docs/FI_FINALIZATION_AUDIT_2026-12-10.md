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

# Suivi de l'audit — contrôle du 2026-12-11 (GPT-6)

Ce complément remplace l'état GitHub de la section principale au 10 décembre, mais ne transforme pas les preuves CI en certification LIVE.

- Au démarrage du présent contrôle, `main` = `d8adffedee9c79219776c299ff2ef8a647d57656`; app CI [48819827788](https://github.com/takatakca/festiiceca/actions/runs/48819827788) **SUCCESS**; PostgreSQL guard [48819828027](https://github.com/takatakca/festiiceca/actions/runs/48819828027) **SUCCESS**; GitHub Vercel status **SUCCESS** (intégration uniquement).
- PR [#5](https://github.com/takatakca/festiiceca/pull/5) reste ouverte, draft, `mergeable=true`, `mergeable_state=clean`; head `272f2bd41c3e8d99eede66bdb0c958da7f3484d5`, base `f094c57c1b6725db3f161480c49ea0b507a4f6ad`. App CI `48815085215` et DB `48815085241` SUCCESS; Vercel preview status SUCCESS. Elle appartient à un auteur actif et n'a pas été fusionnée/commentée. Main avait trois commits docs-only au-delà de sa base; aucune mise à jour de sa branche n'a été faite.
- Essais publics répétés : alias `festiiceca.vercel.app` (racine, `/billets`, `/api/health`), `festiice.ca`, `www.festiice.ca`, `festi-ice.ca` health, preview PR #5 et pages Vercel : Web verifier inaccessible. curl a donné exit 6 « Could not resolve host »; une tentative DNS-over-HTTPS à un résolveur public a échoué exit 7 (pas de connexion sortante). Aucun code HTTP, contenu, réponse DNS ou SHA servi obtenu. Ce n'est pas une preuve de panne.
- Recherche Web ciblée : aucun résultat indexé pour l'alias FESTI-ICE; l'absence de résultat n'est pas une preuve d'absence ni de panne.
- Google Drive toujours `DISABLED_BY_ADMIN`, `NOT_AVAILABLE`, `installed=false`; aucun outil Drive disponible. Aucun document Drive n'a été lu ou synchronisé.
- Accès Vercel/Coolify/DB de production toujours bloqué; PostgreSQL cible et backup/restore non prouvés; identité master TAKATAK, tenant, domaine canonique et E2E fournisseurs restent à vérifier.

**Action exacte propriétaire/opérateur :** fournir Viewer/read-only au vrai projet/équipe Vercel FestiIce OU l'UUID applicatif/service Coolify FestiIce avec lecture des ressources PostgreSQL, du ledger migrations et des métadonnées de sauvegarde/restauration; confirmer domaine canonique et ref DB/tenant de production. Ensuite vérifier HTTP/SHA/health, comparer schéma/RLS/grants/backup, valider l'identité TAKATAK et effectuer le parcours Stripe LIVE → SMTP → QR/scan → refund/revocation + rollback avec autorisations itemisées.

Aucun achat, courriel, paiement/refund, DNS, secret, migration/restore, déploiement manuel ni activation de flag n'a été effectué. Les protections commerciales restent OFF.

---

# FESTI-ICE — Audit de finalisation FI-01 à FI-30
Date de vérification : 2026-12-10 (America/Toronto)
Agent : GPT-6
Dépôt : https://github.com/takatakca/festiiceca
Branche : main
HEAD vérifié : c3698639c2a96c90ae8fa69dc78d2d464cd4f909

## Résumé exécutif

L'identité documentaire du produit et le dépôt sont confirmés. Les notes officielles GitHub ont été relues avant de poursuivre. Le dernier commit indépendant de Taktak confirme que l'accès en lecture à Coolify n'est pas disponible et que le service PostgreSQL FESTI-ICE ainsi que ses sauvegardes restent non identifiés. Google Drive demeure indisponible sur le compte Free; la documentation de travail est tenue dans GitHub.

Les deux workflows GitHub Actions sur le HEAD ci-dessus sont terminés avec succès :
- Application : https://github.com/takatakca/festiiceca/actions/runs/48458783024 — SUCCESS.
- PostgreSQL guards : https://github.com/takatakca/festiiceca/actions/runs/48458783137 — SUCCESS.
- Le statut de commit GitHub pour l'intégration Vercel est SUCCESS : https://vercel.com/takatakcas-projects/festiiceca/5tP2Ay5ov2YJ1R7NPyc2XRvAmzkd.
- Cette intégration Vercel n'est pas une preuve indépendante de la version en production ni du fonctionnement public. L'ouverture publique de festi-ice.ca, festiice.ca, festiiceca.lovable.app et de /api/health a échoué dans le vérificateur disponible. Aucun domaine canonique n'est donc certifié.

Aucun changement de code, migration LIVE, paiement, remboursement, activation de feature flag, changement DNS ou déploiement manuel n'a été effectué. Le déclenchement automatique de l'intégration Vercel par les commits documentaires GitHub est constaté; il n'a pas été promu manuellement.

## État FI-01 à FI-30

| Contrôle | Statut | Preuve / limite |
|---|---|---|
| FI-01 — Lire les notes officielles et confirmer l'autorité documentaire | PASS | AGENTS.md, WORKLOG.md, README.md, AGENT_HANDOFF, PROJECT_STATUS, TASK_QUEUE, DEPLOYMENT, PRODUCTION_RELEASE, STAFF_ACCESS_RELEASE et DECISIONS relus sur main. |
| FI-02 — Confirmer produit, dépôt, branche et source de vérité | PASS | README et décisions identifient FESTI-ICE, Havana Resort, Maricourt; dépôt takatakca/festiiceca, branche main. |
| FI-03 — Vérifier HEAD, historique, PR et issues | PASS | HEAD c3698639; historique récent consulté; aucune PR ni issue ouverte. Attention : main est signalée non protégée par l'API GitHub. |
| FI-04 — Cartographier l'architecture | PASS | TanStack Start/Nitro SSR, Supabase JS/Auth/PostgREST RPC, Vercel et Docker/Coolify décrits dans les notes et package.json. |
| FI-05 — Relier exigences et implémentation | BLOCKED | Cartographie exhaustive de chaque exigence et chaque parcours non terminée; dépendances de production non réconciliées. |
| FI-06 — Vérifier dépendances | PASS | package.json lu; TanStack, Supabase JS et Nodemailer présents. Aucun audit complet des advisories runtime effectué dans cette reprise. |
| FI-07 — Lint, types et tests unitaires | PASS | Workflow FESTI-ICE CI #48458783024 SUCCESS sur le HEAD; il s'agit de la CI automatisée, pas d'un essai manuel LIVE. |
| FI-08 — Tests d'intégration et E2E | BLOCKED | Aucun parcours réel Stripe → SMTP → billet QR → scan → remboursement exécuté; aucun test fournisseur LIVE autorisé. |
| FI-09 — Authentification et permissions | BLOCKED | L'identité master TAKATAK et les adhésions produit/tenant ne sont pas vérifiées; Supabase Auth/RPC demeure dans le code. |
| FI-10 — Secrets et audit des dépendances | NOT RUN | Aucun accès aux secrets protégés; aucune inspection/rotation de secret effectuée. |
| FI-11 — Validation des entrées et journalisation | NOT RUN | Pas d'audit complet de toutes les routes, journaux et risques PII durant cette reprise. |
| FI-12 — Parcours utilisateurs | NOT RUN | Aucun test complet navigateur/mobile ou acceptation client. |
| FI-13 — Rôles et autorisations | BLOCKED | Les interlocks fail-closed existent, mais l'identité centrale et les droits tenant ne sont pas prouvés en staging/LIVE. |
| FI-14 — Formulaires | NOT RUN | Revue complète des formulaires et essais d'accessibilité non exécutés. |
| FI-15 — Intégrations externes | BLOCKED | Stripe LIVE, SMTP, Coolify et identité TAKATAK non connectés/vérifiés de bout en bout. |
| FI-16 — Migrations et données | BLOCKED | Le projet Supabase configuré xsozkxcnjmyjjaorkxlx ne correspond pas au projet connecté anyiaszbjsyrxfgjbwdt; aucune cible PostgreSQL Coolify autorisée confirmée. |
| FI-17 — Sauvegarde et restauration | BLOCKED | Ressource PostgreSQL FESTI-ICE et métadonnées d'une sauvegarde/restauration vérifiée non accessibles. |
| FI-18 — Configuration de production | BLOCKED | Variables protégées et domaine canonique non vérifiés; aucun secret consulté. |
| FI-19 — Build reproductible | PASS | La CI application #48458783024 a terminé SUCCESS sur le HEAD; pas de promotion LIVE indépendante. |
| FI-20 — Répétition de migration en staging | BLOCKED | Pas de cible DB staging autorisée identifiée ni de backup vérifié. |
| FI-21 — Déploiement | BLOCKED | Statut GitHub Vercel SUCCESS, mais aucun accès indépendant au déploiement Vercel ni preuve de promotion/instance publique; pas de déploiement manuel. |
| FI-22 — DNS, TLS et disponibilité | BLOCKED | festi-ice.ca, festiice.ca et l'URL Lovable ne sont pas vérifiables via l'accès public disponible; domaine canonique non décidé. |
| FI-23 — Smoke tests publics | BLOCKED | /api/health et parcours publics n'ont pas retourné de preuve accessible dans le vérificateur. |
| FI-24 — Monitoring et rollback | NOT RUN | Pas d'accès aux journaux/alertes de production et aucun exercice de rollback. |
| FI-25 — Traçabilité de release | PASS | HEAD, commit, deux workflows et statut d'intégration Vercel enregistrés; cela ne prouve pas la disponibilité publique. |
| FI-26 — Benchmark concurrentiel | PASS | Revue Lepointdevente.com existante dans docs/COMPETITOR_REVIEW_2026-12-06.md; ne pas la présenter comme audit de parité complet. |
| FI-27 — Registre des risques | PASS | Les risques DB/Auth/tenant/Vercel/DNS/paiement/courriel et les conditions de sécurité sont documentés dans les notes. |
| FI-28 — Notes GitHub | PASS | WORKLOG, PROJECT_STATUS, TASK_QUEUE et AGENT_HANDOFF mis à jour avec cette reprise; Google Drive reste indisponible. |
| FI-29 — Rapport final de production | BLOCKED | Rapport final de lancement impossible tant que les preuves LIVE obligatoires manquent. Ce document est un rapport d'audit partiel, pas un certificat de lancement. |
| FI-30 — Courriel TERMINÉ | BLOCKED | Aucun courriel envoyé : le projet n'est pas vérifié à 100 % et les prérequis d'approbation de Matt pour les actions externes restent applicables. |

## Blocages P0 qui empêchent la certification LIVE

1. Accès Coolify en lecture non disponible. Le dernier WORKLOG de Taktak indique que coolify.takatak.ca est documenté, mais que le service FESTI-ICE et les backups ne sont pas vérifiés.
2. Le code reste couplé à Supabase Auth/PostgREST/RPC. supabase/config.toml cible xsozkxcnjmyjjaorkxlx; le projet connecté précédemment nommé FESTI ICE est anyiaszbjsyrxfgjbwdt et a été signalé vide. Ne pas appliquer de migration à une cible non réconciliée.
3. Le pont d'identité master TAKATAK et l'adhésion active FESTI-ICE au tenant/produit ne sont pas vérifiés.
4. L'API Vercel/équipe et l'accès indépendant à la release ne sont pas disponibles. Le statut GitHub Vercel SUCCESS n'est qu'un signal d'intégration.
5. Le domaine canonique entre festi-ice.ca et festiice.ca n'est pas tranché; HTTPS et /api/health ne sont pas vérifiés.
6. Stripe LIVE, SMTP/TLS, sender, webhook, billet QR, scan et remboursement n'ont pas subi de test E2E réel. L'approbation de Matt par opération reste requise.
7. Les flags de checkout, staff, opérations, finances, scanner et récupération de courriels doivent rester désactivés tant que les conditions de release ne sont pas remplies.

## Suite exécutable, dans l'ordre

1. Obtenir un accès Coolify en lecture seule autorisé, sans demander ni publier de secrets dans le chat; identifier la ressource PostgreSQL, le serveur, le réseau, les migrations installées et les backups avec preuve de restauration.
2. Réconcilier l'architecture Supabase/Auth/PostgREST actuelle avec l'exigence PostgreSQL sur Coolify et le contrat d'identité TAKATAK. Ne créer aucun service facturable et ne toucher aucune base avant preuve de destination et sauvegarde.
3. Obtenir l'autorisation officielle de l'équipe Vercel; vérifier le déploiement du SHA exact, le domaine canonique, TLS, /api/health et le rollback.
4. Vérifier SMTP en mode non-envoi, sans envoyer de courriel test; vérifier Stripe sans transaction; préparer une matrice E2E qui ne sera exécutée qu'après consentement explicite de Matt pour chaque action.
5. Après validation indépendante, exécuter les tests staging, les migrations autorisées et les tests LIVE itemisés, puis seulement envisager les flags.
6. Mettre à jour ce rapport, les notes GitHub et le statut du WORKLOG. Envoyer le courriel « TERMINÉ — Festi Ice » seulement après vérification complète et approbation requise.

## Limites et actions non réalisées

Pas de changement code; pas de migration; pas d'accès ni de copie de secrets; pas de charge Stripe; pas de remboursement; pas de courriel client; pas de changement DNS; pas de déploiement manuel; pas de feature flag activé; pas de création de ressource payante; pas de déclaration 100 % LIVE.

---
Fin de l'audit — statut global : EN COURS / NON FINALISÉ.

---

## Addendum — 2026-12-10 soir (Claude Code), HEAD `db525513a31a2b7ab163056cd96eb9f95f04dd50`

| Contrôle | Nouveau statut | Preuve |
|---|---|---|
| FI-07 / FI-19 | PASS | Local : lint 0 erreur, 35/35 tests, `build:node` OK; CI `48657395095` + `48657395194` SUCCESS au merge. |
| FI-12 — Parcours utilisateurs | PARTIEL | Smoke Chromium desktop 1366 / mobile 390 sur la prod : `/`, `/billets`, `/personnel`, `/operations`, `/operations/reviews` s'affichent, sans débordement horizontal. Pas d'achat possible (voulu). |
| FI-21 — Déploiement | PASS (URL Vercel) | Accès Vercel rétabli; `dpl_Dqc234ZSotffxCqTsr42iLzEnofK` READY production au SHA exact. |
| FI-22 — DNS/TLS | BLOCKED | `festi-ice.ca` NXDOMAIN et disponible à l'achat; `festiice.ca` → IONOS 209.42.24.127 (Apache 403). TLS/HSTS OK sur `festiiceca.vercel.app`. |
| FI-23 — Smoke publics | PASS (URL Vercel) | `/api/health` 200 avec `deploymentSha` = HEAD; API sensibles 503. |
| FI-24 — Monitoring/rollback | PARTIEL | 0 erreur runtime Vercel sur 7 j; rollback candidate `dpl_9PcEBvn2HxTSvr9yRJrVaptKxoBb` identifié (non exercé). |
| FI-25 — Traçabilité | PASS | PR #3, SHAs, runs et déploiements consignés. |
| FI-30 — Courriel TERMINÉ | BLOCKED | Domaine, backend et fournisseurs non prêts : le projet n'est pas 100 % LIVE. |

Statut global : **LIVE vitrine vérifiée sur Vercel; billetterie commerciale NON finalisée.**


## Addendum — 2026-12-10 22:03 UTC, après PR #4 (revue de continuité GPT-6)

**Branche main / HEAD documentaire courant :** `9e01d47c9fe6cb139d232dea20d57ce11f3f46b7`. PR [#4](https://github.com/takatakca/festiiceca/pull/4) fusionnée à 22:02:46 UTC, documentation seulement; elle a actualisé handoff, statut, file et cet audit sur la base des tests LIVE rapportés après PR #3. Le code applicatif testé/déployé reste `db525513a31a2b7ab163056cd96eb9f95f04dd50`.

- CI sur le HEAD documentaire `9e01d47c` : application [48658093714](https://github.com/takatakca/festiiceca/actions/runs/48658093714) **SUCCESS**; PostgreSQL guards [48658093863](https://github.com/takatakca/festiiceca/actions/runs/48658093863) **SUCCESS**.
- Statut de commit GitHub/Vercel sur `9e01d47c` : **success**, cible [FXRn3NsLP8wHyw7eEsNeE1CVDnMM](https://vercel.com/takatakcas-projects/festiiceca/FXRn3NsLP8wHyw7eEsNeE1CVDnMM). C'est le statut de l'intégration liée au commit documentaire; je n'ai pas pu consulter l'inspecteur Vercel ni interroger HTTP moi-même dans cette session.
- Preuve de production consignée par Claude Code dans la PR #4 et son handoff : déploiement Vercel `dpl_Dqc234ZSotffxCqTsr42iLzEnofK` READY production au SHA code `db525513...`; `https://festiiceca.vercel.app/api/health` a renvoyé `ok:true`, service `festiice`, `deploymentSha=db525513...`; smoke Chromium desktop 1366/mobile 390 sur `/`, `/billets`, `/personnel`, `/operations`, `/operations/reviews` sans débordement horizontal; checkout et API personnelles/financières/porte/récupération répondent 503. Je conserve cette preuve comme **rapportée et consignée par l'agent qui a effectué le test**, et non comme un nouveau test HTTP indépendant de cette session (mon navigateur web a renvoyé inaccessible).
- Le même handoff rapporte 0 variable d'environnement Vercel et 0 erreur runtime observée sur 7 jours. Aucune clé Stripe, SMTP ou Supabase n'est donc configurée dans ce projet d'après l'inventaire réalisé par cet agent; cela explique le maintien de la billetterie en mode préparation et des API fermées.
- Domaines, constat rapporté par l'agent : `festi-ice.ca` NXDOMAIN/non enregistré, disponible à l'achat; `festiice.ca` chez IONOS, A `209.42.24.127`, réponse Apache 403 et non dirigé vers Vercel; seul `festiiceca.vercel.app` attaché au projet. Aucune dépense ni modification DNS faite.
- Backend toujours bloqué : projet Supabase accessible `anyiaszbjsyrxfgjbwdt` sans tables ni migrations; référence `xsozkxcnjmyjjaorkxlx` du dépôt absente des projets accessibles; inventaire Coolify PostgreSQL et sauvegardes non accessible, Coolify renvoyant vers login.
- Google Drive : recherche du plugin effectuée; Google Drive ressort `DISABLED_BY_ADMIN` et `NOT_AVAILABLE`. Le lien du document de continuité Drive figure dans WORKLOG mais son contenu n'a pas pu être lu ou modifié ici.
- Statut global inchangé : **site vitrine Vercel signalé LIVE et smoke-vérifié par Claude Code; billetterie commerciale et intégration backend NON FINALISÉES**. Les FI-05, FI-08 à FI-10, FI-13 à FI-18, FI-20, FI-22 (domaine .ca), FI-24 (rollback non exercé), FI-29 et FI-30 restent bloqués/partiels/not run selon leurs preuves. Aucun test E2E Stripe→SMTP→QR→scan→refund, aucune restauration ni rollback ne sont attestés.

Aucun paiement, refund, courriel externe, achat de domaine, changement DNS, migration LIVE, ajout de variable/secrets, activation de flag ou déploiement manuel n'a été effectué. Les flags restent OFF. **Aucun courriel « TERMINÉ — FestiIce » : FI-30 reste BLOCKED.**



## Addendum — Gmail / troisième projet Supabase et sécurité historique (2026-12-10)

- Gmail contient deux avis de sécurité Supabase pour le projet slug `festiiceca`, ref `cltpzjyzynvbohhfuayt`: 15-09-2026 et 22-09-2026. Ils signalent une table publiquement accessible sans RLS, code `rls_disabled_in_public`, pour les snapshots datés respectivement du 13 et du 19 septembre. Un courriel Supabase du 25-09-2026 avertit de la mise en pause; la confirmation arrive le 26-09-2026.
- La recherche Gmail ciblée sur le project ref et le code RLS a retourné ces deux alertes et aucun avis de correction. Cette absence dans une seule boîte ne prouve pas que le défaut est encore présent; la table et la résolution restent à vérifier avec l'owner. Le projet était déclaré en pause le 26-09-2026.
- Trois refs Supabase ne doivent pas être confondues : `xsozkxcnjmyjjaorkxlx` (seul ref de `supabase/config.toml`); `anyiaszbjsyrxfgjbwdt` (projet accessible auparavant et rapporté vide); `cltpzjyzynvbohhfuayt` (projet Gmail `festiiceca`, en pause, alerte RLS historique). Backend LIVE toujours **BLOCKED**.
- Supabase Project Pausing, mis à jour le 22-09-2026, indique aujourd'hui une fenêtre de reprise d'un an; sur Free, la base doit faire 1 Go ou moins, sinon transfert Pro requis. Le courriel de pause contient une mention de 90 jours, incohérente avec la page actuelle; confirmer la durée exacte dans le dashboard/support. Si la règle actuelle s'applique, pause du 26-09-2026 → fenêtre d'environ un an. Sources : https://supabase.com/docs/guides/platform/free-project-pausing et https://supabase.com/docs/guides/platform/project-transfer/pause-project.
- Aucune réactivation, export, transfert, migration, RLS change, upgrade/achat, changement DNS ou configuration Vercel n'a été fait. Ne pas connecter une base au site avant propriété/tenant, RLS, taille, schéma et backup vérifiés.



## Addendum de contrôle — 2026-12-10 18:30 EST (reprise GPT-6.2)

**HEAD documentaire inspecté :** `f143768184723bfe751ec8dadc48499822cf0393`; code applicatif inchangé depuis `db525513a31a2b7ab163056cd96eb9f95f04dd50` selon la comparaison GitHub (10 commits intermédiaires, tous fichiers modifiés dans `WORKLOG.md` et `docs/*.md` uniquement). Prise de tâche worklog `87cdd011e62e98de3fb33969bed8b959e1e4a28f` docs only.

| Gate | Statut actuel | Evidence / caveat |
|---|---|---|
| CI application / DB | PASS | App `48664080937` SUCCESS; PostgreSQL `48664080900` SUCCESS au HEAD `f143768184723bfe751ec8dadc48499822cf0393`. |
| Vercel integration | PASS (status only) | GitHub combined status success, target `9LjtKAK7YQCeZzvQjQchA831JDLQ`. Ne donne pas la réponse HTTP ni le deployment SHA réellement servi. |
| Public health / pages | BLOCKED: verification environment DNS | Web open inaccessible; curl `Could not resolve host` sur `festiiceca.vercel.app`, `festi-ice.ca`, `festiice.ca`. Ne prouve pas une panne publique. Dernière preuve publique rapportée par Claude Code : health au code SHA `db525513a31a2b7ab163056cd96eb9f95f04dd50`. |
| Supabase project authority | BLOCKED | Trois refs distinctes : `xsozkxcnjmyjjaorkxlx`, `anyiaszbjsyrxfgjbwdt`, `cltpzjyzynvbohhfuayt`. Aucune désignée par le propriétaire comme backend de production dans les éléments consultés. |
| RLS/security history | BLOCKED: current state unknown | Gmail du 15/09 (snapshot 13/09) et du 22/09 (snapshot 19/09) signale `rls_disabled_in_public` sur `cltp...`; email ne nomme pas la table; aucune preuve ultérieure de correction trouvée. |
| Restore eligibility | BLOCKED | Projet `cltp...` annoncé en pause le 26/09; Supabase docs actuelles : 1 an, Free DB ≤1 Go, au-delà transfert Pro. Taille, backup, RLS actuel non lus dans dashboard. |
| Drive notes | NOT AVAILABLE | Plugin Google Drive `DISABLED_BY_ADMIN / NOT_AVAILABLE`. |
| FI-30 email | BLOCKED | Les gates production/backend/domaine/fournisseurs ne passent pas. Aucun email de clôture. |

À faire avant tout usage de `cltp...` : confirmer propriété/organisation/tenant et statut du projet; contrôler la restauration et la taille; examiner la table exacte et les grants; activer RLS puis policies minimales et tests de refus/autorisation; vérifier les GRANT explicites des nouvelles tables publiques depuis le 30/10/2026. Aucun changement de base dans ce contrôle.

Statut global : **vitrine Vercel précédemment attestée LIVE, non revalidée HTTP dans cette session; CI GREEN; commercial LIVE NON FINALISÉ.**



## Addendum — migration baseline read for RLS reconciliation (2026-12-10 18:45 EST)

- Git tree scan: 15 SQL migration files in `supabase/migrations/`.
- Static review: the two initial schema migrations create 16 core + 8 ticketing tables. All 24 enable RLS; 31 + 11 = 42 policies are defined. Core policies partly rely on legacy local `user_roles`, not the central TAKATAK tenant bridge.
- Later tables `slot_operational_audit`, `financial_event_reviews` and `ticket_email_outbound_authorizations` all enable RLS and revoke all client/public access; only specified `service_role` grants remain. `operator_slot_attendance` is a service-only function. Sensitive RPCs also receive explicit EXECUTE revokes/grants.
- This baseline cannot be attributed to `cltp...` or `anyias...` without a read of their applied migration history. The RLS alerts in Gmail after the first schema migrations may indicate another table, schema drift or migrations not applied to that project. The alert email provides no table name; live finding is unresolved.
- Next safe read-only reconciliation: compare `supabase_migrations.schema_migrations`; inventory all exposed tables, RLS state, policies/grants, functions and execute privileges; find the precise RLS finding; then stage allow/deny tests for anon/authenticated and tenant isolation. No DDL LIVE now.
- No project resume, migration, secret, payment, purchase, DNS, flag, refund or external email occurred.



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

## Addendum — 2026-12-11 read-only production proof recheck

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

## Addendum — 2026-12-11 latest main and public proof checkpoint

- Exact current `main` HEAD at recheck: `e7ba44a09120a447096af357cf815d128de7a992`, commit message `docs(festiice): record latest read-only LIVE verification`, parent `f8d4dabf8f3e86ddf9e9dcd00e97c08a9906ec05`. The commit itself changes only the four documentation paths named in this addendum; a fresh `refs/heads/main` read immediately before this notes update confirmed this exact base.
- **Main CI: PASS on this exact SHA.** Application CI [48836121938](https://github.com/takatakca/festiiceca/actions/runs/48836121938) and PostgreSQL guard [48836121874](https://github.com/takatakca/festiiceca/actions/runs/48836121874) completed with conclusion `success` on push for `e7ba44a09120a447096af357cf815d128de7a992`. These validate repository build/test workflows and isolated PostgreSQL fixtures, not the production database or tenant.
- **Main Vercel integration: SUCCESS on this exact SHA.** The commit status is `success`, context `Vercel`, description `Deployment has completed`, target [kYhGWmpbVuAB8DamGK4xSQthRv89](https://vercel.com/takatakcas-projects/festiiceca/kYhGWmpbVuAB8DamGK4xSQthRv89), updated `2026-12-11T17:26:08Z`. It confirms the GitHub integration status only; it does not independently identify the production deployment's served SHA or prove its public HTTP response.
- **PR #5:** remains the only open PR, `open / draft / unmerged`, head `272f2bd41c3e8d99eede66bdb0c958da7f3484d5`, base `f094c57c1b6725db3f161480c49ea0b507a4f6ad`, latest `mergeable=true`. App CI [48815085215](https://github.com/takatakca/festiiceca/actions/runs/48815085215) and DB guard [48815085241](https://github.com/takatakca/festiiceca/actions/runs/48815085241) are SUCCESS; Vercel [7GFN99kp6D6wSX9rgSN7pdAHRY42](https://vercel.com/takatakcas-projects/festiiceca/7GFN99kp6D6wSX9rgSN7pdAHRY42) is its PR preview, not proof of production. Compare `PR head ... main` reports `main` 25 commits ahead and PR head 3 commits ahead (diverged); the main-only diff remains confined to these four documentation files. PR #5 owns `WORKLOG.md`, package/lock files, favicon, security headers, routes, server and tests. Leave its branch, status, code and `WORKLOG.md` untouched; no merge, rebase, cherry-pick or review mutation.
- **Public LIVE checks (read-only, repeated):** curl GET attempts to `https://festiiceca.vercel.app/api/health`, `https://festiiceca.vercel.app/`, `https://festiiceca.vercel.app/billets`, `https://festiice.ca/api/health`, `https://festi-ice.ca/api/health`, and `https://www.festiice.ca/api/health` all failed with exit 6, `Could not resolve host`. Web verifier attempts for each public URL and the current Vercel deployment target are inaccessible. No DNS answer, HTTP status/body, health JSON, or served `deploymentSha` was obtained. This does not establish that the site is down; it means external production behavior cannot be certified from this verification path.
- **Provider status context:** Vercel's public status page currently reports `All Systems Operational`, including DNS, CDN, Functions, and YUL1, and reports no incident on Dec 11, 2026 ([status page](https://vercel.statuspage.io/)). This excludes a declared broad provider incident at check time; it does not validate the FESTI-ICE project or its domains.
- **Provider access:** Vercel and Supabase appear as `ENABLED / AVAILABLE` in the plugin directory but are `installed=false`; no Vercel or Supabase provider-native tools are exposed in this session. Google Drive remains `DISABLED_BY_ADMIN / NOT_AVAILABLE / installed=false`; no Drive tools/actions are exposed and no Drive content was read, edited or synced. **This checkpoint is GitHub-only and is not synced to Drive.**
- **Exact owner/operator blocker and next action:** grant the connected account Viewer/read-only access on authoritative Vercel team `takatakcas-projects` and project `festiiceca` (project ID `prj_qGUb3ABR8oP4OwPGUce9LF9soMAp`) for deployment/domain metadata, runtime logs and non-secret environment metadata; OR provide authoritative Coolify FestiIce app/service UUID, PostgreSQL resource ID, and read-only migration inventory/schema/table/RLS/policy/grant and backup/restore metadata. Owner must explicitly identify the canonical public domain (`festiice.ca`, `festi-ice.ca`, and any `www` alias) and authoritative production database/project/tenant. Once provided, independently retrieve the production deployment SHA and public `/api/health`, reconcile production migration/RLS/grant/backup state, verify TAKATAK master identity and the `festiice` tenant entitlement, then carry out only separately item-authorized Stripe LIVE, SMTP, ticket/QR issuance, gate scan, refund/revocation and rollback acceptance. Do not share secrets or personal data.
- **Guardrails and release decision:** no email (including completion email), purchase, payment, refund, personal-data approval/sharing, DNS change, secret access/change, production migration/restore, manual deployment/promotion, feature-flag activation or PR mutation was performed. Keep checkout, ticket sales, staff, operations, finance, gate scanning and recovery OFF pending the proof and explicit approvals. **Not 100% LIVE / not commercially finalized:** current main CI and Vercel integration pass, but public health, production served SHA, authoritative production DB/tenant/security, and full transactional lifecycle remain unverified.

