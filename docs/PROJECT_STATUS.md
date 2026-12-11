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

## Fresh continuation — 2026-12-11 11:48 EST (read-only)

**Main HEAD immediately before documentation repair:** `7eccbb2fb4b0bb2dc0b43b769473b3e2967e6a27`. Main app CI [48828726530](https://github.com/takatakca/festiiceca/actions/runs/48828726530) **SUCCESS**, PostgreSQL CI [48828726442](https://github.com/takatakca/festiiceca/actions/runs/48828726442) **SUCCESS**, GitHub Vercel context **SUCCESS** at [integration target](https://vercel.com/takatakcas-projects/festiiceca/HcsPcceWXnr2f4hhhLQqGpQKD8QJ).

- One open PR: #5, draft, unmerged, active author. Its CI and preview status are green, but it owns `WORKLOG.md`; no merge/rebase/review/branch changes made.
- Production `festiiceca.vercel.app` root, `/billets`, `/api/health` plus .ca health routes and the PR preview health all fail direct verification: curl exit 6 / HTTP 000, unresolved host; web verifier inaccessible. No HTTP status/body/DNS result/`deploymentSha`. Do not infer site outage.
- Vercel official status showed All Systems Operational and no incident on Dec 11 at check time; this only rules out a declared broad incident, not project-specific availability.
- Google Drive status remains `DISABLED_BY_ADMIN`, `NOT_AVAILABLE`, `installed=false`; no Drive tools, not read/written/synced.
- Exact owner action: grant Vercel Viewer/read-only to the actual project/team for deployment/domain/runtime-log/non-secret env metadata **or** provide the authoritative Coolify application/service UUID and PostgreSQL resource ID with read-only migration/RLS/policy/grant/backup metadata. Confirm canonical domain + production DB reference/tenant. Then inspect served SHA/health, reconcile DB and backup, validate TAKATAK tenant identity and complete authorized provider E2E/rollback.
- No personal data approved/shared, purchase, payment, refund, DNS, secret, restore, migration, deployment promotion, flag change or email. Checkout/staff/operations/finance/gate/recovery OFF. **Not 100% LIVE.**

This checkpoint is prepended while preserving the full prior status below.

---

## Fresh read-only checkpoint — 2026-12-11 (after 10:56 EST pass)

**Current branch/HEAD before this note:** `main` = `d8adffedee9c79219776c299ff2ef8a647d57656`; GitHub reports branch protection `protected=false`. No non-doc application change was made to main in this continuation.

- Main application CI: [48819827788](https://github.com/takatakca/festiiceca/actions/runs/48819827788) **SUCCESS** on `d8adffed`.
- Main PostgreSQL guard CI: [48819828027](https://github.com/takatakca/festiiceca/actions/runs/48819828027) **SUCCESS** on `d8adffed`. This is isolated fixture coverage, not production database proof.
- Main GitHub Vercel commit status: **SUCCESS**, target [Vercel integration](https://vercel.com/takatakcas-projects/festiiceca/CvaF8cweGwta75PAsGWR7Rh7Hwvo). Direct Vercel page access did not succeed; no deployment metadata or served SHA was independently read.
- Exactly one open PR: [#5 — LIVE verification 2026-12-11](https://github.com/takatakca/festiiceca/pull/5), still **draft/open**, head `272f2bd41c3e8d99eede66bdb0c958da7f3484d5`, base `f094c57c1b6725db3f161480c49ea0b507a4f6ad`, `mergeable=true`, merge state `clean`, no reviews or comments returned. PR app CI [48815085215](https://github.com/takatakca/festiiceca/actions/runs/48815085215) and DB CI [48815085241](https://github.com/takatakca/festiiceca/actions/runs/48815085241) both **SUCCESS**; PR Vercel commit status **SUCCESS** at [preview integration](https://vercel.com/takatakcas-projects/festiiceca/7GFN99kp6D6wSX9rgSN7pdAHRY42). This is PR preview/integration, not proof of production.
- PR #5 branch is still based on `f094c57c`; main is ahead by three commits, and GitHub compare shows the three commits change only `docs/AGENT_HANDOFF.md`, `docs/PROJECT_STATUS.md`, and `docs/TASK_QUEUE.md`. PR #5 also edits `WORKLOG.md`; leave that file and the active draft branch to its author. No merge/rebase/cherry-pick or review action taken.
- Public read-only retries: `curl` returned exit 6 / `Could not resolve host` for `festiiceca.vercel.app` root, `/billets`, `/api/health`, plus `festiice.ca`, `www.festiice.ca` and `festi-ice.ca` `/api/health`. Web verifier cannot open those URLs or the Vercel deployment and PR preview pages. An additional DNS-over-HTTPS retry could not connect to the resolver (curl exit 7) because outbound network from this runtime is unavailable. No HTTP status, body, DNS answer or `deploymentSha` obtained. This is a limitation of available verification paths, **not proof of site outage**.
- Public search for the Festi-Ice hostname returned no indexed result for the target app; search absence is not proof of non-existence or outage. Public Havana Resort results are not proof of the FESTI-ICE app.
- Google Drive directory rechecked: `DISABLED_BY_ADMIN`, `NOT_AVAILABLE`, `installed=false`; no Drive actions exposed. No Drive file read, write or sync occurred. This status is explicitly **not synced to Drive**.

**Owner/operator blocker — exact next action:** (1) grant Viewer/read-only access to the actual Festi-Ice Vercel team/project **or** provide the authoritative Coolify Festi-Ice application/service UUID plus read-only PostgreSQL resource, migration inventory and backup/restore metadata; (2) explicitly confirm the canonical public domain and authoritative production DB reference/tenant; (3) after access, obtain the actual deployed SHA and live `/api/health` response, compare DB migrations/RLS/grants/policies and verified backup, validate TAKATAK product/tenant identity, then complete authorized Stripe LIVE → SMTP → QR issuance/scan → refund/revocation and rollback acceptance. Credentials must stay in protected provider interfaces, never chat.

**Restrictions / current safety state:** no PR merge, branch update, code change on main, secret read/write, DNS change, purchase, payment/refund, email, production restore/migration, manual deployment, or feature flag activation. Keep checkout, staff, operations, finance, gate scanning and recovery OFF. No completion email.

---


## Recheck — 2026-12-11 09:37 EST

**Starting HEAD:** `ec51690b8c711553b20b602a102f525e24dc7030` (before this documentation-only note). No open PRs. Application CI `48727597987` **SUCCESS**; PostgreSQL guards `48727597899` **SUCCESS**; GitHub Vercel integration status **SUCCESS** ([deployment](https://vercel.com/takatakcas-projects/festiiceca/9Cy7E3Jtf4TwJQYWF31njyymAP4X)). The integration status is not an independent public HTTP or served-SHA proof.

Public GET retry: `/api/health`, `/`, and `/billets` on `https://festiiceca.vercel.app` failed with curl exit 6 (`Could not resolve host`); the web verifier also cannot access them. `.ca` health endpoints are likewise inaccessible to the verifier. This does not prove outage; public health body and production SHA remain unverified.

Google Drive current status is `DISABLED_BY_ADMIN` / `NOT_AVAILABLE` / not installed; no Drive actions are exposed. No Drive note has been read or synced. No purchase, payment, DNS, DB restore/migration, secret, commercial flag, or email was changed.

**Blocked — exact owner action:** grant Viewer/read-only access to the actual FestiIce Vercel project/team OR supply the authoritative Coolify app/service UUID and PostgreSQL resource + backup metadata access, and confirm canonical domain + production DB ref. Then run exact-SHA/public-health verification, DB migration/RLS/backup comparison and approved provider E2E/rollback. Leave commercial flags OFF.
## Addendum — inventaire du schéma SQL attendu par le dépôt (lecture seule, 2026-12-10 18:45 EST)

L'arbre GitHub contient **15 fichiers SQL de migration**. Lecture statique des fichiers (aucune connexion à une base et aucune migration exécutée) :

- Migration initiale `20260903150800_...` : 16 tables `public` créées; chacune reçoit `ENABLE ROW LEVEL SECURITY`; 31 politiques sont définies. Les grants sont explicites selon la table/role.
- Migration `20260907133044_...` : 8 tables billetterie (`ticket_types`, `event_dates`, `time_slots`, `holds`, `orders`, `order_items`, `tickets`, `payments`); RLS activé sur les 8; 11 policies; les tables de réservation/paiement sont pour l'essentiel réservées au `service_role`, avec certaines lectures staff/anon strictement délimitées.
- Tables ajoutées après le changement Supabase du 30-10-2026 : `slot_operational_audit` (2026-10-16), `financial_event_reviews` (2026-10-16), et `ticket_email_outbound_authorizations` (2026-12-05). Pour ces trois tables, les migrations activent RLS, révoquent les accès de `PUBLIC`/`anon`/`authenticated` et donnent uniquement les grants explicitement nécessaires au `service_role`; la dernière n'accorde pas INSERT directement.
- `operator_slot_attendance` (2026-12-06) est une fonction et non une table; son exécution est révoquée à `PUBLIC`/`anon`/`authenticated`, puis accordée à `service_role`.
- Les migrations RPC `20261005120000`, `20261014190000` et suivantes révoquent aussi l'exécution publique/client de fonctions sensibles et accordent les opérations nécessaires à `service_role`.

**Conséquence pour le finding historique de `cltp...` :** toutes les tables applicatives définies dans les deux migrations de base du dépôt (24 au total) reçoivent RLS dans le schéma source et des policies (42 au total). Le finding `rls_disabled_in_public` reçu par Gmail après ces dates pourrait donc désigner une table supplémentaire/non suivie, une dérive ou une migration non appliquée à ce projet, ou une autre cible; les courriels ne nomment pas la table. Ce rapprochement n'identifie pas l'objet et **ne prouve pas** que le projet `cltp...` a reçu ces migrations. Il faut lire `supabase_migrations.schema_migrations`, inventorier chaque table exposée, vérifier le flag RLS/grants/policies et relancer Security Advisor sur la véritable cible, seulement après l'accès owner et la sauvegarde. Les policies initiales reposent en partie sur les rôles locaux `user_roles`; elles ne prouvent pas le pont d'identité ni l'isolation tenant TAKATAK.

Le CI PostgreSQL exécute ces migrations sur des fixtures jetables; cela valide le comportement de ces fixtures, pas la présence des migrations ou le statut RLS dans un des trois projets Supabase. Aucun accès de base ni changement SQL LIVE n'a eu lieu.

## Checkpoint de reprise — 2026-12-10 18:30 EST

- HEAD documentaire contrôlé : `f143768184723bfe751ec8dadc48499822cf0393`; le commit de prise de tâche `87cdd011e62e98de3fb33969bed8b959e1e4a28f` concerne le worklog seulement. La comparaison de `db525513a31a2b7ab163056cd96eb9f95f04dd50` à `f143768184723bfe751ec8dadc48499822cf0393` montre uniquement des modifications de documentation depuis le dernier SHA de code.
- App CI [48664080937](https://github.com/takatakca/festiiceca/actions/runs/48664080937) **SUCCESS**, DB [48664080900](https://github.com/takatakca/festiiceca/actions/runs/48664080900) **SUCCESS**, statut GitHub Vercel **success**.
- Re-test public de `https://festiiceca.vercel.app/api/health`, racine et billets : échec DNS dans l'environnement de contrôle (`Could not resolve host`); mêmes échecs sur les deux domaines .ca. Ce n'est pas une preuve de panne, mais le corps health et SHA de production ne sont pas revalidés. Dernière preuve consignée par Claude Code : déploiement `dpl_Dqc234ZSotffxCqTsr42iLzEnofK` / code SHA `db525513a31a2b7ab163056cd96eb9f95f04dd50`.
- Réconciliation Supabase : `xsozkxcnjmyjjaorkxlx` (config source), `anyiaszbjsyrxfgjbwdt` (projet anciennement connecté rapporté vide), `cltpzjyzynvbohhfuayt` (projet Gmail `festiiceca`, pause au 26-09-2026, RLS alertes 15/22-09) demeurent distincts. Aucun backend LIVE autorisé n'est désigné. L'état RLS actuel du projet `cltp...` est inconnu.
- La documentation Supabase actuelle : restauration Free jusqu'à un an; base ≤1 Go pour reprise Free, au-delà transfert Pro; le courriel ancien mentionne 90 jours. Aucune reprise/transfert effectuée.
- Google Drive est `DISABLED_BY_ADMIN / NOT_AVAILABLE`; notes Drive non synchronisées. Voir le nouvel addendum dans `docs/AGENT_HANDOFF.md`.
- **État : CI verte; vitrine LIVE historiquement rapportée, pas revalidée HTTP dans cette session; ventes et fonctionnalités commerciales NON LIVE.** Aucune migration, secret, paiement, refund, achat, DNS, déploiement manuel ou flag modifié.

## Backend — nouvelle piste Supabase provenant de Gmail (à ne pas activer)

Un projet supplémentaire `festiiceca` / `cltpzjyzynvbohhfuayt` est documenté dans la boîte Gmail connectée : avis de pause du 25-09-2026, confirmation de pause du 26-09-2026. Deux avertissements Supabase (15 et 22-09-2026) signalaient une table publique sans RLS (`rls_disabled_in_public`) avant la pause; aucune résolution n'a été trouvée dans la recherche Gmail ciblée. Le dépôt vise `xsozkxcnjmyjjaorkxlx`; un autre projet accessible `anyiaszbjsyrxfgjbwdt` avait été décrit comme vide. **Trois refs, aucune cible de production autorisée établie.** Audit RLS et propriété/tenant obligatoires avant restauration ou migration.

La politique Supabase actuelle (doc mise à jour 22-09-2026) indique une fenêtre de restauration d'un an, alors que le courriel de pause mentionne 90 jours; confirmation dans le dashboard/support requise. Sur Free, reprise seulement si DB ≤1 Go; au-delà transfert vers Pro requis. Aucune dépense ni reprise effectuée.

# Release checkpoint — 2026-12-10 soir (Claude Code)

**État : application LIVE et vérifiée sur `https://festiiceca.vercel.app` au SHA `db525513a31a2b7ab163056cd96eb9f95f04dd50` — PAS 100 % LIVE commercial.** Le site public (accueil, billets en mode préparation, pages personnel en état fermé) fonctionne; ventes, personnel, scan, finances et récupération restent fermés (API 503) faute de backend, fournisseurs et domaine.

- Vercel accessible : prod `dpl_Dqc234ZSotffxCqTsr42iLzEnofK` READY, 0 erreur runtime (7 j), 0 variable d'environnement, seul domaine `festiiceca.vercel.app`.
- Défaut corrigé et déployé : crash de `/operations` et `/operations/reviews` (PR #3).
- Domaine : `festi-ice.ca` non enregistré (à acheter ou abandonner); `festiice.ca` chez IONOS, non pointé vers Vercel.
- Backend/identité/Stripe/SMTP/QR : inchangés, bloquants. Détails : `docs/AGENT_HANDOFF.md` (section 2026-12-10 soir).

---
# Release checkpoint — 2026-12-10 (GPT-6)

**Latest audit:** [FI-01–FI-30](FI_FINALIZATION_AUDIT_2026-12-10.md). Current audited source HEAD before this documentation update: `c3698639c2a96c90ae8fa69dc78d2d464cd4f909`. App CI `48458783024` SUCCESS; PostgreSQL guard CI `48458783137` SUCCESS. GitHub commit integration reports Vercel SUCCESS, but this is not independent proof of public production or the approved .ca hostname.

**State: NOT 100% LIVE.** Official GitHub docs re-read. Coolify PostgreSQL service and verified backup inaccessible/unidentified; current code still depends on Supabase Auth/PostgREST and source project ref `xsozkxcnjmyjjaorkxlx` does not match the previously connected empty project `anyiaszbjsyrxfgjbwdt`; TAKATAK central identity and product/tenant membership unverified; canonical domain (.ca spelling) and HTTPS /api/health unverified; Stripe LIVE → SMTP → QR → scan → refund E2E not performed. Drive unavailable on Free plan; GitHub remains the handoff source.

No application code, migration, secret, feature flag, DNS, payment, refund, manual deployment, or external email changed. Keep all sales/staff/finance/scanning/recovery flags OFF. Full release requires authorized read-only Coolify/Vercel/backend access, verified backup/restore, identity/tenant contract, canonical domain, approved provider tests and rollback evidence. No completion email until all release gates and Matt's item-specific approvals are satisfied.

---
## Release correction and operations counters — 2026-12-06

**Latest verified repository state:** PR #2 was **merged on 2026-12-06 at 13:13 UTC** (merge SHA `c989f96164eac29b83d52a70ba266da9e09cadb8`) and npm/Bun locks subsequently synchronized at `e85a501db1f3d64ab84e0ed89fb77c72bc2534bc`. Older handoff text saying "PR #2 is open" is historical and superseded by this section.

**Delivered independent improvement:** read-only, privacy-preserving admission totals for staff operations, inspired by a *single verified competitor*, Lepointdevente.com. Implementation SHA `56c0146f079eadc0511f714772d552b0a40d9c1c`. GitHub Actions app `47667355304` **SUCCESS**, database `47667355343` **SUCCESS**. GitHub Vercel integration status also reports **SUCCESS** for this code SHA, but no independent authorized Vercel API or public domain HTTP proof. See `docs/COMPETITOR_REVIEW_2026-12-06.md`.

**Production blockers unchanged:** the approved Coolify PostgreSQL LIVE deployment and restored database have not been identified, current app still requires Supabase Auth/PostgREST, TAKATAK identity and tenant rights are unverified, `.ca` HTTPS has not been confirmed, live Stripe/SMTP/QR/refund have not been exercised with item-by-item Matt consent. New SQL `20261206110000_operator_attendance_summary.sql` remains unapplied to LIVE. The service must not claim "100% complete", paid sales enabled or attendance metrics online merely from CI.

**No external customer communications, payments, refund, migration, hosting purchase, or feature-flag enablement occurred in this work.**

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

## 2026-12-05 — Staff access safety checkpoint (verified)

- GitHub default/publishing branch `main` was `91dd2c8b38af40392c5369f9e5ff93aee3f39461` at resumed inspection; four other branches remain untouched. No open PRs or issues. Prior app `40740237602` and Postgres `40740237791` were successful.
- **Pushed commits this session:** `8259db4fc15ec23cf59059b22f64bdb7e241c9c2` (WORKLOG claim), `fb7585f52855782708f6925dc317063d9f9ce272` (fail-closed staff routes), `2f838f7820ba2ca4b49a155dd2f49beb38b5caa5` (operator UI errors); this documentation commit follows them.
- **Confirmed CI at `2f838f78`:** app `47593802053` SUCCESS and PostgreSQL guard suite `47593801875` SUCCESS, including Node unit tests, lint, SSR HTTP fail-closed smoke and Vercel build output.
- Staff server API access now has an additional opt-in interlock `FESTIICE_STAFF_ACCESS_ENABLED=true`, and granular flags for operating writes, finance reads/writes and gate scans. All **default to disabled**; independently enforced JWT, local role and SQL RPC checks remain necessary. These flags **do not implement TAKATAK central identity, tenant-scoped membership or consent**; they must never be activated based on local roles alone.
- Finance and operations UI now explain 503 access restriction rather than silently implying live access.
- Supabase connector read-only inspection: connected healthy project `anyiaszbjsyrxfgjbwdt` named “FESTI ICE” has `[]` public tables and `[]` migrations. Repo `supabase/config.toml` refers to a different project `xsozkxcnjmyjjaorkxlx`, which was not among five currently accessible projects. **No migrations were executed** and no new paid project was created.
- Vercel connector returned 403 **team authorization required** for `takatakcas-projects`. A time-limited official reauthorization link was generated for the owner. The current deployed SHA and public HTTPS were **not** reconfirmed. Web check was inaccessible; direct HTTP requests failed DNS resolution in this runtime. Last previously verified Vercel READY was `dpl_Ex7zuABDkkocV35An5qMo6n3x8uv` matching `91dd2c8b`, not the new commits.
- Drive note: https://docs.google.com/document/d/1adqsb88_NGVUja-YCtEnE-f-rjxMabo2AeRp8zLvwsU/edit ; update it after this GitHub documentation push.
- **Payments, finance writes, staff reads/scans and email recovery stay disabled** until all dependencies and central TAKATAK membership are independently tested.

## 2026-10-28 — Stripe: ambiguous session creation is not a safe release condition

- GitHub pushed `147c498b1b8c53376dbb08ac072d745e68356264` (WORKLOG claim), `8bd6e0b4cba5e7856e138cd6e6d457e70ce30806` (compensation code/tests).
- `src/lib/checkout.server.ts`: a potentially completed Stripe Checkout creation can lose its HTTP response. The server **keeps** the existing 45-min hold if creation was attempted but the session outcome is unknown; it does NOT release capacity speculatively. When a session ID is known, the server expires the exact Stripe session and verifies returned `status=expired` and matching `id` before calling service-only `cancel_checkout_order`.
- `src/lib/checkout-compensation.ts` and `tests/checkout-compensation.test.ts`: deterministic regression tests for pre-attempt cancellation, uncertain response, verified expiration, wrong session and wrong status.
- CI `40739976622` (application Node tests, lint, builds/SSR) and `40739977433` (isolated PostgreSQL) **SUCCESS** at `8bd6e0b4cba5e7856e138cd6e6d457e70ce30806`.
- Vercel `dpl_7KxRRbqgrjLHJ8ykm7CKgcpAhBMa` production-target **READY** at the same SHA `8bd6e0b4cba5e7856e138cd6e6d457e70ce30806`. Not proof of a public `.ca` website or real payment test.
- Earlier handoff `3d969875` and Drive handoff: https://docs.google.com/document/d/1adqsb88_NGVUja-YCtEnE-f-rjxMabo2AeRp8zLvwsU/edit . Note the final documentation SHA is later; the next agent should resolve it from the current `main`.
- No live Supabase changes, no Stripe charges, no customer data, no new domain or deployment override, no recurring job enabled. Sales and financial admin writes remain OFF.

## 2026-10-28 — Reprise vérifiée (GPT-6)

- **GitHub:** `takatakca/festiiceca`, `main`. SHA de départ `0acf57c24cf0a298be52ce5c0c1960a79bd3a37a`; aucun PR/issue ouvert; branches préservées `claude/revoke-anon-ticketing-rpc`, `copilot/fix-code-and-errors`, `docs/git-workflow-owner-main`, `seo-legal-kit`.
- **Commits effectivement poussés:** `58939dbb8eaede912c8d2a4f860223382ba8db67` (claim WORKLOG); `dbfa31344dcd4dc312175f2d061b42a74467a0bd` (récupération bornée de courriels); commit documentaire actuel à lire via le SHA HEAD de `main`. Jamais de force-push.
- **Tests du code `dbfa3134` :** GitHub Actions `40739247114` (app, tests Node, lint, SSR/Vercel) **SUCCESS**; `40739246902` (PostgreSQL) **SUCCESS**.
- **Vercel:** `dpl_Hs4nMusEPqa6vvuS7UvDPdCNrQtp` = **READY** sur cible `production` pour le même SHA `dbfa31344dcd4dc312175f2d061b42a74467a0bd`; c'est une confirmation du build/déploiement cible, PAS de disponibilité publique. Le projet Vercel indique `live:false`; seul `festiiceca.vercel.app` est configuré/vérifié, pas de domaine officiel `.ca`. Contrôle HTTPS public du site final non confirmé.
- **Google Drive:** aucune ancienne note *technique* FESTI-ICE trouvée parmi les fichiers accessibles; les résultats FESTI ICE correspondaient principalement à des registres vidéo Havana. Nouvelle relève créée et relue : https://docs.google.com/document/d/1adqsb88_NGVUja-YCtEnE-f-rjxMabo2AeRp8zLvwsU/edit. Ne pas écraser les registres vidéo.
- **Blocages inchangés:** Supabase source `xsozkxcnjmyjjaorkxlx` différent du projet connecté vide `anyiaszbjsyrxfgjbwdt`; droits centraux TAKATAK non validés, domaine propriétaire non attaché, clés Stripe/Resend réelles et QR E2E non vérifiés. Ne pas appliquer les migrations à la mauvaise base, et ne pas ouvrir de ventes.

# FESTI-ICE — Project status

**Checked:** 2026-10-16 America/Toronto
**GitHub:** `takatakca/festiiceca`, `main`
**Most recent application commit at this review:** `dd5e65e1a3126e1ff80a4e77e51a6966442ba17f`

## Delivered in GitHub

- Responsive French public site, TanStack Start SSR and Nitro; public schedules/tariffs sourced from published Supabase records, no fictional sell-out claims. Tickets remain closed unless runtime gating, Stripe, database, email and server-role approvals match.
- Database migrations authored for orders, serialized capacity holds, idempotent paid fulfillment, QR issuance and server-only RPCs. **These latest migrations have not been applied or tested against the authoritative production database.**
- Stripe checkout API, signature-verified webhook, paid QR email delivery via Resend with idempotency key, staff OTP and role-gated scanner. The checkout shutdown now **does not stop already-paid webhook fulfillment**.
- Security: patched TanStack Start >=1.168.60, aligned React Router/core/plugin, reproducible npm and Bun lockfiles committed at `1fb78add91d4`; dedicated unit tests verify mode, approved database ref, delivery dependencies and paused checkout semantics.
- CI: repeatable `npm ci`, semantic lint, Node SSR build + smoke (including closed checkout), explicit Vercel SSR build/output check. `/api/health` added at `dd5e65e1`.
- GitHub Git integration automatically creates Vercel production-target builds. Updated Vercel project `prj_qGUb3ABR8oP4OwPGUce9LF9soMAp` to `tanstack-start`, Node 24, `npm ci`, `npm run build:vercel`, auto-detected SSR output. A confirmed `READY` production-target build exists for Git SHA `0114b084633970aa0847eadc5b1beec9abe63feb` (deployment `dpl_8JqFuufvKAy9Jm7RZYmSgXr1Fojk`). Newer builds require separate confirmation.

## Not complete / release blockers

1. Project `supabase/config.toml` names `xsozkxcnjmyjjaorkxlx`, which is not among currently connected projects. Connected `FESTI ICE` ref `anyiaszbjsyrxfgjbwdt` was `ACTIVE_HEALTHY` but had zero public tables and migrations in the Oct 16 review. **Do not apply source migrations to a similarly named empty database without proof of ownership and intent.** The latter additionally shows a security advisor warning that `public.rls_auto_enable()` SECURITY DEFINER can be called by public roles. Remediation requires confirming this is the relevant environment.
2. No Stripe/Resend live or test paid-order end-to-end evidence, staff roles/seats verification, refund/rebook, audit log and operational back office. Preserve fail-closed sales.
3. Vercel `READY` is not a public-domain smoke test. Only `.vercel.app` domains were listed and they require team SSO. No confirmed custom domain/DNS/HTTPS/public availability. Conflict between `festiice.ca` (current request) and `festi-ice.ca` (legacy README).
4. Old marketing copy, app accessibility/E2E, authoritative production calendar and TENANT/TAKATAK entitlement decisions remain open.
5. CI still excludes repository-wide legacy Prettier issues; semantic lint and builds run. Keep complete dependency lockfile and vulnerability checks on future updates.

**Production sales: disabled / not validated. App production-target build: YES (Vercel READY), domain availability: UNVERIFIED.** See `TASK_QUEUE.md`.

## 16 October 2026 — checkout hardening implementation

- Added `tests/stripe-signature.test.ts`: HMAC v1 raw request body, 5-minute clock tolerance, altered-body/secret, malformed header, duplicate timestamp, oversize and replay rejection. Verified passing in GitHub Actions at `d1bdf44c`.
- Added SQL migration `20261016150000_checkout_session_guards.sql`: before-insert checkout guard rejects sessions already started (5-minute buffer), demo seasons, closed/publication-disabled slots, sales outside season bounds and more than three pending unpaid orders per email within 20 minutes, with advisory-lock serialization. Tested against isolated PostgreSQL 17 in `.github/workflows/database-guards.yml`.
- Public session list now hides elapsed local Montréal slots, demo seasons and displays checkout readiness only during valid season sales periods; pure slot-time tests added.
- Added SQL migration `20261016160000_stripe_full_refund_reconciliation.sql`, `charge.refunded` webhook processing for *full refunds only*, idempotent payment ledger and QR revocation. Partial refunds explicitly require human review. Isolated database integration assertions were added and passed at commit `188ed274`.
- Payment processing now remains enabled for already-paid webhook and refund events when Resend is temporarily unavailable; NEW checkout still requires operational Resend credentials and explicit sale enablement.
- `main` at start of this follow-up was `ecb7622d`; latest feature implementation prior to this documentation update is `6da6786b65572def2f83eb630116bda869e0476f`. Multiple CI and Vercel revisions are automatically triggered and must be checked by SHA, not inferred from a prior green run.
- The Vercel project variables inventory returned **no configured project environment variables** (only key names were inspected; no decrypted secrets). Do not open ticket sales or apply DB migrations as a consequence of the Vercel `READY` build.

**Important:** The PostgreSQL fixtures are simplified proof of the *new guard and refund functions*, not an end-to-end test of all original Supabase migrations, Stripe settlement, email receipt, QR scan, or identity integration. Live production checkout remains **OFF / NOT ACCEPTED**.

## New: operator-grade operational slot control (16 October 2026)

- `src/routes/operations.tsx`: real responsive back-office for upcoming event sessions, authorizations via current staff session, visible publish/test/slot status, explicit close/reopen confirmation with 10-character minimum written reason. It never displays ticket purchaser contact data.
- `src/routes/api/operations/sessions.ts`: GET/PATCH with checked Supabase JWT and the existing product's `user_roles`. Reading requires SUPERVISOR/OPERATIONS/ADMIN/SUPER_ADMIN; changes require OPERATIONS/ADMIN/SUPER_ADMIN. Server-only service role, CSRF Origin check on PATCH, strict Zod validation, and no untrusted user-defined Supabase queries.
- `supabase/migrations/20261016170000_operational_slot_controls.sql`: privileged audited status transitions, PostgreSQL advisory lock shared with capacity holds, rejects reopening cancelled/advisory/demo/unpublished/outside-sale or elapsed slots. Dedicated audit table has RLS enabled with service-role-only grants.
- `tests/sql/operations-fixtures.sql`, `tests/sql/operations-assertions.sql`, and updated CI workflow run actual PostgreSQL 17 checks (unauthorized gate staff, authorized close/open, audit idempotence, demo and invalid reason rejection). Successful build and DB test runs at commit `4ce8b291a941c606ef5b3c727987d5141b125081`; Vercel deployment `dpl_1H2dz3MCR2dFaQYCLpQy1SX6t66X` READY at exactly the same SHA.

**Identity caveat:** The existing FESTI-ICE staff login and `user_roles` are local Supabase scaffolding. GROUPE TAKATAK's source of truth is central TAKATAK identity, enforced by product/tenant membership. The centralized entitlement bridge is NOT wired to FESTI-ICE. Do not activate privileged live operations or broaden roles until that mapping and authoritative DB environment are approved.

## 2026-10-16 — QR gate, foundational checkout integration, and finance exception recovery

- `20261016183000_secure_ticket_redemption.sql` replaces the old QR redemption logic with **server-role-only** authorization and transaction locks in the same order as refunds (order first, ticket second). It checks staff role, paid order, matching ticket session, valid admission date in Montréal, published/open slot and active non-demo season; refunded and already-used tickets do not allow entry. No purchaser details returned.
- `tests/sql/gate-fixtures.sql` and `gate-assertions.sql` verify role denial, unpaid/refunded tickets, wrong dates, closed/demo sessions, first valid entry, and duplicate scans in ephemeral PostgreSQL.
- `tests/sql/checkout-integration-fixtures.sql` and `checkout-integration-assertions.sql` now apply the **actual 20261014190000 foundational checkout migration** to a second disposable database, verifying CAD prices/taxes, atomic holds, pending checkout, Stripe session match, paid ticket issue and random QR, webhook replay, cancellation and preventing oversell. This is more complete than the earlier guard-only mock fixture; it still does not prove an authorized Supabase/Stripe E2E.
- `20261016193000_financial_event_review_ledger.sql` keeps an idempotent, service-role-only record of Stripe partial refunds, ambiguous refunds, and disputes. Signed financial webhook events are acknowledged only once this ledger is durably written, not merely printed to logs. A private read-only dashboard was added at `/operations/reviews`, with `GET /api/operations/financial-reviews` requiring verified JWT and role ADMIN/SUPER_ADMIN. No live refund is initiated by the page.
- GitHub tests at `cd56a534`: `38956304449` (application) and `38956304352` (PostgreSQL guards, gate, foundation and finance) **both successful**.
- **Deployment:** the newest Vercel deployment confirmed READY at document-authoring time is `dpl_HGJMfSNBZnrYWuHhoyAiumDgQgxx` for commit `41871005`; later commits, including `cd56a534`, are pushed to `main` but a matching READY deployment has not yet been observed. Do not claim updated public release until the exact SHA and HTTPS response are checked.

### Remaining hard blocks
Canonical public domain is unverified (`festiice.ca` vs `festi-ice.ca`) and browser access was unavailable during checks. The configured Vercel project had no FESTI-ICE service environment variables in its inspected metadata. The Supabase code ref `xsozkxcnjmyjjaorkxlx` is different from the connected `FESTI ICE` project ref `anyiaszbjsyrxfgjbwdt` (reported empty). The TAKATAK master entitlement integration and Stripe/Resend real test payments remain incomplete. **Sales remain OFF.**

## Final verification and deployment access blocker — 2026-10-16

- `fed69b87e62391332e1cdb91c3262c7d6922f9dc` passed both GitHub checks: `38956624758` (application) and `38956624629` (disposable PostgreSQL).
- At last check, the newest Vercel deployment listed `READY` is `dpl_HGJMfSNBZnrYWuHhoyAiumDgQgxx` for **older** SHA `41871005e8f971e39444939547025e1c5df03550`. No Vercel READY proof for latest SHA was returned.
- An authorized-scope explicit deployment request to existing team `team_5evutKT6yGLTYxyLNsFfl1eH`, project `prj_qGUb3ABR8oP4OwPGUce9LF9soMAp`, targeting production from `main`, failed with **HTTP 403 forbidden**, access to `takatakcas-projects` denied. No deployment was created and no force or bypass attempted. A team-authorized Vercel connection/CI credential is required to publish later commits. Git integration may resume separately; always verify actual SHA and public HTTPS.

## Reprise du 16 octobre 2026 — fiabilité Stripe et compensation des réservations

- Dernier commit fonctionnel testé: `9b3182d8fe12ed7b13b99acca5d2f413e07dd53f` sur `main`. GitHub Actions app `38957983237` SUCCESS; base PostgreSQL 17 isolée `38957983184` SUCCESS.
- Correction `src/lib/checkout.server.ts`: `settleCheckout()` vérifie `paymentProcessingConfigured()` plutôt que `fulfillmentConfigured()`. Un paiement existant peut être rapproché même quand Resend est hors service; les tentatives de livraison continuent de retourner une erreur réessayable. Nouvel invariant dans `tests/payment-readiness.test.ts`.
- Migration `20261016200000_checkout_session_compensation.sql`: `cancel_checkout_order()` libère les places d'une commande en attente même si la session Stripe a été réellement expirée mais n'a pas pu être sauvegardée côté base. Si un autre ID Stripe a été persisté, la libération est REFUSÉE. Le serveur ne fait cet appel de compensation qu'après la réussite de l'expiration Stripe. Cas testés avec le véritable RPC initial dans `tests/sql/checkout-integration-assertions.sql`, exécutés dans `.github/workflows/database-guards.yml`.
- Vercel: le dernier résultat READY retourné appartient au SHA plus ancien `e69cfccf66bba66d822095ab37c9a90bf1419ebc` (déploiement `dpl_Bhs6FEcmhLA5xUeoP7473c2kMFAv`), PAS à `9b3182d8`. Le déploiement explicite était auparavant refusé avec HTTP 403 sur l'équipe `takatakcas-projects`. Ne pas annoncer une publication du code récent.
- `list_project_domains` montre uniquement `festiiceca.vercel.app`, vérifié chez Vercel. Aucun domaine FESTI-ICE personnalisé n'est attaché au projet; accès public HTTPS non testé.
- Aucune migration Supabase n'a été appliquée en production; aucun paiement Stripe réel ni email Resend réel n'a été testé. L'intégration centrale de l'identité TAKATAK reste bloquante pour les droits de personnel.

**État:** code GitHub + CI réussis; publication de la version récente non confirmée; ventes désactivées, site et paiements réels non acceptés.

## 2026-10-16 — Audited financial-review decisions (code/CI)

- Added `supabase/migrations/20261016210000_financial_review_resolution.sql`: additive reason constraint and `resolve_financial_review` service-role RPC, admin/super-admin database role verification, row locking, REVIEWED/DISMISSED transitions, immutable resolution outcome on replay, and persisted actor/time/reason. No Stripe refunds or payments initiated.
- Added `tests/sql/financial-review-resolution-assertions.sql` with isolated PostgreSQL 17 tests for gate-only-role denial, invalid reason denial, authorized audit, replay immutability, no money movement and revoked execution from `anon` and `authenticated`.
- `GET/PATCH /api/operations/financial-reviews`: authenticated role-gated admin API. PATCH also requires the explicit server variable `FESTIICE_FINANCE_REVIEW_WRITES_ENABLED=true`, approved Supabase project, same-origin request, validated JSON and the SQL-level role check. The flag is intentionally absent/false by default until central TAKATAK entitlement and real backend acceptance.
- `/operations/reviews`: existing read-only reviewer list now includes a genuine decision form, reason and status display, error feedback and automatic refresh. No client can issue Stripe refunds through this interface.
- GitHub CI smoke checks PATCH with no enable flag returns HTTP 503; builds and disposable PostgreSQL tests validate the code. Application commit `cb8fd28e3c40b43b97603ca5180c7247ea8e1e07`; final documentation commit will be newer.
- Vercel query from this session: newest observed READY `dpl_BtNDZxtMSu3HTvNdtV4Maj87wqpD` for **older SHA** `9e74fa87d3e6f91aeb802088be44ab8be72cc118`, not the review implementation. A new Vercel READY for final Git SHA and public HTTPS health remains **unverified**.

**Important:** These are repository and disposable CI validations; approved Supabase, trusted TAKATAK product identity, real Stripe/Resend, canonical .ca domain and successful online payment/QR scans remain blocked. New ticket sales and admin financial writes must remain OFF.

## Verified final implementation — 2026-10-16

- **Last green feature commit:** `2499eba57510735679f4752740728260f725369c`. GitHub app CI run `38961413268` completed SUCCESS (semantic lint, all unit tests, Node SSR smoke including default-disabled PATCH, Vercel output build). PostgreSQL CI run `38961413271` completed SUCCESS (payment/QR/refund/manual-review integration, least-privilege checks).
- Earlier commits `cb8fd28e`, `3b9e69ca`, `c385dc0d` had SSR handler registration/brace mistakes. Fixed correctly by `2499eba5`: PATCH is nested under `server.handlers` and both scopes close. Do not reinstate any failed route structure.
- No source deployment to Vercel can be confirmed for `2499eba5`. The last listed READY remains `dpl_BtNDZxtMSu3HTvNdtV4Maj87wqpD` at older Git SHA `9e74fa87`; manual Vercel team deploy authorization previously returned HTTP 403. No official domain attached or public response verified.
- Default-disabled config must remain: `FESTIICE_FINANCE_REVIEW_WRITES_ENABLED=false` (or absent), `FESTIICE_CHECKOUT_ENABLED=false`. No Supabase application migrations have been applied to a verified live environment, and no real financial transaction was tested.


---

## Recheck LIVE / reprise — 2026-12-11 10:54 EST (GPT-6)

### État GitHub au moment du contrôle
- Dépôt public : `takatakca/festiiceca`; branche par défaut `main`.
- HEAD de `refs/heads/main` confirmé par l'API GitHub : `f094c57c1b6725db3f161480c49ea0b507a4f6ad` (commit documentaire « docs: refresh FestiIce LIVE verification and owner blockers », 2026-12-11 14:40:11 UTC).
- CI sur ce HEAD, événement `push` : application `48804854962` SUCCESS; garde PostgreSQL `48804854977` SUCCESS. Les jobs `build` et `checkout-guards` ainsi que leurs étapes ont terminé sans échec. Les tests PostgreSQL sont exécutés sur des fixtures isolées; ils ne prouvent pas l'état de la base LIVE.
- Statut combiné GitHub de ce HEAD : contexte `Vercel` SUCCESS, cible `https://vercel.com/takatakcas-projects/festiiceca/4pLjUmoqNTzNBmYwCSYYioXP5ALj`. C'est un statut d'intégration; l'API/URL de déploiement et le SHA actuellement servi en production n'ont pas pu être inspectés indépendamment ici.
- PR #4 est MERGED. Une seule PR ouverte a été retrouvée : **PR #5**, brouillon, non fusionnée, branche `claude/hopeful-hopper-m9ztac`, HEAD `272f2bd41c3e8d99eede66bdb0c958da7f3484d5`, base `main` au SHA `f094c57c1b6725db3f161480c49ea0b507a4f6ad`. Son périmètre exact : `WORKLOG.md`, `bun.lock`, `package-lock.json`, `package.json`, `public/favicon.ico`, `src/lib/security-headers.ts`, `src/routes/billets.tsx`, `src/routes/index.tsx`, `src/server.ts`, `tests/security-headers.test.ts`.
- CI PR #5 : application `48815085215` SUCCESS; garde PostgreSQL `48815085241` SUCCESS. Son contexte Vercel est SUCCESS; le commentaire Vercel de la PR annonce le preview `https://festiiceca-git-claude-hopeful-hopper-m9ztac-takatakcas-projects.vercel.app` READY. Il s'agit du **preview de PR**, pas d'une preuve que cette version est la production.
- PR #5 touche `WORKLOG.md`; je n'ai pas modifié ce fichier ni sa branche pour ne pas entrer en conflit avec le travail concurrent. Les notes de ce checkpoint sont ajoutées uniquement aux fichiers hors du diff de PR #5.

### Vérification publique LIVE — lecture seule
- GET via `curl` vers `https://festiiceca.vercel.app/api/health`, la racine `https://festiiceca.vercel.app/`, `/billets`, `https://festi-ice.ca/api/health` et `https://festiice.ca/api/health` : échec local `curl: (6) Could not resolve host`.
- Le vérificateur Web n'a pas pu ouvrir ces mêmes URLs; il n'a pas fourni de code HTTP, de corps de santé ni de SHA.
- Conclusion correcte : **preuve publique indépendante toujours BLOQUÉE**. Ces échecs DNS/verificateur ne démontrent pas que le site est en panne et ne permettent pas de certifier la disponibilité publique ou le SHA servi.
- La page publique de statut Vercel indique les services Vercel opérationnels; cela n'est pas une preuve de fonctionnement du projet FESTI-ICE.

### Google Drive
- Nouvelle recherche du répertoire des connecteurs : Google Drive `status=DISABLED_BY_ADMIN`, `installation_policy=NOT_AVAILABLE`, `installed=false`.
- Aucun outil Google Drive n'est exposé. Aucun fichier/note Drive n'a été lu, modifié ou synchronisé. GitHub demeure l'unique source de notes mise à jour pour ce checkpoint.

### Blocages propriétaire/opérateur — action exacte requise
1. **Accès Vercel (si Vercel est bien l'hébergement autoritaire)** : accorder au compte connecté un rôle Viewer/read-only sur l'équipe `takatakcas-projects` et le projet `festiiceca` (project ID déjà référencé dans les commentaires d'intégration : `prj_qGUb3ABR8oP4OwPGUce9LF9soMAp`), incluant la lecture des déploiements, domaines, journaux et métadonnées d'environnement. Ne pas partager les valeurs des secrets.
2. **Alternative Coolify** : fournir l'UUID de l'application/service FESTI-ICE faisant autorité, l'identifiant de la ressource PostgreSQL correspondante, et un accès lecture seule aux versions de migration, tables/RLS/grants et métadonnées des sauvegardes. Ne pas envoyer de mot de passe ni de secret dans GitHub.
3. **Décisions de référence** : confirmer par écrit le domaine canonique (`festi-ice.ca` ou `festiice.ca`) et la référence du backend PostgreSQL de production. Les références Supabase historiques `xsozkxcnjmyjjaorkxlx`, `anyiaszbjsyrxfgjbwdt` et `cltpzjyzynvbohhfuayt` ne doivent pas être assimilées entre elles sans arbitrage owner.
4. **Après accès** : vérifier le déploiement production READY et son SHA; appeler `/api/health` en réseau public et comparer le `deploymentSha` à `main`; inspecter sans écriture le ledger de migrations, RLS, policies, grants, fonctions sensibles et sauvegardes; puis exécuter les essais intégrés approuvés (TAKATAK tenant/identité, Stripe, SMTP, émission et remise de billet, QR/scan, refund/révocation, rollback). Chaque action externe ou financière demeure soumise à l'autorisation itemisée du propriétaire.

### Garde-fous / état final de cette reprise
- Aucun achat, paiement, remboursement, envoi SMTP, email, changement DNS, restauration, migration LIVE, changement de secret ou de feature flag, déploiement manuel, merge ou modification de fournisseur n'a été effectué. Aucun email ne doit être envoyé.
- Checkout, ventes, personnel, opérations, finance, scan et récupération restent fermés/OFF jusqu'à validation backend, identité/tenant, fournisseurs et approbations.
- **Résultat : CI GitHub PASS; preview PR #5 READY selon le commentaire Vercel; production LIVE non indépendamment vérifiée; produit commercial non finalisé. Le projet n'est donc PAS à 100 %.**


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

## Latest continuation snapshot — 2026-12-11

- Exact `main` HEAD rechecked: `9974d566c75a18e31c409b0a762301b84c46d9a8` (parent `0af61c9947d1626d3fa0ae10100c3ecfc6f57e91`). This is a documentation-only commit; the only paths changed on this main continuation remain the four docs listed in this addendum. Latest branch ref was re-read immediately before the notes update.
- **Current main CI: PASS.** Application workflow [48833109630](https://github.com/takatakca/festiiceca/actions/runs/48833109630) and PostgreSQL guard [48833109639](https://github.com/takatakca/festiiceca/actions/runs/48833109639) both completed SUCCESS on this exact SHA (push event, 2026-12-11 17:09:42 UTC).
- **Current main Vercel status: SUCCESS.** GitHub commit status context `Vercel`, description `Deployment has completed`, target [CFG3Wr88zZiGQF2DY1fepKZUvKkP](https://vercel.com/takatakcas-projects/festiiceca/CFG3Wr88zZiGQF2DY1fepKZUvKkP), updated 2026-12-11 17:10:15 UTC. This corrects the earlier PENDING snapshot for the same SHA. It remains an integration status, not independent proof of production HTTP response or the deployed/served SHA.
- **PR #5 remains active and untouched:** [open, draft, unmerged](https://github.com/takatakca/festiiceca/pull/5), latest metadata `mergeable=true`; head `272f2bd41c3e8d99eede66bdb0c958da7f3484d5`, base `f094c57c1b6725db3f161480c49ea0b507a4f6ad`. PR app CI [48815085215](https://github.com/takatakca/festiiceca/actions/runs/48815085215) and DB guard [48815085241](https://github.com/takatakca/festiiceca/actions/runs/48815085241) are SUCCESS; its Vercel SUCCESS is the PR preview target [7GFN99kp6D6wSX9rgSN7pdAHRY42](https://vercel.com/takatakcas-projects/festiiceca/7GFN99kp6D6wSX9rgSN7pdAHRY42), not production proof. Compare of PR head to current main reports main 21 commits ahead and PR head 3 commits ahead of main (diverged); main-only commits touch the four documentation paths. PR #5 changes `WORKLOG.md`, package/lockfiles, favicon, security headers, routes, server and tests. Do not change its branch, code, draft status, or `WORKLOG.md`; do not merge/rebase/cherry-pick.
- **Public LIVE proof remains unresolved (read-only):** fresh curl attempts against `https://festiiceca.vercel.app/api/health`, `https://festiiceca.vercel.app/`, `https://festiiceca.vercel.app/billets`, `https://festiice.ca/api/health`, `https://festi-ice.ca/api/health`, and `https://www.festiice.ca/api/health` all failed with curl exit 6, `Could not resolve host` (HTTP 000). Web verifier could not open these URLs either. No public DNS answer, HTTP status/body, health JSON, or served `deploymentSha` was obtained. This is a resolver/verifier access limitation, not evidence that the site is down. The deployment detail page was also inaccessible to the verifier.
- **Access limitations:** GitHub branch-protection read returned HTTP 403 `Resource not accessible by integration`; protection configuration was therefore not re-confirmed. No Vercel or Supabase provider-native read-only project access is available in this session.
- **Google Drive:** plugin directory recheck remains `DISABLED_BY_ADMIN`, `NOT_AVAILABLE`, `installed=false`; no Drive actions are exposed. No Drive note was read, written or synced. **This checkpoint is GitHub-only; it is not synced to Drive.**
- **Exact owner/operator blocker and next action:** (1) If Vercel is authoritative, grant the connected account Viewer/read-only access on team `takatakcas-projects` and project `festiiceca` (project ID `prj_qGUb3ABR8oP4OwPGUce9LF9soMAp`), including deployment/domain metadata, runtime logs and non-secret environment metadata; alternatively, (2) provide the authoritative Coolify FESTI-ICE application/service UUID, PostgreSQL resource ID, and read-only access to migration inventory, schema/tables, RLS/policies/grants, and backup/restore metadata. Owner must also explicitly confirm the canonical public domain (`festiice.ca` vs `festi-ice.ca` and any `www` alias) and authoritative production database/project/tenant. Once access and those decisions exist, read the exact production deployment SHA and public `/api/health`, reconcile the live migration/RLS/grant/backup state, verify TAKATAK master identity and `festiice` tenant entitlement, then run only separately item-authorized provider/ticket/QR/gate/refund-revocation/rollback acceptance. Do not disclose secret values.
- **Safety and release state:** no email (including completion email), purchase, payment, refund, personal-data approval/sharing, DNS edit, secret read/change, production migration/restore, manual deployment/promotion, feature-flag change, or PR action was performed. Keep checkout, sales, staff, operations, finance, gate scanning and recovery OFF pending evidence and explicit owner approvals. **Not 100% LIVE and not commercially finalized:** repository CI and the GitHub Vercel status are green, but independent public HTTP, exact production SHA, production database/tenant/security, and end-to-end acceptance remain unverified.

