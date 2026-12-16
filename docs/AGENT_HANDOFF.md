## Reprise FestiIce — 2026-12-14 (cycle 3/3: LIVE + external access)

### Current verified repository baseline
- This continuation followed three independent verification/action/read-back cycles and stayed strictly in `takatakca/festiiceca`.
- Latest main before this handoff update: `8919e3b0657fcd089e8b3943f516f7e1d171a5f5`; parent `b89c931316ebacd24370e2fd4c41a092dfb13a24`. Both commits were documentation-only.
- Cycle-1 docs commit `b89c931...`: application CI [49243276740](https://github.com/takatakca/festiiceca/actions/runs/49243276740) and PostgreSQL guard [49243276666](https://github.com/takatakca/festiiceca/actions/runs/49243276666) both completed SUCCESS; Vercel commit status later completed SUCCESS.
- Cycle-2 docs commit `8919e3b...`: application CI [49243336640](https://github.com/takatakca/festiiceca/actions/runs/49243336640) and PostgreSQL guard [49243336621](https://github.com/takatakca/festiiceca/actions/runs/49243336621) both completed SUCCESS; Vercel commit status later completed SUCCESS.
- Parent code/config snapshot `2f34c99d72036008fe1e8210c6e45f626d3aa75d`: application CI #186 [49231366563](https://github.com/takatakca/festiiceca/actions/runs/49231366563) and PostgreSQL #152 [49231366538](https://github.com/takatakca/festiiceca/actions/runs/49231366538) completed SUCCESS. PostgreSQL workflow uses isolated PostgreSQL 17 fixtures; it does not inspect the actual production database or backup.
- Latest GitHub Vercel status on `8919e3b...` is SUCCESS, target [2TUVvR5hS8oiyMu6pVEuApwu87wK](https://vercel.com/takatakcas-projects/festiiceca/2TUVvR5hS8oiyMu6pVEuApwu87wK). This is commit-linked integration feedback only; no provider-native production metadata, aliases, TLS result, runtime logs or served SHA was obtained.
- Main branch settings remain `protected=false`, `protection.enabled=false`, with required checks off/empty. Owner/admin action is necessary.

### PRs preserved
- PR #5 remains open/draft/unmerged, head `272f2bd41c3e8d99eede66bdb0c958da7f3484d5`, base `f094c57c1b6725db3f161480c49ea0b507a4f6ad`, GitHub `mergeable=false`; no review is submitted. It is the active author LIVE/code-audit stream. Do not touch its branch, rebase, approve, merge or modify shared `WORKLOG.md`.
- PR #6 remains open/draft/unmerged, head `8abc0344769c721caa349ad54e327f3405a0b519`, base `1c2ffbcfb37941611f05df4470deae6b8c0a06fb`, `mergeable=true`, no PR reviews. App #185 and DB #151 are green; Vercel bot reports its preview Ready. Its preview `/api/health` could not be opened by the public verifier. The SMTP template discrepancy is recorded in `docs/TASK_QUEUE.md`; the PR author's correction is still required.

### LIVE / provider verification — current result UNKNOWN, not outage proof
- Read-only web verifier could not access these exact URLs: `https://festiiceca.vercel.app/`, `https://festiiceca.vercel.app/api/health`, `https://festiiceca.vercel.app/billets`, `https://festiice.ca/api/health`, `https://festi-ice.ca/api/health`, and the PR #6 preview `https://festiiceca-git-phase2-festiice-imple-7d7c22-takatakcas-projects.vercel.app/api/health`. Each returned the verifier's “URL is not accessible via this tool” / internal error; this does not prove the website is down and produced no HTTP body, TLS evidence or served SHA.
- Vercel project/deployment pages linked by GitHub statuses were also inaccessible from the public verifier. This session exposes GitHub commit-status reads, but no Vercel, Coolify or Supabase provider action/tool to inspect native deployment metadata, PostgreSQL resources, aliases or backup/restore inventory.
- Public `/api/health` code is deliberately minimal: it returns `ok`, `service=festiice`, and injected `VERCEL_GIT_COMMIT_SHA` / `APP_GIT_SHA`. Even a 200 would not prove DB, Stripe, SMTP, TAKATAK identity or ticket/QR fulfilment.
- Prior no-new-auth provider audit recorded in PR #5 comments is unchanged: connected Vercel view exposed only project `takatak`; FESTIICE project search returned zero; historical FESTIICE project ID `prj_qGUb3ABR8oP4OwPGUce9LF9soMAp` returned 404, deployment listing 403, alias lookup 404/zero aliases and team domain inventory zero. No Coolify application/service UUID, PostgreSQL resource ID, migration ledger or backup metadata has been supplied. These are access-scope findings, not proof of outage or data loss.
- Canonical domain remains unresolved (`festiice.ca` vs `festi-ice.ca`, including `www` alias). Authoritative hosting/provider, production database and FestiIce tenant/Auth contract remain unconfirmed.
- **Google Drive exact block:** `DISABLED_BY_ADMIN`, `NOT_AVAILABLE`, `installed=false`; no Google Drive connector actions are exposed in this session. No Drive read/write/sync occurred and no admin restriction was bypassed or retried.

### Exact owner/operator next action
1. Confirm the canonical hostname and `www` alias, authoritative hosting project, production database reference and FestiIce tenant.
2. Grant Viewer/read-only access to Vercel team `takatakcas-projects`, project `festiiceca` (project ID `prj_qGUb3ABR8oP4OwPGUce9LF9soMAp`) including deployment records, domains/aliases, runtime logs and non-secret project metadata; **or** provide the real Coolify FestiIce app/service UUID and PostgreSQL resource ID with read-only migrations, schema, RLS/policies/grants and backup/restore metadata.
3. From a working independent network, provide GET/TLS/headers/body for the confirmed canonical `/`, `/api/health` and `/billets`, plus the actual served commit SHA; match it to a provider-native production deployment.
4. Supply the non-secret TAKATAK issuer/audience/JWKS and active tenant-membership contract; prove the FestiIce tenant boundary before staff, finance or gate scanning is enabled.
5. PR #6 author: correct the SMTP variable names/flags in sample configuration against `src/lib/smtp-delivery-policy.ts`; keep secrets as placeholders and all flags OFF. PR #5 author: reconcile branch/lockfiles and verify CSP/QR preview; preserve published history.
6. GitHub owner/admin: enable required PR/review and CI/deployment branch protections. Workspace admin: restore Google Drive connector availability before Drive synchronization.

No purchase, payment, order, refund, email, deployment promotion, DNS or secret change, production DB read/write/migration/restore, feature-flag activation, PR review/approval/merge, or personal-data transfer occurred. `WORKLOG.md` remains intentionally untouched because the current handoff/active PR #5 protects that shared workstream; this continuation updated the other three operational notes only. Current disposition: CI/documentation checks pass on inspected commits; production LIVE, DB/backup/tenant/provider acceptance and Drive synchronization remain blocked. Do not mark 100% LIVE.

## Reprise FestiIce — 2026-12-14 01:55 EST

## Continuation vérifiée — 2026-12-14 01:55 EST (FestiIce uniquement; accès production non modifié)

- **Main au départ de ce checkpoint:** `1c2ffbcfb37941611f05df4470deae6b8c0a06fb`. App CI [49189490415](https://github.com/takatakca/festiiceca/actions/runs/49189490415) #184 SUCCESS; PostgreSQL guard [49189490327](https://github.com/takatakca/festiiceca/actions/runs/49189490327) #150 SUCCESS (PostgreSQL 17 isolé); Vercel GitHub status SUCCESS [G3AJ9wWE6ty4nBcJThTLZQczdcGz](https://vercel.com/takatakcas-projects/festiiceca/G3AJ9wWE6ty4nBcJThTLZQczdcGz). Branch protection toujours `false`, required checks off.
- **PR #6 nouvellement ouverte:** [docs-only Phase 2 implementation pack](https://github.com/takatakca/festiiceca/pull/6), draft, 1 fichier ajouté (`docs/PHASE2_IMPLEMENTATION_PACK_2026-12-13.md`), head `8abc0344769c721caa349ad54e327f3405a0b519`, base main `1c2ffbc...`, mergeable true, sans revue. App CI [49206252221](https://github.com/takatakca/festiiceca/actions/runs/49206252221) #185 SUCCESS; DB guard [49206252317](https://github.com/takatakca/festiiceca/actions/runs/49206252317) #151 SUCCESS (fixtures isolées); Vercel bot affiche l'aperçu [G7VECeSHPRQas7BhvEVhJ47y6Npt](https://vercel.com/takatakcas-projects/festiiceca/G7VECeSHPRQas7BhvEVhJ47y6Npt) Ready. Aucun accès HTTP direct à cet aperçu n'a été obtenu. Ne pas convertir le PR draft en revue/approbation ou le fusionner.
- **PR #5 inchangée:** toujours open/draft/unmerged et `mergeable=false`; head `272f2bd41c3e8d99eede66bdb0c958da7f3484d5`, base `f094c57c1b6725db3f161480c49ea0b507a4f6ad`. Le différentiel actuel est de 36 commits main-only et 3 commits PR-only. Ne pas modifier sa branche ni son `WORKLOG.md`.
- **Preuve HTTP actuelle de cette session:** sept URL testées (racine, `/api/health`, `/billets` sur `festiiceca.vercel.app`; santé sur les trois domaines candidats; `/api/health` de l'aperçu PR #5) renvoient `curl exit 6`, HTTP `000`, résolution DNS impossible. Les ouvertures web échouent également; les requêtes DoH ne sont pas accessibles par le vérificateur. Ceci ne démontre pas une panne du service.
- **Signal historique contradictoire à conserver, sans le surinterpréter:** le commentaire GitHub [7686531136](https://github.com/takatakca/festiiceca/pull/5#issuecomment-7686531136), daté 2026-12-14 03:25 UTC (22:25 EST le 13 décembre), rapporte qu'un test antérieur vers 17:35 EST avait obtenu `/api/health` avec `deploymentSha=17d9c3f...`, `/billets` informatif/sans vente et `/api/operations/sessions` en 503. Le commentaire précise que ce test n'a pas été rejoué dans cette passe; son SHA est antérieur au main actuel `1c2ffbc...`. Ce n'est donc pas une preuve du déploiement qui sert actuellement.
- **Lecture statique health:** `src/routes/api/health.ts` ne retourne que `ok`, `service=festiice` et le SHA Vercel/APP injecté. Son HTTP 200 atteste le handler, pas la base, Stripe, SMTP, tenant ou l'ensemble du parcours de vente.
- **Garde-fous paiement:** `paymentProcessingConfigured` exige ref Supabase approuvée + URL concordante, origine HTTPS, `FESTIICE_PAYMENT_MODE=live`, clé `sk_live_`, service/publishable keys et secret webhook `whsec_`; le checkout ajoute `FESTIICE_CHECKOUT_ENABLED=true` et SMTP prêt. Le webhook emploie le contrôle distinct `paymentProcessingConfigured`, afin de ne pas rejeter les notifications de paiements déjà faits uniquement parce que les nouvelles ventes sont fermées.
- **Garde-fous email:** `deliverOrderTickets` exige commande PAID, autorisation DB par commande/recipient/ref propriétaire et fenêtre valide, puis claim atomique avant `sendTicketEmailViaSmtp` et receipt après. Aucun email n'a été envoyé. Le SQL d'autorisation réserve les droits de création à une procédure humaine contrôlée; cela ne certifie toujours pas l'identité TAKATAK réelle.
- **Garde-fous opérations:** les flags staff ferment par défaut. Les routes consultent néanmoins les rôles locaux Supabase `user_roles`; le module `staff-feature-gates.ts` précise que ces rôles/flags ne prouvent pas l'identité maître TAKATAK ni l'entitlement tenant. L'issuer/audience/JWKS/membership du tenant FestiIce doit être implémenté et testé avant toute activation.
- **Incohérence précise dans le document PR #6 à corriger par son auteur avant qu'on l'utilise comme runbook:** son modèle d'environnement liste `SMTP_HOST`, `SMTP_PORT`, `SMTP_USER`, `SMTP_PASSWORD`, `SMTP_FROM`, que le code ne lit pas. Le runtime attend `FESTIICE_SMTP_HOST`, `FESTIICE_SMTP_PORT`, `FESTIICE_SMTP_USERNAME`, `FESTIICE_SMTP_PASSWORD`, `FESTIICE_TICKET_FROM_EMAIL`, plus `FESTIICE_SMTP_ENABLED=true`, `FESTIICE_OUTBOUND_EMAIL_ENABLED=true` et `FESTIICE_MATT_MASTER_REF`. Le modèle PR #6 omet aussi `FESTIICE_DELIVERY_RECOVERY_SECRET` (>=32 caractères) qui est requis avec le flag de récupération, si ce flux est ultérieurement autorisé. Ne pas activer ces flags pour corriger la documentation.
- **Capacité d'exécution SQL locale:** cette session ne contient aucun binaire `psql`, `postgres`, `docker` ou `podman`; aucune exécution R3 réelle ou inventaire SQL LIVE n'a été faite. Les runs DB verts sont des tests jetables, pas une certification de production.
- **Google Drive:** la recherche plugin de ce passage confirme `DISABLED_BY_ADMIN`, `NOT_AVAILABLE`, `installed=false`; aucun connecteur/action Drive disponible. Aucun contenu Drive n'a été lu ou synchronisé pendant cette reprise.

### Actions externes exactes / prochaine étape
1. Matt confirme le domaine canonique (`festiice.ca` ou `festi-ice.ca`, alias `www`) et le couple fournisseur/hébergement + base faisant autorité.
2. Fournir un accès Viewer/read-only au Vercel team/project `takatakcas-projects / festiiceca` (projet `prj_qGUb3ABR8oP4OwPGUce9LF9soMAp`) incluant déploiements, domaines/alias et logs; OU l'UUID réel Coolify app/service et PostgreSQL resource avec migrations, schéma, RLS/policies/grants et métadonnées backup/restore en lecture seule.
3. Depuis un réseau indépendant, transmettre status/TLS/headers/body de `/`, `/api/health`, `/billets` et le SHA servi, puis faire correspondre ce SHA à un déploiement production provider-native.
4. Fournir le contrat TAKATAK issuer/audience/JWKS/active membership + tenant/product FestiIce; valider la matrice négative/positive. Tant que ce n'est pas fait, garder staff, finance et gate scanning OFF.
5. Auteur PR #5: réaligner `bun.lock` (Vite 8.4.2 versus package/npm lock 8.1.7), réconcilier la divergence main/PR et le conflit WORKLOG, installer proprement npm + Bun et tester les headers/scanner sur aperçu accessible.
6. Auteur PR #6: corriger les noms de variables SMTP/recovery dans le modèle de configuration, compléter la liste des flags runtime sans fournir de secrets, puis demander une revue séparée. Le PR reste draft.
7. Propriétaire/admin GitHub: activer branch protection, required review et checks app/DB/deployment; actuellement `protected=false`.
8. Administrateur workspace/ChatGPT: réactiver Google Drive; aucun contournement possible/essayé dans ce passage.
9. Après accès et approbations itemisées uniquement: vérifier Stripe LIVE/webhook, SMTP par handshake sans envoi, QR, remboursements/révocation, backup/restore isolé et rollback. Sous l'instruction actuelle, pas d'achat/paiement/remboursement ni email.

Aucun email, achat, commande, paiement/remboursement, secret ou DNS modifié, migration/restauration LIVE, déploiement/promotion, activation de flag, revue/approbation/fusion PR ou partage de PII. Conclusion: documentation et audit statique avancés; service LIVE/production data-plane toujours non certifié 100 %.



## Fresh continuation checkpoint — 2026-12-13 20:03 EST (read-only; FestiIce only)

- Re-read `AGENTS.md`, the first 40 lines of `WORKLOG.md`, repository guidance and open PR metadata. `AGENTS.md` says not to duplicate active work. PR #5 is still the active LIVE-audit workstream and changes `WORKLOG.md`; leave that branch and worklog untouched in this continuation.
- **Current `main`:** `17d9c3fcbbe10faf94252c6042d0613d02f721d4`. Repository is public and unarchived. Branch API says `protected=false`, `protection.enabled=false`, and required status checks are off.
- **Application CI on exact main SHA:** run [48894664625](https://github.com/takatakca/festiiceca/actions/runs/48894664625), workflow run #183, completed `success`. Build job and all steps succeeded: checkout/setup, dependencies, npm lock dry-run, SMTP-only guard, ESLint, payment regression tests, Node server build, closed-checkout/SSR smoke tests, and Vercel SSR output build.
- **PostgreSQL guard on exact main SHA:** run [48894664423](https://github.com/takatakca/festiiceca/actions/runs/48894664423), workflow run #149, completed `success`. All 30 named test steps completed successfully, including isolated checkout, refund, QR and SMTP-authorization fixtures. These are isolated CI fixtures, not inspection or acceptance of the authoritative production PostgreSQL database, RLS/grants, tenant records, or backups/restores.
- **Vercel:** GitHub commit-status context is `success`, target [BhHnaJw1ktmxFYcQjr215Zfq2fDA](https://vercel.com/takatakcas-projects/festiiceca/BhHnaJw1ktmxFYcQjr215Zfq2fDA). This is an integration status only; no provider-native production deployment, domain alias, runtime logs, HTTP body or actually served SHA was independently verified.
- **PR #5:** [open and draft](https://github.com/takatakca/festiiceca/pull/5), not merged, `mergeable=false`, mergeable state `dirty`, `rebaseable=false`. Head `272f2bd41c3e8d99eede66bdb0c958da7f3484d5`; base `f094c57c1b6725db3f161480c49ea0b507a4f6ad`; 3 PR commits / 10 changed files. Comparison to current main: histories diverged; main is 36 commits ahead and PR head is 3 commits ahead of their merge base. PR CI app [48815085215](https://github.com/takatakca/festiiceca/actions/runs/48815085215) and DB guard [48815085241](https://github.com/takatakca/festiiceca/actions/runs/48815085241) are both successful; PR Vercel commit status is also successful. No review is submitted. Do not approve, merge, rebase, cherry-pick or edit the active PR.
- **Static dependency audit:** on main, first-level dependency/devDependency declarations in `package.json` match the root declarations in `package-lock.json`; Vite is 8.1.5 in both npm and Bun lock data. The CI YAML nevertheless runs `npm install` before `npm ci --dry-run` and comments that the legacy npm lock is out of sync; therefore the CI step does not independently establish that a clean checkout can install from the committed lock without mutation. On PR #5, `package.json` and npm lock agree on Vite 8.1.7 and Zod 4.6.7, but `bun.lock` pins Vite 8.4.2. The PR's npm-based CI does not validate that Bun lock. PR author must regenerate/align Bun lock from the exact package manifest and validate clean npm/Bun frozen installs before asking for review.
- **Public LIVE proof:** fresh GET/HEAD probes for `https://festiiceca.vercel.app/`, `/api/health`, `/billets`, and health endpoints on `festiice.ca`, `www.festiice.ca`, `festi-ice.ca` produced HTTP `000` because DNS resolution failed (curl exit 6); `getent` returned no address. The web verifier could not open the same six URLs. This is an unresolved resolution/verification path, not proof of a site outage. No HTTP status/body, health JSON, TLS result or served deployment SHA is certified.
- **Google Drive:** latest plugin-directory result is `DISABLED_BY_ADMIN`, `NOT_AVAILABLE`, `installed=false`; no Drive tools are exposed. No Drive content was read, written or synced.
- **No prohibited action:** no email, purchase, payment/refund, DNS or secret change, DB migration/restore, manual deployment/promotion, commercial-flag activation, PR review/approval/merge, or personal-data share occurred. Keep sales/checkout, staff operations, finance writes, gate scanning and recovery OFF.

### Exact owner/operator actions still required
1. Confirm the canonical public domain and aliases (`festiice.ca` vs `festi-ice.ca`, and `www`) and confirm the authoritative production hosting project and database reference.
2. Grant Viewer/read-only access to the authoritative Vercel team/project `takatakcas-projects / festiiceca` (project `prj_qGUb3ABR8oP4OwPGUce9LF9soMAp`), including deployments, domain mappings and runtime logs; **or** provide the authoritative Coolify FestiIce application/service UUID and PostgreSQL resource ID plus read-only migrations, schema, RLS/policies/grants and backup/restore metadata.
3. From an independent network, supply response headers/status/body for canonical `/`, `/api/health`, `/billets`, and the actual served deployment SHA.
4. Confirm TAKATAK issuer/audience/JWKS and FestiIce tenant isolation against the production database. Reconcile production migration/RLS/grant state and backup/restore evidence against repository SQL.
5. Have the PR author reconcile its 36/3 commit divergence, resolve conflicts (including `WORKLOG.md`), align npm/Bun locks and validate a clean install. Keep this agent out of the active PR until the author finishes.
6. An owner/admin must enable branch protection and require PR review plus app, PostgreSQL and Vercel checks; the current branch API reports protection disabled.
7. Google Workspace/ChatGPT admin must re-enable Google Drive connector availability before any Drive read/write/sync can occur. Do not bypass the admin restriction.
8. Stripe LIVE/webhook binding, no-send SMTP validation, ticket/QR issue-scan, refund/revocation and rollback acceptance remain separate owner-authorized release gates. Under the current no-purchase/no-payment/no-email instruction, do not execute real customer transactions or send messages.

Current conclusion: CI/documentation/static repository audit can be recorded as passed where evidenced; production LIVE, deployment SHA, backend/provider acceptance and Drive synchronization remain blocked. Do not label the product 100% LIVE.


## Fresh continuation — 2026-12-11 18:03 EST (main CI/Vercel green; PR #5 dirty; production proof and Drive blocked)

- **Scope and repo instructions:** re-read `AGENTS.md`, the top 40 lines of `WORKLOG.md`, and the open-PR list. `AGENTS.md` says to avoid redoing active work. PR #5 is still the active LIVE-audit workstream and modifies `WORKLOG.md`; the main/PR comparison also shows `WORKLOG.md` changed on both sides. I therefore did not edit `WORKLOG.md`, touch the PR branch, or rewrite any history; this checkpoint is recorded in the four docs below instead.
- **Exact main snapshot:** `main` was re-read immediately before this notes update at `bafa4198c5f84e0b3a68570819374eed9b0bcd6f`, tree `771d5d1fb0608ac85ed77a4065795b9ebb5c73f0`. GitHub's branch object reports `protected=false` / `protection.enabled=false`. The branch-protection endpoint separately returned 403 `Resource not accessible by integration`, so settings cannot be changed or fully enumerated from this connection.
- **Current-main CI: both workflows PASS on this exact SHA.** Application build [run 48848264210](https://github.com/takatakca/festiiceca/actions/runs/48848264210) and PostgreSQL checkout guards [run 48848264019](https://github.com/takatakca/festiiceca/actions/runs/48848264019) are completed `success`; every job step was completed, with no failed or incomplete step. The PostgreSQL run uses isolated CI fixtures, not the production database, migration ledger, RLS, grants, tenant records or backup/restore service.
- **Vercel on main:** GitHub commit status context `Vercel` is `success`, target [4fhSaiaxXFRDworHRHTEZZWkjUrN](https://vercel.com/takatakcas-projects/festiiceca/4fhSaiaxXFRDworHRHTEZZWkjUrN). This is a commit-linked integration status only; it does not expose the Vercel production deployment record, alias mapping, runtime logs, public health response or served SHA.
- **PR #5 current state:** [open, draft, unmerged](https://github.com/takatakca/festiiceca/pull/5); head `272f2bd41c3e8d99eede66bdb0c958da7f3484d5`, base `f094c57c1b6725db3f161480c49ea0b507a4f6ad`, 3 commits / 10 files. GitHub API reports `mergeable=false`, `mergeable_state=dirty`, `rebaseable=false`. Comparison from current main to PR head is diverged: 3 PR-only commits and 34 main-only commits, merge base `f094c57c...`; main-only paths are `WORKLOG.md` plus the four notes updated in prior passes, while PR-only paths include `WORKLOG.md`, `bun.lock`, `package-lock.json`, `package.json`, favicon, security headers, routes, server and tests. `WORKLOG.md` is therefore the shared changed path; do not merge/rebase/cherry-pick or edit either side in this pass. The PR's `updated_at=2026-12-11T19:52:44Z` corresponds to an audit comment; its head SHA is unchanged and no review has been submitted. The Vercel bot reported the PR preview as Ready at [deployment 7GFN99kp6D6wSX9rgSN7pdAHRY42](https://vercel.com/takatakcas-projects/festiiceca/7GFN99kp6D6wSX9rgSN7pdAHRY42), preview URL [festiiceca-git-claude-hopeful-hopper-m9ztac-takatakcas-projects.vercel.app](https://festiiceca-git-claude-hopeful-hopper-m9ztac-takatakcas-projects.vercel.app); the preview is not production proof.
- **PR checks:** application CI [48815085215](https://github.com/takatakca/festiiceca/actions/runs/48815085215) and database guards [48815085241](https://github.com/takatakca/festiiceca/actions/runs/48815085241) both completed `success`, all steps completed, no failed/incomplete job steps. Vercel commit status for the PR head is also `success` for preview `7GFN99kp6D6wSX9rgSN7pdAHRY42`. These are branch/preview checks, not a production deployment acceptance.
- **Newly confirmed PR lockfile-validation issue (static read-only check):** on the PR head, `package.json` devDependency `vite` is exactly `8.1.7`; `package-lock.json` root spec and installed Vite entry are `8.1.7`; but `bun.lock` root workspace pins `vite` `8.4.2`. `Dockerfile.coolify` copies `package.json` + `package-lock.json` then runs `npm ci`; `vercel.json` builds with `npm run build:vercel`. The GitHub CI workflow starts with `npm install` (comment says it repairs the legacy lock in the runner) and only then runs `npm ci --dry-run`; thus the passing CI does not prove the committed npm lock alone is clean, and no frozen Bun-lock check is present. This is a confirmed lockfile discrepancy, **not** a demonstrated deployment failure. PR author action: align `bun.lock`'s root Vite version with the intended `package.json` version (or document the deliberate divergence), regenerate both locks reproducibly, run direct `npm ci` against the committed lock in a clean environment (matching `Dockerfile.coolify`), add a Bun frozen-lock check if Bun remains a supported authoring/build path, and rerun all CI/builds.
- **PR security patch acceptance still needs runtime evidence:** the proposed `src/lib/security-headers.ts` adds `nosniff`, strict referrer policy, `camera=(self)` with microphone/geolocation disabled, and production `frame-ancestors 'self'` / `X-Frame-Options: SAMEORIGIN`; it preserves route-set CSP and skips framing restrictions in dev. Unit tests exist, but the preview could not be reached from this environment. PR author should confirm effective headers/CSP and the staff QR-camera scanner in a real preview browser before acceptance; no such public header or camera E2E result is claimed here.
- **Public LIVE proof (fresh read-only recheck):** GET attempts to `https://festiiceca.vercel.app/`, `/api/health`, `/billets`, `https://festiice.ca/api/health`, `https://www.festiice.ca/api/health`, `https://festi-ice.ca/api/health`, and the Vercel PR preview root + `/api/health` failed DNS resolution (curl exit 6; HTTP 000; no response/body). For `festiiceca.vercel.app`, pinning TLS to the previously observed Vercel edge address `76.76.21.21:443` failed to connect (curl exit 7). The web verifier also could not open the production or preview URLs. No public DNS answer, TCP/HTTP response, response headers, health JSON, or served `deploymentSha` was obtained. These verifier/network failures do **not** prove the site is down.
- **Google Drive:** latest plugin search still reports `google-drive: DISABLED_BY_ADMIN / NOT_AVAILABLE / installed=false`; the current session exposes no Drive tools. No Drive document could be read, updated or read back; no Drive sync occurred. **This checkpoint is GitHub-only and is not synced to Drive.** No attempt was made to bypass the admin-disabled connector or the prior declined login/approval path.
- **Provider connections:** plugin discovery lists Vercel and Supabase as `ENABLED / AVAILABLE` but both `installed=false`; no Vercel, Supabase or Coolify provider-native account/resource tools are connected in this session. No install, connect, secret retrieval or permission change was attempted.
- **Exact owner/operator actions required:** (1) Matt confirms the canonical public hostname (`festiice.ca` vs `festi-ice.ca`, and `www` alias status), authoritative hosting provider, production database/project and `festiice` tenant; (2) grant authorized Viewer/read-only access to Vercel team `takatakcas-projects`, project `festiiceca` (project ID `prj_qGUb3ABR8oP4OwPGUce9LF9soMAp`), including deployments, domains, runtime logs and non-secret project metadata, **or** provide the authoritative Coolify FestiIce application/service UUID + PostgreSQL resource ID and read-only migration/schema/RLS/policy/grant and backup/restore metadata; (3) provide reachable independent GET results for the confirmed canonical root, `/api/health`, `/billets` and the actual served SHA; (4) supply the non-secret TAKATAK issuer/audience/JWKS/tenant contract and confirm Stripe LIVE account/webhook binding plus SMTP transport/sender configuration without sending; (5) separately authorize and witness customer/admin, ticket/QR issuance, gate scan, refund/revocation and rollback acceptance. Do not paste credentials or personal data into chat.
- **Repository hardening owner action:** enable branch protection on `main` with PR-required changes, required application CI + database guard + Vercel statuses, block force-push/deletion, and require up-to-date checks/review as appropriate. This connection reports `protected=false` and cannot access the protection admin endpoint (403), so no setting was changed.
- **Guardrails/release decision:** no email (including completion email), purchase, payment/refund, personal-data approval/sharing, DNS edit, secret read/change, production migration/restore, deployment promotion, feature-flag activation, PR review/approval/merge/rebase/cherry-pick or modification of the PR branch occurred. Keep checkout, ticket sales, staff, operations, finance, gate scanning and recovery OFF. **FestiIce is not 100% LIVE and not commercially finalized:** green CI and Vercel integration signals do not replace independent public health/served-SHA proof, production DB/backup/tenant reconciliation, provider wiring or full E2E acceptance.

---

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

## Fresh continuation — 2026-12-11 11:48 EST (GPT-6, read-only)

- Current main before this documentation repair: `7eccbb2fb4b0bb2dc0b43b769473b3e2967e6a27`. This commit’s application CI [48828726530](https://github.com/takatakca/festiiceca/actions/runs/48828726530) **SUCCESS**, PostgreSQL guard [48828726442](https://github.com/takatakca/festiiceca/actions/runs/48828726442) **SUCCESS**, and Vercel status **SUCCESS** at [HcsPcceWXnr2f4hhhLQqGpQKD8QJ](https://vercel.com/takatakcas-projects/festiiceca/HcsPcceWXnr2f4hhhLQqGpQKD8QJ).
- PR #5 remains the sole open draft / unmerged / actively authored PR. It owns `WORKLOG.md`; leave its branch and that file untouched.
- Retried public root, `/billets`, `/api/health` and the PR preview health URL: curl exit 6 / HTTP 000, DNS host unresolved; web verifier inaccessible. No HTTP body, status, public DNS result or `deploymentSha`; not proof of outage.
- Vercel official status showed All Systems Operational and no incident on Dec 11 at check time. This does not attest the specific FestiIce app/domain.
- Drive remains `DISABLED_BY_ADMIN` / `NOT_AVAILABLE` / not installed; no Drive actions; not read, written or synced.
- Exact owner action: grant Viewer/read-only to Vercel team `takatakcas-projects` / project `festiiceca` (project ID `prj_qGUb3ABR8oP4OwPGUce9LF9soMAp`) for deployment/domain/runtime-log/non-secret env metadata; OR supply the authoritative Coolify app/service UUID plus PostgreSQL resource ID and read-only migration/RLS/grants/backup metadata. Confirm canonical domain and production DB reference/tenant. Then independently verify served SHA and public HTTP health, reconcile DB/RLS/backup/identity, and complete approved provider/rollback acceptance.
- No purchase, payment, refund, DNS edit, secret change, restore, migration, manual deployment, commercial flag change, PR merge, personal-data sharing or email. Commercial flags remain OFF. **Not 100% LIVE.**

This checkpoint is prepended while preserving the full previous handoff below.

---

## Fresh continuation — 2026-12-11 (GPT-6, read-only LIVE recheck)

At the start of this continuation, `main` was `d8adffedee9c79219776c299ff2ef8a647d57656`. Its app workflow `48819827788` and PostgreSQL guards `48819828027` both subsequently completed **SUCCESS**. GitHub Vercel status also reported **SUCCESS** at [integration target](https://vercel.com/takatakcas-projects/festiiceca/CvaF8cweGwta75PAsGWR7Rh7Hwvo), but no Vercel deployment details or production-served SHA were independently accessible.

Draft [PR #5](https://github.com/takatakca/festiiceca/pull/5) remains open, with app CI `48815085215` SUCCESS, database CI `48815085241` SUCCESS and Vercel status SUCCESS for its preview. It is `mergeable=true` / `clean` but still draft and authored as active LIVE verification. Its base remains `f094c57c`; main has three docs-only commits past that base. Do not merge or edit the PR branch while its author is active. Because PR #5 also edits `WORKLOG.md`, leave WORKLOG untouched in this continuation; the latest checkpoint is written into independent docs.

## Public proof attempts

Read-only Web opens and curl retries were made for:
- `https://festiiceca.vercel.app/api/health`, root and `/billets`
- `https://festiice.ca/api/health`, `https://www.festiice.ca/api/health`
- `https://festi-ice.ca/api/health`
- the Vercel integration page and PR preview root/`api/health`

Curl returned exit 6, `Could not resolve host`, on app/domain endpoints. The web verifier cannot open them. DNS-over-HTTPS could not be reached from this runtime (curl exit 7 outbound connection failure). No HTTP status, response body, DNS result or `deploymentSha` was obtained. These verifier/network failures do **not** establish a production outage. Search also surfaced no indexed Festi-Ice app result; absence from search is not proof of absence/outage.

## Drive status

Google Drive is still `DISABLED_BY_ADMIN`, `NOT_AVAILABLE`, `installed=false`; no Drive actions are exposed. No Drive content was read, changed or synced in this checkpoint. GitHub only.

## Owner/operator action required

Grant Viewer/read-only access to the actual Festi-Ice Vercel project/team **or** provide the authoritative Coolify Festi-Ice app/service UUID and read-only PostgreSQL resource, migration inventory and backup/restore metadata. Confirm the canonical public domain and authoritative production DB reference/tenant. Once supplied, verify deployed SHA and public health, compare LIVE schema/RLS/grants/policies and backups with the repo, validate TAKATAK master identity and tenant entitlement, then run approved Stripe LIVE → SMTP → ticket QR → gate scan → refund/revocation and rollback acceptance.

No purchase, secret, DNS, provider configuration, email, payment, refund, restore, migration, manual deploy or commercial flag change is authorized or performed. All checkout/staff/operations/finance/scanning/recovery flags remain OFF. No completion email.

---



## Fresh continuation check — 2026-12-11 09:37 EST

- Starting `main` HEAD checked: `ec51690b8c711553b20b602a102f525e24dc7030`; no open PRs. Application CI `48727597987` **SUCCESS**, PostgreSQL guards `48727597899` **SUCCESS**. GitHub Vercel status reached **SUCCESS** for this SHA at [the Vercel integration deployment](https://vercel.com/takatakcas-projects/festiiceca/9Cy7E3Jtf4TwJQYWF31njyymAP4X). This GitHub status does not include the public HTTP response or independently establish the production SHA served.
- Retried GET requests for `https://festiiceca.vercel.app/api/health`, `https://festiiceca.vercel.app/`, and `https://festiiceca.vercel.app/billets`: each `curl` returned exit 6, `Could not resolve host: festiiceca.vercel.app`; web verifier reports URLs inaccessible. Health URLs on `festiice.ca` and `www.festiice.ca` also inaccessible to the verifier. This is an unresolved DNS/verifier path, not proof of a site outage. No HTTP status, health body or served SHA was obtained.
- Google Drive plugin directory rechecked: `DISABLED_BY_ADMIN`, `NOT_AVAILABLE`, `installed=false`; no Google Drive actions are exposed. No Drive note was read or modified. This current finding supersedes the earlier transient worklog phrase suggesting the canonical handoff was accessible again.
- **Owner blocker / exact next action:** provide Viewer/read-only access to the actual FestiIce Vercel team/project, or provide the authoritative Coolify FestiIce application/service UUID and read-only PostgreSQL resource plus backup metadata; explicitly confirm canonical domain and production DB reference. Then verify public health/deployed SHA, schema/migration/RLS and backup state, and complete authorized identity/provider E2E/rollback. No DNS changes, purchase, payment, restore, database migration, secret or flag changes are authorized or performed. Keep checkout, staff, operations, finance, scanning and recovery OFF. No email sent.
## Addendum — inventaire du schéma SQL attendu par le dépôt (lecture seule, 2026-12-10 18:45 EST)

L'arbre GitHub contient **15 fichiers SQL de migration**. Lecture statique des fichiers (aucune connexion à une base et aucune migration exécutée) :

- Migration initiale `20260903150800_...` : 16 tables `public` créées; chacune reçoit `ENABLE ROW LEVEL SECURITY`; 31 politiques sont définies. Les grants sont explicites selon la table/role.
- Migration `20260907133044_...` : 8 tables billetterie (`ticket_types`, `event_dates`, `time_slots`, `holds`, `orders`, `order_items`, `tickets`, `payments`); RLS activé sur les 8; 11 policies; les tables de réservation/paiement sont pour l'essentiel réservées au `service_role`, avec certaines lectures staff/anon strictement délimitées.
- Tables ajoutées après le changement Supabase du 30-10-2026 : `slot_operational_audit` (2026-10-16), `financial_event_reviews` (2026-10-16), et `ticket_email_outbound_authorizations` (2026-12-05). Pour ces trois tables, les migrations activent RLS, révoquent les accès de `PUBLIC`/`anon`/`authenticated` et donnent uniquement les grants explicitement nécessaires au `service_role`; la dernière n'accorde pas INSERT directement.
- `operator_slot_attendance` (2026-12-06) est une fonction et non une table; son exécution est révoquée à `PUBLIC`/`anon`/`authenticated`, puis accordée à `service_role`.
- Les migrations RPC `20261005120000`, `20261014190000` et suivantes révoquent aussi l'exécution publique/client de fonctions sensibles et accordent les opérations nécessaires à `service_role`.

**Conséquence pour le finding historique de `cltp...` :** toutes les tables applicatives définies dans les deux migrations de base du dépôt (24 au total) reçoivent RLS dans le schéma source et des policies (42 au total). Le finding `rls_disabled_in_public` reçu par Gmail après ces dates pourrait donc désigner une table supplémentaire/non suivie, une dérive ou une migration non appliquée à ce projet, ou une autre cible; les courriels ne nomment pas la table. Ce rapprochement n'identifie pas l'objet et **ne prouve pas** que le projet `cltp...` a reçu ces migrations. Il faut lire `supabase_migrations.schema_migrations`, inventorier chaque table exposée, vérifier le flag RLS/grants/policies et relancer Security Advisor sur la véritable cible, seulement après l'accès owner et la sauvegarde. Les policies initiales reposent en partie sur les rôles locaux `user_roles`; elles ne prouvent pas le pont d'identité ni l'isolation tenant TAKATAK.

Le CI PostgreSQL exécute ces migrations sur des fixtures jetables; cela valide le comportement de ces fixtures, pas la présence des migrations ou le statut RLS dans un des trois projets Supabase. Aucun accès de base ni changement SQL LIVE n'a eu lieu.

# Reprise de continuité — 2026-12-10 18:30 EST (GPT-6.2)

Dépôt `takatakca/festiiceca`; code applicatif attesté dans le dernier smoke historique sur `db525513a31a2b7ab163056cd96eb9f95f04dd50`. HEAD documentaire au départ de ce contrôle `f143768184723bfe751ec8dadc48499822cf0393`; le commit de prise de tâche `87cdd011e62e98de3fb33969bed8b959e1e4a28f` ne modifie que WORKLOG. La comparaison GitHub entre `db525513a31a2b7ab163056cd96eb9f95f04dd50` et `f143768184723bfe751ec8dadc48499822cf0393` retourne 10 commits d'avance, avec des modifications uniquement dans `WORKLOG.md` et `docs/*.md` : aucun changement de source applicative depuis `db525513a31a2b7ab163056cd96eb9f95f04dd50`.

## Vérification LIVE répétée dans cette session

- CI application au HEAD `f143768184723bfe751ec8dadc48499822cf0393` : [48664080937](https://github.com/takatakca/festiiceca/actions/runs/48664080937) **SUCCESS**; PostgreSQL guards [48664080900](https://github.com/takatakca/festiiceca/actions/runs/48664080900) **SUCCESS**.
- Statut GitHub combiné de Vercel sur `f143768184723bfe751ec8dadc48499822cf0393` : **success**, cible [déploiement d'intégration](https://vercel.com/takatakcas-projects/festiiceca/9LjtKAK7YQCeZzvQjQchA831JDLQ). Ce statut ne fournit ni le corps de `/api/health`, ni le SHA servi par HTTP.
- Nouvelle tentative de `/api/health`, `/` et `/billets` sur `https://festiiceca.vercel.app`, ainsi que `/api/health` sur `festi-ice.ca` et `festiice.ca` : le vérificateur web signale les URL inaccessibles et `curl` renvoie `Could not resolve host`. **Cela décrit le résolveur réseau de l'environnement de contrôle; ce n'est pas une preuve que le site est hors ligne. Cela ne permet pas de re-certifier le SHA de production aujourd'hui.**
- Dernier smoke HTTP antérieur consigné par Claude Code : déploiement Vercel `dpl_Dqc234ZSotffxCqTsr42iLzEnofK`, code SHA `db525513a31a2b7ab163056cd96eb9f95f04dd50`, `/api/health` signalé `ok:true` avec `deploymentSha=db525513a31a2b7ab163056cd96eb9f95f04dd50`; pages principales desktop/mobile et API sensibles fermées en 503. Cette preuve est historique/rapportée, pas reproduite dans cette session.
- Aucun accès Vercel, Supabase ou Coolify indépendant n'est actuellement exposé dans les outils connectés de cette session. Aucun secret n'a été consulté.

## Réconciliation Supabase : trois identifiants, aucun backend autorisé confirmé

| Référence | Source vérifiée | Conclusion limitée |
|---|---|---|
| `xsozkxcnjmyjjaorkxlx` | `supabase/config.toml` actuellement lu : `project_id = "xsozkxcnjmyjjaorkxlx"` | Référence configurée dans le dépôt. Aucun message Gmail à cette ref; aucun accès Supabase à ce projet dans cette session. |
| `anyiaszbjsyrxfgjbwdt` | Notes historiques de l'agent qui avait un connecteur Supabase : projet « FESTI ICE », état ACTIVE_HEALTHY, `public` vide (0 table, 0 migration) | État seulement rapporté par cette ancienne lecture; pas re-vérifié en direct cette session. Il ne correspond pas à la ref du dépôt. |
| `cltpzjyzynvbohhfuayt` | Courriels Supabase rattachés au slug `festiiceca` : alerte de pause du 25-09-2026, confirmation de pause du 26-09-2026; 2 avis Security Advisor | Projet historique avec indice nominal fort, mais le courriel/la marque ne prouve ni la propriété actuelle, ni le tenant correct, ni qu'il s'agit du backend prévu par l'app. |

### Historique RLS de `cltpzjyzynvbohhfuayt`

- Courriel du 15-09-2026, snapshot « issues as of 13 Sep 2026 » : niveau critique, `rls_disabled_in_public`, résumé « Table publicly accessible ».
- Courriel du 22-09-2026, snapshot « issues as of 19 Sep 2026 » : le même finding est encore signalé.
- Les courriels ne nomment pas la table concernée. Les recherches Gmail re-exécutées par ref, code advisor et messages Supabase n'ont renvoyé aucune preuve ultérieure de correction, de fermeture de l'incident ou de re-test vert. L'absence de courriel n'établit pas que le problème est encore présent; son état actuel est **unknown / not rechecked live**.
- Implication officielle du finding : les tables du schéma exposé sans RLS peuvent être accessibles en CRUD via l'API publique à toute personne qui connaît l'URL du projet. Voir [Supabase Advisors](https://supabase.com/docs/guides/observability/advisors).
- Remédiation correcte à préparer (ne pas exécuter sur un projet non confirmé) : identifier la table et les grants; activer RLS; écrire les policies exactes par opération/tenant et rôles; conserver `service_role` strictement côté serveur; tester SELECT/INSERT/UPDATE/DELETE pour `anon` et `authenticated`, cas autorisés et refusés, avec fixtures isolées. Activer RLS sans politiques bloque les accès Data API de `anon`/`authenticated`; ne pas faire un `ENABLE ROW LEVEL SECURITY` aveugle. Voir [Row Level Security](https://supabase.com/docs/guides/database/postgres/row-level-security).
- Un courriel Supabase du 24-09-2026 rappelle qu'à compter du 30-10-2026, toute nouvelle table créée dans `public` nécessite des `GRANT` explicites dans la même migration. Intégrer ce contrôle aux migrations si une cible est ultérieurement autorisée.

### Fenêtre de reprise

La documentation Supabase consultée à nouveau le 10-12-2026 dit qu'un projet Free en pause peut être repris jusqu'à **un an** après la pause ([Project Pausing](https://supabase.com/docs/guides/platform/free-project-pausing)); elle indique que sur Free, la base doit être ≤1 Go, sinon il faut d'abord la transférer vers Pro ([Pause/transfer requirements](https://supabase.com/docs/guides/platform/project-transfer/pause-project)). Le courriel de 26-09-2026 contient un ancien délai de 90 jours, contredit par la documentation actuelle. Ne pas réactiver, transférer, créer une ressource facturable ni payer. Avant toute décision, l'owner doit confirmer dans le dashboard l'organisation, la taille actuelle, l'éligibilité, les backups/Storage, l'historique d'accès et le statut de sécurité. Si le projet a été mis en pause le 26-09-2026, la fenêtre d'un an aboutit vers le 26-09-2027, sous réserve des conditions actuelles et du statut réel.

## Accès aux notes et décisions propriétaire

- Gmail : les recherches ont retrouvé les deux alertes RLS (15/22 septembre), l'avis de pause (25 septembre), la confirmation (26 septembre) et l'avis global sur les nouveaux GRANT. Aucune confirmation de remédiation RLS ou d'autorisation du domaine/backend dans les recherches ciblées.
- Google Drive : l'intégration Google Drive est `DISABLED_BY_ADMIN` et `NOT_AVAILABLE`. Le document Drive de relève ne peut être lu ou modifié avec le compte disponible; il n'a pas été synchronisé.
- Pas de décision propriétaire fournie ici pour arbitrer les trois refs Supabase, restaurer le projet `cltp...`, choisir le domaine canonique ou débloquer le backend.
- Garder checkout, staff, operations write, finance, scanning et delivery recovery OFF. Pas de migration LIVE, paiement, remboursement, courriel externe, achat, DNS, ajout/modification de secret ou activation de flag.

**État : vitrine précédemment signalée LIVE sur l'alias Vercel, mais health/SHA non revalidés dans cette session; CI GREEN; commercial LIVE NON FINALISÉ. Aucun email « TERMINÉ — FestiIce ».**

---

# Addendum — Réconciliation Supabase depuis Gmail (2026-12-10)

**Nouvelle preuve documentaire :** la boîte Gmail connectée contient des avis Supabase pour un projet distinct, `festiiceca`, ref `cltpzjyzynvbohhfuayt`. Courriel « Your Supabase Project festiiceca is going to be paused » du 25 septembre 2026, puis confirmation « has been paused » du 26 septembre 2026. Il s'agit d'une piste historique à réconcilier, pas d'une confirmation que cette base est la cible LIVE actuelle ou qu'elle appartient au bon tenant.

**Alerte sécurité historique à traiter avant restauration :** deux avis Supabase datés des 15 et 22 septembre 2026 décrivent, pour ce même projet/ref, une alerte critique `rls_disabled_in_public` / « Table publicly accessible » (états du 13 et du 19 septembre). La recherche Gmail par ref et par code d'alerte n'a retourné que ces deux avertissements; aucune confirmation de correction n'a été retrouvée. La table concernée, le statut de correction et les données potentiellement exposées restent à déterminer par le propriétaire via le tableau de bord. Ne pas considérer l'alerte comme nécessairement encore active, mais ne pas reprendre la base sans audit RLS et décision de traitement.

**Trois références doivent être réconciliées avant tout choix :**
- dépôt : `supabase/config.toml` pointe sur `xsozkxcnjmyjjaorkxlx`;
- projet connecté antérieurement par le connecteur Supabase (notes Claude) : `anyiaszbjsyrxfgjbwdt`, nommé « FESTI ICE », rapporté vide (0 table, 0 migration);
- projet historique détecté dans Gmail : `cltpzjyzynvbohhfuayt`, slug `festiiceca`, mis en pause le 26-09-2026, avec les alertes RLS ci-dessus.
Aucun de ces éléments seul ne prouve la base autorisée de production. Ne pas lier les variables Vercel, réactiver, transférer, appliquer des migrations, exporter des données ou modifier RLS avant preuve de propriété, tenant, schéma et backup.

**Fenêtre de restauration :** le courriel de pause contient une mention de 90 jours; la documentation Supabase actuelle, mise à jour le 22-09-2026, indique une restauration jusqu'à un an après la pause ([Project Pausing](https://supabase.com/docs/guides/platform/free-project-pausing)). La documentation actuelle précise aussi que, sur Free, un projet en pause ne peut être repris que si sa base fait au plus 1 Go; au-delà, il faut d'abord transférer vers un plan Pro ([Pause a Pro or Team Plan project](https://supabase.com/docs/guides/platform/project-transfer/pause-project)). Comme le courriel et la documentation se contredisent sur la durée, confirmer la fenêtre exacte depuis le tableau de bord ou le support avant de planifier; si la règle actuelle s'applique, la période d'un an court approximativement jusqu'au 26-09-2027. Aucun transfert Pro, achat, paiement ni réveil de projet n'a été effectué ou autorisé.

**Recherche propriétaire/fournisseur dans Gmail :** aucune décision relative à IONOS/GoDaddy, aucun message de `takatak@muse.ai` concernant FestiIce, et aucune preuve de résolution des alertes RLS n'ont été trouvés dans les recherches ciblées de cette boîte. Cela ne prouve pas l'absence de documents dans d'autres comptes.

---

# Reprise LIVE — 2026-12-10 soir (Claude Code)

Dépôt `takatakca/festiiceca`, branche `main`. PR [#3](https://github.com/takatakca/festiiceca/pull/3) fusionnée (merge `db525513a31a2b7ab163056cd96eb9f95f04dd50`).

## Ce qui a changé depuis la note GPT-6.2 de 16:40

- **Accès Vercel rétabli** (avant : 403). Équipe `takatakcas-projects` / `team_5evutKT6yGLTYxyLNsFfl1eH`, projet `prj_qGUb3ABR8oP4OwPGUce9LF9soMAp`. Lecture des déploiements, domaines, variables (noms seulement) et erreurs runtime fonctionne.
- **Production vérifiée de bout en bout sur l'URL Vercel** : `https://festiiceca.vercel.app/api/health` renvoie `{"ok":true,"service":"festiice","deploymentSha":"db525513a31a2b7ab163056cd96eb9f95f04dd50"}` après fusion (déploiement `dpl_Dqc234ZSotffxCqTsr42iLzEnofK`, READY, target production). Avant fusion : `dpl_9PcEBvn2HxTSvr9yRJrVaptKxoBb` au SHA `fb5098d` — **rollback candidate** disponible.
- **Défaut LIVE corrigé** : `/operations` et `/operations/reviews` plantaient en production (« This page didn't load ») parce que le client Supabase lève une exception quand aucune configuration d'auth n'existe. Garde identique à `/personnel` ajoutée (`bdc28f8`). Aucun changement d'API/flag/données.
- **Smoke navigateur LIVE** (Chromium, desktop 1366 et mobile 390) : `/`, `/billets`, `/personnel`, `/operations` → 200, sans débordement horizontal. `/billets` affiche « billetterie en préparation », aucun paiement possible.
- **API sensibles LIVE fermées** : `POST /api/checkout`, `GET /api/operations/sessions`, `GET /api/operations/financial-reviews`, `POST /api/gate/redeem`, `GET /api/cron/recover-tickets` → **503**.
- **Vercel** : 0 variable d'environnement sur le projet (donc aucun secret Stripe/SMTP/Supabase en production — cohérent avec ventes OFF) ; 0 erreur runtime sur 7 jours ; seul domaine attaché : `festiiceca.vercel.app`.
- **CI `main` au merge `db52551`** : build `48657395095` SUCCESS, checkout-guards `48657395194` SUCCESS.
- **CI PR #3** : build `48657229070` SUCCESS, checkout-guards PostgreSQL `48657228595` SUCCESS, aperçu Vercel `dpl_4ziibxJPR6Pdhd7FupacK2M3AZwW` READY (health au SHA `bdc28f8`). Local : lint 0 erreur, tests Node 35/35, `build:node` OK.

## Constats nouveaux (domaines) — décision propriétaire requise

- **`festi-ice.ca` n'est pas enregistré** : DNS NXDOMAIN au registre `.ca` (CIRA), et la recherche GoDaddy indique le nom disponible à l'achat. C'est pourtant le domaine principal du README et l'adresse de contact affichée sur le site (`info@festi-ice.ca`), qui **ne peut donc pas recevoir de courriel**. Risque : n'importe qui peut l'enregistrer. Achat = dépense → non effectué, décision de Matt.
- **`festiice.ca` est enregistré** chez IONOS (NS `ui-dns`), A `209.42.24.127` → Apache **403**. Il ne pointe pas vers Vercel. Propriétaire du compte IONOS non vérifié depuis ici.
- `festiiceca.lovable.app` sert une **ancienne version** (commit Lovable `6292c53`, absent du dépôt ; `/api/health` → 404). Le projet Lovable `lovp_3nvpvyzt5a99x9zhwe1xf06602` n'est dans aucun espace Lovable accessible à ce compte.

## Backend — inchangé, toujours bloquant pour la vente

- Supabase (lecture seule) : projet « FESTI ICE » `anyiaszbjsyrxfgjbwdt` toujours **vide** (0 table, 0 migration). La référence du dépôt `xsozkxcnjmyjjaorkxlx` n'appartient à aucun projet de ce compte (probablement Lovable Cloud).
- Coolify : `https://coolify.takatak.ca` répond (302 → /login) ; aucun identifiant/accès API autorisé dans cette session → service PostgreSQL et sauvegardes toujours non inventoriés.
- Identité TAKATAK, Stripe LIVE, SMTP, QR/scan/remboursement E2E : non configurés, non testés. Tous les flags restent OFF.

## Aucune action sensible

Aucun paiement, remboursement, courriel client, migration, achat de domaine, changement DNS, création de ressource facturable, ajout de variable/secret ou activation de flag.

## Étape suivante exacte (propriétaire)

1. **Enregistrer `festi-ice.ca`** (ou confirmer `festiice.ca` comme canonique et donner l'accès DNS IONOS), puis l'ajouter au projet Vercel et pointer le DNS (A `76.76.21.21` ou CNAME `cname.vercel-dns.com` selon Vercel), vérifier TLS et `/api/health`.
2. Désigner le backend officiel (Supabase `xsozkxcnjmyjjaorkxlx` via Lovable Cloud, ou PostgreSQL Coolify) et fournir un accès en lecture + preuve de sauvegarde ; ajouter ensuite `SUPABASE_URL`/`SUPABASE_PUBLISHABLE_KEY` côté Vercel (formulaire sécurisé, jamais dans le chat).
3. Fournir Stripe (mode test d'abord) et SMTP, puis exécuter l'E2E paiement → courriel → QR → scan → remboursement avec l'accord item par item de Matt.

---

# Reprise opérationnelle — 2026-12-10 (GPT-6)

Dépôt `takatakca/festiiceca`, branche `main`. Audit FI-01–FI-30 : [docs/FI_FINALIZATION_AUDIT_2026-12-10.md](FI_FINALIZATION_AUDIT_2026-12-10.md). Notes officielles relues : `AGENTS.md`, `WORKLOG.md`, `README.md`, `docs/PROJECT_STATUS.md`, `docs/TASK_QUEUE.md`, `docs/DEPLOYMENT.md`, `docs/PRODUCTION_RELEASE.md`, `docs/STAFF_ACCESS_RELEASE.md`, `docs/DECISIONS.md`.

- HEAD vérifié avant notes : `c3698639c2a96c90ae8fa69dc78d2d464cd4f909`.
- Application CI `48458783024` SUCCESS; PostgreSQL guards `48458783137` SUCCESS.
- Commit status GitHub Vercel SUCCESS, cible [Vercel integration](https://vercel.com/takatakcas-projects/festiiceca/5tP2Ay5ov2YJ1R7NPyc2XRvAmzkd); ne prouve ni accès indépendant, ni domaine public, ni smoke HTTPS.
- Coolify host `coolify.takatak.ca` connu dans le worklog précédent; ressource PostgreSQL FESTI-ICE et sauvegardes non confirmées, accès lecture non disponible.
- Architecture toujours couplée à Supabase Auth/PostgREST; `supabase/config.toml` ref `xsozkxcnjmyjjaorkxlx`, distincte du projet connecté précédemment vide `anyiaszbjsyrxfgjbwdt`.
- Identité master TAKATAK / ClientMembership, domaine canonique .ca, SMTP réel, Stripe LIVE, QR/scan/refund E2E et rollback non certifiés.
- Drive indisponible sur Free; journalisation et handoff continués dans GitHub.
- Aucun code applicatif, secret, migration, flag, paiement, refund, DNS, déploiement manuel ou courriel externe modifié. Maintenir tous les flags sensibles OFF. Courriel de clôture interdit tant que les gates ne sont pas toutes satisfaites et que les approbations itemisées de Matt ne sont pas acquises.

**Étape suivante exacte :** obtenir accès autorisé en lecture seule à Coolify et aux sauvegardes, réconcilier backend/auth/tenant, autoriser Vercel et décider le domaine, vérifier HTTPS/health/rollback, puis exécuter les tests LIVE strictement approuvés. Ne jamais annoncer 100 % sur la seule base de CI.

---

# FESTI-ICE — Relève opérationnelle prioritaire (2026-12-06)

**Dépôt:** `takatakca/festiiceca`, branche de publication `main`. **Date:** 6 décembre 2026.
**Dernière tâche terminée:** compter sans données personnelles les billets actifs/payés, entrées validées et billets restant à présenter dans l'écran d'exploitation; rafraîchissement 45 s. Analyse d'un seul concurrent `Lepointdevente.com` et documentation des écarts.
**En cours / prochaine tâche exécutable:** identifier les accès PostgreSQL LIVE Coolify et l'état des sauvegardes, sans créer de projet payant ni appliquer de migrations sur une base inconnue; reprendre l'intégration des identités TAKATAK seulement avec un contrat et un tenant validés.

## Contrôle réel effectué
1. Lecture directe de GitHub `AGENTS.md`, `WORKLOG.md`, historique de commits, branches, PR/issues, Actions, code API/SQL/UI, `docs/TASK_QUEUE.md` et relève Drive.
2. GitHub confirme **PR #2 fusionnée** le 2026-12-06 à 13:13 UTC, merge SHA `c989f96164eac29b83d52a70ba266da9e09cadb8`; commit de synchronisation `main` `e85a501db1f3d64ab84e0ed89fb77c72bc2534bc` avant notre travail.
3. Nouvelle branche `main` claim `d074699bf14d2d26fdef785799c56a74d32300d2`; fonctionnalité `56c0146f079eadc0511f714772d552b0a40d9c1c`. Nouveau commit documentaire actuel: le SHA vivant `main` contenant cette note — le relire pour avoir le SHA final.
4. Code et PostgreSQL éphémère: Actions app `47667355304` **SUCCESS**, base `47667355343` **SUCCESS** au SHA `56c0146f079eadc0511f714772d552b0a40d9c1c`. Contrôles de rôle service_only, billets payés, non comptage de billets annulés et de commandes remboursées.
5. Vercel API pour l'équipe `takatakcas-projects` répond **403**. GitHub status affiche Vercel `success` pour `56c0146f079eadc0511f714772d552b0a40d9c1c`, mais pas d'inspection indépendante ni de preuve HTTP du domaine `.ca`. Les trois URL de santé `festiice.ca`, `festi-ice.ca`, `festiiceca.vercel.app` n'ont pu être lues par le vérificateur HTTP; ne pas déduire que l'application est active ou hors ligne.
6. Concurrent direct, sources officielles: https://lepointdevente.com/organizers/services et https://lepointdevente.com/organisateurs/services/promotions ; détail et limites dans `docs/COMPETITOR_REVIEW_2026-12-06.md`.

## Fichiers modifiés et nouveaux
`WORKLOG.md`; `src/lib/attendance-summary.ts`; `src/routes/api/operations/sessions.ts`; `src/routes/operations.tsx`; `supabase/migrations/20261206110000_operator_attendance_summary.sql`; `tests/sql/operator-attendance-assertions.sql`; `tests/attendance-summary.test.ts`; `.github/workflows/database-guards.yml`; `docs/PROJECT_STATUS.md`, `docs/TASK_QUEUE.md`, `docs/AGENT_HANDOFF.md`, `docs/DEPLOYMENT.md`, `docs/DECISIONS.md`, `docs/PRODUCTION_RELEASE.md`, `docs/COMPETITOR_REVIEW_2026-12-06.md`.

## Blocages à ne pas cacher
- **LIVE DB:** destination PostgreSQL auto-hébergée Coolify, version des migrations, backup et paramètres protégés non confirmés. Le projet Supabase vide mentionné dans l'ancien handoff n'est pas autorisé à devenir la destination par défaut.
- **Auth:** l'application dépend encore de Supabase Auth et des RPC PostgREST; identité centrale TAKATAK et appartenance `festiice` par entreprise ne sont pas intégrées et acceptées en production.
- **Vercel + DNS:** le connecteur Vercel retourne 403 sans consentement de l'équipe; le domaine officiel, le TLS et la version en ligne ne sont pas prouvés.
- **Commercial:** aucun paiement Stripe LIVE, SMTP validé, QR scan réel ou remboursement/revocation réellement exécuté avec oui de Matt par item. Tous les flags checkout, staff, scan, finance et mail doivent rester OFF par défaut.
- **Fonctionnalités concurrentes sensibles:** recherche participants par nom, codes promotionnels, billetterie gratuite et export clients nécessitent politiques de confidentialité, identité et approbations explicites. Ne pas les prétendre livrées.

## Prochaine action exacte
Vérifier le nouveau `main` SHA et les Actions déclenchées par ce commit de documentation; synchroniser Drive. Obtenir accès à la base PostgreSQL Coolify LIVE autorisée, lire seulement les schémas/migrations et sauvegardes avant de planifier toute exécution. Après validation identité/tenant et règles Matt, intégrer durablement les autorisations et vérifier l'URL HTTPS LIVE via Vercel et `/api/health` réel. **Ne jamais annoncer 100% sans les preuves.** Pas de force-push.

---

# RELÈVE PRIORITAIRE — PR #2 — 5 DÉCEMBRE 2026

Dernière tâche codée: transport SMTP-only avec approbation propriétaire par commande; aucune exécution LIVE.
Dernier SHA de code: 8ac9479c0dac75bd392c01ace95622b9bf209748; dernier SHA de documentation: relire HEAD actuel de la branche.
Branche: taktak/live-release-audit-2026-12-05. PR #2 ouverte, ne pas fusionner sans autorisation.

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

# FESTI-ICE — Latest agent checkpoint, 2026-12-05 (America/Toronto)

**Repository / branch:** `takatakca/festiiceca` / `main`.
**Last completed task:** implement explicit disabled-by-default role-sensitive API interlocks and operator UI feedback. **Last fully validated feature SHA:** `2f838f7820ba2ca4b49a155dd2f49beb38b5caa5`.
**Latest documentation commit:** this checkpoint is the current `main` HEAD. Read the exact SHA from GitHub before writing anything.
**Current task:** finish authoritative TAKATAK staff entitlement / backend trust boundary and verify the actual production URL/deployed SHA once Vercel team access is reauthorized.

## SHAs pushed in this session
1. `8259db4fc15ec23cf59059b22f64bdb7e241c9c2` — claimed WORKLOG.
2. `fb7585f52855782708f6925dc317063d9f9ce272` — new pure staff policy + tests, guard scanner, session operations, financial review GET/PATCH and smoke test.
3. `2f838f7820ba2ca4b49a155dd2f49beb38b5caa5` — operator and financial interface 503 messages.
4. Current handoff commit — read GitHub `main` head for exact SHA.

## Code and documentation touched
`src/lib/staff-feature-gates.ts`, `tests/staff-feature-gates.test.ts`,
`src/routes/api/operations/sessions.ts`,
`src/routes/api/operations/financial-reviews.ts`,
`src/routes/api/gate/redeem.ts`,
`src/routes/operations.tsx`,
`src/routes/operations_/reviews.tsx`,
`.github/workflows/ci.yml`,
`WORKLOG.md`, five required `docs/*.md`, `docs/PRODUCTION_RELEASE.md`, new `docs/STAFF_ACCESS_RELEASE.md`.

## Tests and deployment truth
- GitHub initial `main`: `91dd2c8b38af40392c5369f9e5ff93aee3f39461`; four other branches unmodified; no open PR/issues; `AGENTS.md` prohibits destructive history rewriting. Read prior `WORKLOG.md` and this document before edits.
- **Feature SHA `2f838f78` app CI `47593802053` SUCCESS, SQL `47593801875` SUCCESS**. Node tests cover absent/non-boolean interlocks and each privileged flag; SSR checks closed PATCH and GET APIs. Verify new docs commit CI separately.
- Vercel team `takatakcas-projects`: fresh list request returned **403**. Called official `authorize_team_access`, which generated a single-use owner consent URL valid 10 minutes. Recheck only after authorization; don't repeat forbidden requests unchanged. Last previously confirmed deployment READY: `dpl_Ex7zuABDkkocV35An5qMo6n3x8uv` at previous SHA `91dd2c8b`. No public-domain deployment proof for new code; direct DNS test was blocked in runtime.
- Supabase connector list_projects: five accessible projects; named `FESTI ICE` project `anyiaszbjsyrxfgjbwdt` is ACTIVE_HEALTHY but **no `public` tables or migrations**, not the repo-config ref `xsozkxcnjmyjjaorkxlx`. No changes applied.
- Master TAKATAK docs `TAKATAK_V1_TENANT_ISOLATION_AUDIT.md` prescribe Supabase session → master profile → active ClientMembership, server-scoped tenancy; FESTI-ICE does not have that proven bridge. Explicit environment interlocks are a temporary additional defense, not an authentication replacement.
- Google Drive technical handoff https://docs.google.com/document/d/1adqsb88_NGVUja-YCtEnE-f-rjxMabo2AeRp8zLvwsU/edit , to sync after this commit.

## Blockers / required access
1. **Owner Vercel team consent** to restore connected scope, then verify current source deployment and real `/api/health` response on approved custom hostname. No custom `.ca` domain previously attached.
2. **Authoritative Supabase** project identification, verified backups, correct migrations and keys in protected environment, no billable project creation.
3. **TAKATAK central identity** and product-level tenant entitlement integration and two-tenant denial tests. Do not enable STAFF_ACCESS/SCANNER/OPERATIONS/FINANCE flags until signed-off.
4. **Stripe/Resend** real staging test of payment, email, QR admission, full refund and revoke. The checkout and delivery recovery flags remain OFF.
5. Weather rebooking and email-overdue manual review remain unfinished.

## Exact next action
Read `AGENTS.md`, `WORKLOG.md`, this handoff and `docs/STAFF_ACCESS_RELEASE.md`. Verify branch head, GitHub Actions for documentation commit, and Vercel access after user consent. Resolve official Supabase source and TAKATAK membership contract; test auth/tenant/role deny matrix against approved staging before enabling any operations or scanner. Complete real Stripe/Resend/QR lifecycle and domain HTTPS verification; keep sales OFF until verified.

---

# 2026-10-28 — Latest continuity checkpoint (second development task)

**Repo:** `takatakca/festiiceca`; **branch:** `main`; **agent:** GPT-6.
**Last completed task:** safe Stripe Checkout hold compensation after failed/ambiguous provider response.
**Currently in progress / next:** actual backend, domain and centralized identity integration; staging E2E Stripe/Resend/QR, then monitored delivery recovery schedule.

**Session's pushed SHAs, in order:**
1. `58939dbb8eaede912c8d2a4f860223382ba8db67` — first WORKLOG claim.
2. `dbfa31344dcd4dc312175f2d061b42a74467a0bd` — bounded email recovery code.
3. `3d969875e437fce58b80439d422b47a467ed3c02` — first documentation/Drive handoff.
4. `147c498b1b8c53376dbb08ac072d745e68356264` — second WORKLOG claim.
5. `8bd6e0b4cba5e7856e138cd6e6d457e70ce30806` — Stripe compensation state safety, verified tests.
6. **This handoff commit** — read latest HEAD of main for its exact SHA, then verify corresponding Actions/Vercel. Never assume the prior feature SHA is the current branch head.

**Files changed in second task:** `WORKLOG.md`, `src/lib/checkout.server.ts`, `src/lib/checkout-compensation.ts`, `tests/checkout-compensation.test.ts`, all five required docs, `docs/PRODUCTION_RELEASE.md`; first task also modified `src/lib/ticket-email-recovery.ts`, `src/routes/api/cron/recover-tickets.ts`, `tests/ticket-email-recovery.test.ts`, `.github/workflows/ci.yml`.

**Checks executed:** latest code SHA `8bd6e0b4cba5e7856e138cd6e6d457e70ce30806`; GitHub Actions application `40739976622` SUCCESS and ephemeral PostgreSQL `40739977433` SUCCESS; Vercel project `prj_qGUb3ABR8oP4OwPGUce9LF9soMAp` deployment `dpl_7KxRRbqgrjLHJ8ykm7CKgcpAhBMa` READY at exact SHA. Earlier recovery code `dbfa3134` has successful CI `40739247114`/`40739246902` and Vercel READY `dpl_Hs4nMusEPqa6vvuS7UvDPdCNrQtp`. Confirm new docs commit separately.

**Error/risks fixed:** previous Checkout cleanup freed inventory when network failure left Stripe session creation ambiguous. Corrected: release only if no Stripe call attempted or the specific session has status expired returned by Stripe. Unknown creates retain the 45-min DB hold to prevent overbooking; staff reconciliation still needed for genuinely uncertain payments.

**Remaining blockers:** Supabase authoritative ref mismatch; no approved central TAKATAK tenant/product claims; .ca domain not attached; no public HTTPS verified; no Stripe/Resend/QR vendor E2E; Vercel READY is a deployment status not proof of public commerce. Provider metadata and secrets must not be exposed; no production DB migration has been applied. New sales `FESTIICE_CHECKOUT_ENABLED=false`, finance writes `FESTIICE_FINANCE_REVIEW_WRITES_ENABLED=false`, and delivery recovery `FESTIICE_DELIVERY_RECOVERY_ENABLED=false` until onboarding passes. No scheduler is running for email recovery.

**Google Drive continuity note:** https://docs.google.com/document/d/1adqsb88_NGVUja-YCtEnE-f-rjxMabo2AeRp8zLvwsU/edit — created because no prior FESTI-ICE technical handoff could be found (other search results were Havana video registers). Read/update it after the latest GitHub commit.

**Exact next action:** verify main HEAD, actions and Vercel same SHA, test public HTTPS only once the .ca canonical domain is approved; identify backed-up real Supabase instance, obtain approved TAKATAK central entitlement and Stripe/Resend staging vendor credentials, perform paid→email→QR→refund verification, then enable feature flags only with proof. Keep client projects independent and avoid force-push/history rewriting.

---

# ÉTAT DE RELÈVE PRIORITAIRE — 28 OCTOBRE 2026

**Source de vérité:** `takatakca/festiiceca`, branche `main`; lire le HEAD GitHub après cette note. **Agent:** GPT-6. **Date:** 2026-10-28 (America/Toronto).
**Dernière tâche terminée:** récupération bornée des billets QR pour les commandes payées non marquées « courriel envoyé », sans renvoi automatique après l'expiration de l'idempotence Resend.
**Tâche actuelle/prochaine:** valider le domaine officiel et le vrai backend, puis activer en environnement de test le planificateur authentifié; tester Stripe → Resend → QR, aucune ouverture de ventes avant validation.

## Commits poussés (séquence de cette reprise)
1. `58939dbb8eaede912c8d2a4f860223382ba8db67` — claim WORKLOG avant codage.
2. `dbfa31344dcd4dc312175f2d061b42a74467a0bd` — nouvelles routes, politiques d'idempotence et tests, push `main`.
3. **Commit final de documentation :** utiliser le SHA actuel de `main` (le document est inclus dans ce commit; l'agent doit vérifier le HEAD).

## Fichiers modifiés
`WORKLOG.md`;
`src/lib/checkout.server.ts`;
`src/lib/ticket-email-recovery.ts`;
`src/routes/api/cron/recover-tickets.ts`;
`tests/ticket-email-recovery.test.ts`;
`.github/workflows/ci.yml`;
`docs/PROJECT_STATUS.md`, `docs/TASK_QUEUE.md`, `docs/AGENT_HANDOFF.md`, `docs/DEPLOYMENT.md`, `docs/DECISIONS.md`, `docs/PRODUCTION_RELEASE.md`.

## Vérifications exécutées et résultats
- Github HEAD initial `0acf57c2`; vérifié 5 branches, aucune PR ni issue ouverte; lu `AGENTS.md`, ancien handoff, WORKLOG et Actions.
- Commit `dbfa31344dcd4dc312175f2d061b42a74467a0bd`, CI applicative `40739247114` **SUCCESS**; SQL PostgreSQL `40739246902` **SUCCESS**; tests Node vérifient fenêtres <23h, token privé, futur/invalides, et smoke SSR vérifie l'API fermée par défaut.
- Vercel déploiement cible production `dpl_Hs4nMusEPqa6vvuS7UvDPdCNrQtp` **READY** pour exactement `dbfa31344dcd4dc312175f2d061b42a74467a0bd` (vérifié par liste de déploiements); domaine Vercel seul `festiiceca.vercel.app`, aucun `.ca` autorisé; `live:false`. **Aucun test HTTP de l'URL publique finale** ni paiement réel confirmé.
- Resend documentation vérifiée : ses clés Idempotency-Key ne protègent qu'une période de 24h (https://resend.com/docs/dashboard/emails/idempotency-keys); un buffer de 1h est appliqué. Sans validation externe au-delà de 23h, aucun renvoi automatique.
- Google Drive : aucune ancienne relève dev FESTI-ICE identifiable; document créé/lu et mis à jour https://docs.google.com/document/d/1adqsb88_NGVUja-YCtEnE-f-rjxMabo2AeRp8zLvwsU/edit. Les registres vidéo sont conservés, inchangés.
- Aucun accès ni mutation au Supabase de production; aucun secret lu ou publié; aucun ordonnanceur créé.

## Limites de mise en production
1. Déterminer la base source autorisée: `supabase/config.toml` indique `xsozkxcnjmyjjaorkxlx`, mais le projet connected FESTI ICE `anyiaszbjsyrxfgjbwdt` est un projet différent/anciennement vide. Sauvegarde et migrations explicites nécessaires.
2. TAKATAK master auth + séparation des tenants et rôles de produit non vérifiées. Supabase local `user_roles` n'est pas preuve de permission centrale.
3. Aucun domaine `.ca` attaché à Vercel; `festiice.ca` vs `festi-ice.ca` encore non résolu; SSL/HTTP public non vérifié.
4. Les fournisseurs Stripe et Resend, les secrets runtime, le sender et les essais paiement → QR → contrôle des billets ne sont pas intégrés/acceptés en production.
5. Récupération courriel `GET /api/cron/recover-tickets` **fail-closed** tant que `FESTIICE_DELIVERY_RECOVERY_ENABLED` n'est pas `true` + `FESTIICE_DELIVERY_RECOVERY_SECRET` secret serveur >=32 caractères + config de livraison validée. Pas de cron Vercel programmé : ne pas lancer à vide.
6. Le pointage des achats et la résolution financière restent désactivés. `FESTIICE_CHECKOUT_ENABLED=false`, `FESTIICE_FINANCE_REVIEW_WRITES_ENABLED=false`.
7. Retards de courriels de plus de 23h : **revue humaine** obligatoire et politique d'envoi à définir; ne jamais prétendre que tous les emails sont livrés.

## Action exacte suivante
Comparer le HEAD GitHub, les deux workflows déclenchés par le commit documentaire, le Vercel SHA READY et le vrai `/api/health` HTTPS après validation du domaine. Identifier le vrai Supabase avant migrations. En staging autorisé, configurer les fournisseurs, les entitlements TAKATAK, l'ordonnanceur et le secret de récupération; tester un paiement et email réels jusqu'au contrôle QR et à la révocation. Actualiser ce document + Google Drive à chaque livraison.

---

# FESTI-ICE — Current agent handoff

**Updated:** 2026-10-16, America/Toronto.
**Repository:** `takatakca/festiiceca` | **Default/publish branch:** `main`.
**Most recent implementation commit before this handoff:** `cb8fd28e3c40b43b97603ca5180c7247ea8e1e07`.
**Last pushed commit after docs:** the live GitHub `main` HEAD containing this document (check SHA from GitHub; avoid stale guesses).
**Last completed task:** implement human review resolution with written reason, role-verified and audited DB transition, guarded server PATCH and functional admin UI.
**Task currently in progress:** verify exact deployed Git SHA and customer-facing HTTPS, then validate authorized TAKATAK identity, Supabase and Stripe/Resend integrations.

## Files changed in this session
- `WORKLOG.md` claim and close.
- `supabase/migrations/20261016210000_financial_review_resolution.sql`.
- `tests/sql/financial-review-resolution-assertions.sql`.
- `.github/workflows/database-guards.yml`, `.github/workflows/ci.yml`.
- `src/routes/api/operations/financial-reviews.ts`.
- `src/routes/operations_/reviews.tsx`.
- `docs/PROJECT_STATUS.md`, `docs/TASK_QUEUE.md`, `docs/AGENT_HANDOFF.md`, `docs/DEPLOYMENT.md`, `docs/DECISIONS.md`, `docs/PRODUCTION_RELEASE.md`.

## Verified work and commands
- Read `AGENTS.md`, `WORKLOG.md`, this handoff/queue, GitHub `main` commits/branches/code tree, GitHub Actions, open PRs/issues (none), latest Vercel deployments.
- Added SQL migration with `resolve_financial_review(uuid,uuid,text,text)` service-role-only, actor ADMIN/SUPER_ADMIN database role re-check, row lock, immutable decision on replay, reason/time/actor audit.
- Added PostgreSQL 17 disposable integration assertions verifying authorization denial, reason validation, successful review, replay immutability, no payment ledger mutation, and no public RPC execution.
- Added server API PATCH, checking `FESTIICE_FINANCE_REVIEW_WRITES_ENABLED=true`, approved backend, Origin, Bearer JWT, roles, strict payload; web page has genuine submit, error, refresh.
- CI semantic lint/tests, Node SSR smoke and Vercel SSR build already passed on `49bf06cf`. The newer `cb8fd28e` CI and SQL runs were still progressing at the time documentation was authored. Recheck them before marking latest all-green.
- Vercel newest observed `READY` = `dpl_BtNDZxtMSu3HTvNdtV4Maj87wqpD` at `9e74fa87`; this is older than the latest application code. Vercel explicit deployment was previously rejected HTTP 403 for team `takatakcas-projects`. Do not represent older READY as latest.
- No migration applied to production; no actual payment or customer-facing HTTPS request confirmed.

## Known blockers and access needed (never print secrets)
1. **Vercel deployment:** organization `takatakcas-projects` access had HTTP 403. Git integration may run but not observed matching final SHA. Need authorized team access and existing Git connection verification, not bypass.
2. **Supabase:** code `supabase/config.toml` ref `xsozkxcnjmyjjaorkxlx` differs from named connected empty FESTI ICE ref `anyiaszbjsyrxfgjbwdt`. No proof to migrate either; first identify canonical production DB and take a backup. Never create a billable project.
3. **Identity:** local Supabase `user_roles` is legacy scaffold, not an approved tenant-scoped TAKATAK master identity entitlement. This must be verified before any finance write is enabled.
4. **Domain:** Vercel only listed `festiiceca.vercel.app` and no custom `.ca` hostname. Legacy docs reference `festi-ice.ca` while request uses `festiice.ca`. No real public HTTP/TLS proof.
5. **Vendors:** Stripe test/live and Resend verified sender not configured/tested here, no completed paid order -> email QR -> staff scan -> refund E2E. No production financial authorization.
6. **Remaining product work:** weather postponements, rescheduling, retry-after-webhook-window delivery, tenant-scoped operations, accurate published schedule and accessibility/mobile acceptance.

## Deployment truth
GitHub code pushed, isolated CI checks run, Vercel last observed READY only for older `9e74fa87`; no proof of latest code online or official domain reachable. Sales `FESTIICE_CHECKOUT_ENABLED` OFF; finance review writes `FESTIICE_FINANCE_REVIEW_WRITES_ENABLED` OFF.

## Exact next action
Fetch `main` commit and both CI job statuses; fix regressions if any. Check same-SHA Vercel READY, resolve authorized team access, attach verified official domain, GET public HTTPS `/api/health`. Determine authoritative Supabase backend and approved TAKATAK tenant/user mapping before applying migrations in a reviewed test environment; then verify Stripe/Resend/QR operational lifecycle. Finish and update this handoff after each authorized commit. No force pushes.

## Validation and exact continuation after fixing route structure

- Previous feature status in this handoff is superseded by: **commit `2499eba57510735679f4752740728260f725369c` app CI `38961413268` SUCCESS and disposable PostgreSQL CI `38961413271` SUCCESS**.
- Root cause of intermediate app CI failures: PATCH handler was initially placed outside TanStack Start's `server.handlers` and then the server scope lacked a closing brace. Correct code now registers GET and PATCH inside `server.handlers` and parses/lints successfully. App smoke asserts `PATCH /api/operations/financial-reviews` responds 503 with feature flag off.
- Vercel list last returned READY for **older** SHA `9e74fa87`, deployment `dpl_BtNDZxtMSu3HTvNdtV4Maj87wqpD`. No exact-SHA deployment or public domain verification for feature SHA. Previous authorized team create-deployment returned 403; do not claim success and do not bypass.
- **Precise next action:** fetch newest GitHub main and both Actions results, verify Vercel Git deployment permission and current exact SHA, then public `/api/health` on approved canonical domain. Only after correctly identifying/authorizing Supabase master backend and TAKATAK entitlements may authorized personnel apply `20261016210000_financial_review_resolution.sql` and enable `FESTIICE_FINANCE_REVIEW_WRITES_ENABLED` in a protected environment; payments remain disabled pending E2E. Update this handoff once more after completing a new task.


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

## Fresh continuation — 2026-12-11 (main CI/Vercel status settled; public proof still blocked)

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

## Fresh continuation — 2026-12-11 (main e7ba44a CI/Vercel green; public health unresolved)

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

## Fresh continuation — 2026-12-11 (main 7d2878 CI/Vercel green; public GET still blocked)

- Exact `main` HEAD rechecked immediately before this checkpoint: `7d2878c4bd7852249be9bdf9e55970a5e3c5f3c1`, commit message `docs(festiice): record 12:46 EST live recheck`, commit time `2026-12-11T17:48:39Z`, parent `157e741adbe5b4465465432497af79fd33b1f92e`. This main commit changes only the four documentation paths in this addendum.
- **Main CI: PASS on this exact SHA.** Application CI [48840372558](https://github.com/takatakca/festiiceca/actions/runs/48840372558) and PostgreSQL guard [48840372842](https://github.com/takatakca/festiiceca/actions/runs/48840372842) completed with `success` on push for `7d2878c4bd7852249be9bdf9e55970a5e3c5f3c1`. These are code/build and isolated PostgreSQL fixture checks; they do not prove production DB, tenant or backup state.
- **Main Vercel status: SUCCESS on this exact SHA.** GitHub combined status context `Vercel` is `success`, target [7Vkz6CpS2F69tgoSrY3WELc61QF2](https://vercel.com/takatakcas-projects/festiiceca/7Vkz6CpS2F69tgoSrY3WELc61QF2). This confirms the commit-associated integration signal, not independently observed production HTTP behaviour or served SHA.
- **PR #5:** remains the only open PR, `open / draft / unmerged`, latest metadata `mergeable=true`; head `272f2bd41c3e8d99eede66bdb0c958da7f3484d5`, base `f094c57c1b6725db3f161480c49ea0b507a4f6ad`. PR app CI [48815085215](https://github.com/takatakca/festiiceca/actions/runs/48815085215), DB guard [48815085241](https://github.com/takatakca/festiiceca/actions/runs/48815085241), and Vercel PR preview [7GFN99kp6D6wSX9rgSN7pdAHRY42](https://vercel.com/takatakcas-projects/festiiceca/7GFN99kp6D6wSX9rgSN7pdAHRY42) are SUCCESS; preview status is not production proof. Compare PR head to current main: main is 28 commits ahead; PR head is 3 commits ahead (diverged); main-only changed paths are exactly the four documentation files. PR #5 owns `WORKLOG.md`, package/lock files, favicon, security headers, page routes, server and tests. Leave its branch, code, `WORKLOG.md` and draft status untouched; do not merge, rebase or cherry-pick.
- **Public LIVE proof (read-only, repeated this continuation):** `curl -sS -L` GET requests to `https://festiiceca.vercel.app/api/health`, `https://festiiceca.vercel.app/`, `https://festiiceca.vercel.app/billets`, `https://festiice.ca/api/health`, `https://festi-ice.ca/api/health`, and `https://www.festiice.ca/api/health` all returned curl exit 6, `Could not resolve host`, HTTP 000. Web verifier also cannot open those public URLs or the current Vercel deployment target. No public DNS answer, HTTP response/status/body, health JSON or served `deploymentSha` was obtained. This is a resolver/verifier limitation, not proof the site is down.
- **Vercel provider status:** public status page reads `All Systems Operational`, including DNS, CDN, Functions and YUL1, and records no incidents on Dec 11, 2026 ([status page](https://vercel.statuspage.io/)). This only rules out a declared broad platform incident; it does not certify this project's own deployment, hostname or health endpoint.
- **Provider access and Drive:** Google Drive remains `DISABLED_BY_ADMIN`, `NOT_AVAILABLE`, `installed=false`; no Drive actions/tools are available and no Drive note was read, edited or synced. **This checkpoint is GitHub-only, not synced to Drive.** Vercel and Supabase are `ENABLED / AVAILABLE` in plugin discovery but `installed=false`; no provider-native project tools are exposed in this session.
- **Precise owner/operator blocker and next action:** (1) If Vercel is the authoritative host, grant the connected account Viewer/read-only permission on team `takatakcas-projects` and project `festiiceca` (project ID `prj_qGUb3ABR8oP4OwPGUce9LF9soMAp`), including deployment/domain metadata, runtime logs and non-secret environment metadata; OR (2) provide the authoritative Coolify FESTI-ICE application/service UUID, PostgreSQL resource ID, and read-only migration inventory, schema/tables, RLS/policies/grants and backup/restore metadata. Owner must explicitly confirm canonical domain (`festiice.ca`, `festi-ice.ca` and `www` alias) and authoritative production DB/project/tenant. After access/decision, read actual production deployment SHA and public `/api/health`, reconcile migrations/RLS/grants/backups, verify TAKATAK master identity and `festiice` tenant entitlement, and carry out only separately item-authorized Stripe LIVE → SMTP → ticket/QR issuance → gate scan → refund/revocation → rollback acceptance. Do not share secrets or personal data.
- **Release state and guardrails:** no email (including completion email), purchase, payment, refund, personal-data approval/sharing, DNS edit, secret access/change, production migration/restore, manual deployment/promotion, feature-flag activation or PR mutation was performed. Keep checkout, sales, staff, operations, finance, gate scanning and recovery OFF pending independent LIVE/DB/identity verification and itemized owner approvals. **Not 100% LIVE / not commercially finalized:** repository CI and commit-associated Vercel status are green; public HTTP/served SHA, authoritative production database/tenant/security and full transactional acceptance remain unverified.



---

## 2026-12-14 successor gate — MochaHost/cPanel read-only is authoritative

Drive hosting decision O-18 keeps FESTI-ICE on MochaHost/cPanel unless explicitly changed by the owner. The next hosting step is therefore **not** a Vercel/Coolify deployment action.

Before any build, sync or restart, obtain authenticated read-only inventory for the existing FESTI-ICE cPanel Node application and record:
- app identifier/name and account scope;
- exact application/document root;
- Node version;
- Passenger/Application Manager configuration;
- startup file/command;
- mapped hostname(s);
- current release/build identifier;
- served Git SHA when available;
- non-secret environment variable names/presence only;
- rollback mechanism and previous release source;
- restart mechanism for documentation only.

If any of app/path/startup/release identity is missing, keep runtime status UNKNOWN. Do not use the historical `festiice-deploy.tar.gz`, Vercel commit status, or an old Vercel alias response as a substitute for cPanel release identity.

After inventory, read-only public verification is limited to `/`, `/api/health`, and `/billets`. No cPanel write, restart, deployment, DNS change, DB action, secret access, payment/refund, email/send or feature-flag activation is authorized by this gate.

Detailed successor record: `docs/LIVE_VERIFICATION_2026-12-14.md`.
