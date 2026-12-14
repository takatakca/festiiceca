# FestiIce — continuation audit du 14 décembre 2026

Ce document complète les notes précédentes sans modifier la branche de PR #5, la PR #6, ni `WORKLOG.md`. Les étapes 1 à 3 sont documentées dans `docs/AGENT_HANDOFF.md`; les étapes 4 à 6 ci-dessous constituent la suite de cette reprise. Aucun changement de code, secret, DNS, configuration provider, donnée de production ou flag commercial n'est autorisé dans cette passe.

## Cycle 4/6 — HEAD, CI terminée, Vercel status et disponibilité LIVE

- Dépôt confirmé : `takatakca/festiiceca`, branche `main`, HEAD `2a3004cf10338e32321b2e5c159ad3bb3909efe5`; commit documentaire `docs(festiice): record live access blocker and handoff cycle 3`.
- App CI #189 [49243664030](https://github.com/takatakca/festiiceca/actions/runs/49243664030) : `completed / success`; job `build` et toutes les étapes terminales SUCCESS.
- PostgreSQL guards #155 [49243664078](https://github.com/takatakca/festiiceca/actions/runs/49243664078) : `completed / success`; le job utilise PostgreSQL 17 isolé et des fixtures jetables. Ce résultat ne certifie pas la base LIVE, ses migrations, RLS, grants, tenants ni ses sauvegardes.
- Statut combiné GitHub sur ce SHA : contexte `Vercel` = `success`, cible [9yfweLWpM7nXPkLSEC8NYNPQMaE2](https://vercel.com/takatakcas-projects/festiiceca/9yfweLWpM7nXPQMaE2). Il s'agit du statut d'intégration lié au commit, pas d'une preuve du déploiement production, des domaines/alias, des logs ou du SHA servi.
- Contrôle direct en lecture seule avec curl sur `https://festiiceca.vercel.app/api/health`, `https://festiiceca.vercel.app/billets`, `https://festiice.ca/api/health`, `https://www.festiice.ca/api/health` et `https://festi-ice.ca/api/health` : chaque hôte a produit `curl: (6) Could not resolve host`, HTTP `000`, aucune adresse distante. Le vérificateur web n'a pas non plus pu ouvrir ces URL. Cela indique une limite de résolution/observabilité depuis cet environnement; cela ne prouve pas que le service est en panne.
- Branch governance : l'API GitHub rapporte `protected=false`, `protection.enabled=false`, required checks off/vides. Seul un propriétaire/admin peut corriger cette configuration.
- PR #5 reste open/draft/unmerged, mergeability false, branche de l'auteur active; PR #6 reste open/draft. Les deux sont laissées intactes. Recherche des issues ouvertes : aucune issue ouverte retournée.
- Action sûre de ce cycle : collecte et publication de preuves horodatables dans ce suivi. Aucun code/configuration/production n'a été modifié.

- Publication du suivi cycle 4 : commit `e3cb8866fe51a980f30e29a9ea62fb72e13c10c5`. App CI #190 [49243977756](https://github.com/takatakca/festiiceca/actions/runs/49243977756) et PostgreSQL #156 [49243977942](https://github.com/takatakca/festiiceca/actions/runs/49243977942) sont tous deux `completed / success`; les jobs `build` et `checkout-guards` ainsi que toutes les étapes sont terminés avec succès. Le statut Vercel GitHub sur ce commit est également `success`, cible [63fCJo5VorvZm7khtooa6wxsySHN](https://vercel.com/takatakcas-projects/festiiceca/63fCJo5VorvZm7khtooa6wxsySHN).

## Cycle 5/6 — audit statique du workflow, des lockfiles et du contrat SMTP

- Sur le `main` vérifié après cycle 4, `package.json` déclare Vite `8.1.5`; le root et l'entrée installée de `package-lock.json` indiquent `8.1.5`; le root de `bun.lock` indique aussi `8.1.5`. Ces valeurs concordent pour Vite sur `main`.
- Le workflow `.github/workflows/ci.yml` effectue `npm install --no-audit --no-fund`, puis `npm ci --dry-run --ignore-scripts --no-audit --no-fund`. Son commentaire indique que le lock npm historique est désynchronisé et qu'il est mis à jour dans le runner. Conclusion : la CI verte ne prouve pas un `npm ci` propre depuis le lock commité sans mutation préalable.
- Sur la branche PR #5 (`272f2bd41c3e8d99eede66bdb0c958da7f3484d5)), `package.json` et `package-lock.json` déclarent/ installent Vite `8.1.7`, mais `bun.lock` déclare Vite `8.4.2`. Divergence confirmée; elle appartient à la branche active de l'auteur, qui reste intacte.
- Le modèle d'environnement du document PR #6 utilise `SMTP_HOST`, `SMTP_PORT`, `SMTP_USER`, `SMTP_PASSWORD`, `SMTP_FROM`. Le runtime `src/lib/smtp-delivery-policy.ts` lit plutôt `FESTIICE_SMTP_HOST`, `FESTIICE_SMTP_PORT`, `FESTIICE_SMTP_USERNAME`, `FESTIICE_SMTP_PASSWORD`, `FESTIICE_TICKET_FROM_EMAIL`, avec `FESTIICE_SMTP_ENABLED=true`, `FESTIICE_OUTBOUND_EMAIL_ENABLED=true` et `FESTIICE_MATT_MASTER_REF` (>=8 caractères). Le flux de récupération requiert séparément `FESTIICE_DELIVERY_RECOVERY_SECRET` (>=32 caractères) si ce flux est autorisé.
- Action sûre : vérification comparative des manifestes, lockfiles, workflow et clés d'environnement; publier les écarts pour l'auteur. Aucun lockfile ni document de PR n'a été modifié.

- Publication du suivi cycle 5 : commit `7e8eb3d1aa66e207192a7bdbc50f33aa3df8bbab`. App CI #191 [49244315957](https://github.com/takatakca/festiiceca/actions/runs/49244315957) et PostgreSQL #157 [49244315918](https://github.com/takatakca/festiiceca/actions/runs/49244315918) sont tous deux `completed / success`; Vercel GitHub commit status `success`, cible [539PxJNGLdFcdLuTqauVQix2CfPt](https://vercel.com/takatakcas-projects/festiiceca/539PxJNGLdFcdLuTqauVQix2CfPt).

## Cycle 6/6 — vérification finale des accès externes, Drive et état de gouvernance

- Relecture finale du HEAD `7e8eb3d1aa66e207192a7bdbc50f33aa3df8bbab` : app CI #191 et DB #157 sont terminales `success`; statut Vercel lié au commit `success`. Cela ne donne toujours pas accès à l'environnement/déploiement production natif.
- GitHub branch API : `main.protected=false`, `protection.enabled=false`, required checks `enforcement_level=off`, aucune liste de contexts/checks. Aucune modification de governance n'a été tentée; action réservée à l'owner/admin.
- PR #5 [ouverte/draft](https://github.com/takatakca/festiiceca/pull/5), head `272f2bd41c3e8d99eede66bdb0c958da7f3484d5`, `mergeable=false`; PR #6 [ouverte/draft](https://github.com/takatakca/festiiceca/pull/6), head `8abc0344769c721caa349ad54e327f3405a0b519`. Aucune revue, approbation, fusion, rebase ou modification de leurs branches.
- Recherche Plugin Management Google Drive : statut exact `DISABLED_BY_ADMIN`, installation `NOT_AVAILABLE`, `installed=false`. Aucun connecteur Drive utilisable; aucune lecture/écriture/synchronisation Drive n'a eu lieu. Un administrateur doit réactiver la disponibilité du connecteur.
- Inventaire des outils de cette session : aucun connecteur Vercel ni Coolify exposé. Le statut Vercel des commits est l'unique preuve provider-liée accessible; aucune métadonnée provider-native de production, mapping de domaines, logs runtime, cible DB, backup/restore ou served SHA n'a été consulté.
- Dernière tentative HTTP en lecture seule, avec `curl -sSIL --max-time 8` : `https://festiiceca.vercel.app/api/health`, `https://festiiceca.vercel.app/billets`, `https://festiice.ca/api/health`, `https://www.festiice.ca/api/health`, `https://festi-ice.ca/api/health`. Pour chaque hôte, `curl: (6) Could not resolve host`, HTTP `000`, IP distante vide. Le vérificateur web n'a pas davantage pu ouvrir les URL. Ceci constate un blocage DNS/observabilité dans cet environnement, pas une panne démontrée.
- **Blocage externe exact à lever :** accès de lecture seule au projet Vercel `takatakcas-projects / festiiceca` (project ID `prj_qGUb3ABR8oP4OwPGUce9LF9soMAp`), avec deployments, alias/domaines et logs; **ou** UUID de l'application/service FestiIce Coolify + ressource PostgreSQL faisant autorité, schéma/migrations/RLS/grants et métadonnées backup/restore. Il faut aussi confirmer le domaine canonique et la base de production réellement authoritative.
- **Prochaine étape précise du propriétaire :** faire fournir l'accès Viewer susmentionné et confirmer domaine/base canonique; depuis un réseau indépendant fournir status/TLS/headers/body de `/`, `/api/health`, `/billets` et le SHA effectivement servi. L'administrateur GitHub doit activer branch protection et exiger la revue ainsi que checks app/DB/deployment; l'administrateur workspace doit réactiver Google Drive. L'auteur PR #5 doit réaligner Bun/npm lockfiles et vérifier un install propre; l'auteur PR #6 doit corriger les variables SMTP/recovery du template. Garder les deux PR drafts jusqu'aux corrections et revues de leurs auteurs.
- L'identité TAKATAK issuer/audience/JWKS/membership tenant, l'état SQL LIVE/RLS/grants/backup/restore, Stripe LIVE/webhook, SMTP handshake sans envoi, ticket/QR scan et rollback ne sont pas certifiés. Conserver checkout, staff/finance, gate scanning et recovery OFF.

Aucun courriel, achat, paiement, remboursement, commande, secret, changement DNS, déploiement/promotion manuelle, migration/restauration LIVE, activation de flag, partage de données client, PR review/approval/merge ou reset n'a été effectué. Conclusion de six cycles documentés : dépôt et CI vérifiés; déploiement public et backend LIVE restent non certifiés à cause des accès externes et du chemin de résolution/observabilité.

## Garde-fous constants

- Aucun courriel envoyé ou préparé.
- Aucun achat, paiement, remboursement ou commande.
- Aucun secret lu/copier/écrit, aucun changement DNS ou déploiement manuel.
- Aucun reset, aucune fusion/approbation/rebase de PR, aucune migration ou restauration LIVE.
- Garder checkout, staff/finance, gate scanning et ticket recovery fermés tant que les propriétaires n'ont pas fourni les preuves et approbations prévues dans les notes du projet.


---

## Refill successor — independent read-only recheck, 14 December 2026

**Claim / scope record (docs-only):** 2026-12-14 | GPT-6 | `docs/readonly-recheck-2026-12-14` → no PR opened | **blocked: authoritative LIVE/provider access** | Re-read the repository handoff, repeated independent GitHub/code/route/security/SEO/accessibility/performance checks, and recorded this exact evidence in this audit only | next: obtain the owner/admin decisions and read-only Vercel or Coolify/PostgreSQL evidence listed below, then repeat the LIVE gates.

This successor used the existing FestiIce audit and did not duplicate PR #5 or PR #6. `WORKLOG.md` was deliberately left untouched because PR #5 includes it and remains an active draft by its existing author. PR #5 and PR #6 branches, bodies, statuses and reviews were not modified. No new PR was opened. This note is committed on a separate documentation branch and is **not merged to main**; it does not authorize a production or Coolify deployment.

### 23 independent verifiable read-only checks completed; second pass repeated

The following checks were executed as distinct read-only requests/inspections, then key results were checked again in a second pass:

1. Searched the `takatakca` GitHub repositories for FestiIce and identified `takatakca/festiiceca`.
2. Inspected repository root contents and the recursive tree at the current main commit.
3. Re-read `AGENTS.md` and its work-log/active-PR guardrails.
4. Re-read the first 40 lines of `WORKLOG.md`; its latest entry remains 2026-12-11 and PR #5 still owns that file.
5. Re-read `docs/CONTINUATION_AUDIT_2026-12-14.md` and reconciled the existing six-cycle record with this refill.
6. Re-read `docs/AGENT_HANDOFF.md`, `docs/PROJECT_STATUS.md` and `docs/TASK_QUEUE.md` for the existing handoff, blockers and queued decisions.
7. Re-read `docs/DEPLOYMENT.md` and `docs/DECISIONS.md` for provider/domain/database/security decisions.
8. Read the current main commit list and separately fetched the exact HEAD commit metadata and changed-file list.
9. Read the current main branch ref and branch inventory, including the `protected` property.
10. Fetched PR #5 metadata independently, including draft/state/head/base/mergeability.
11. Fetched PR #6 metadata independently, including draft/state/head/base/mergeability.
12. Fetched the changed-file list for PR #5 and confirmed it includes `WORKLOG.md`, package/lockfiles, server/header/route code and tests.
13. Fetched the changed-file list for PR #6 and confirmed it is a documentation-only implementation-pack file.
14. Queried the repository's open issues list, then repeated the query; no open issue was returned.
15. Read the exact main commit combined status and the individual check-runs endpoint.
16. Fetched the app workflow run and its job steps for the current main SHA.
17. Fetched the database-guard workflow run and its job steps for the same main SHA.
18. Compared PR #5 and PR #6 branch histories against main; both remain separate/diverged, so no merge, branch update or duplicate PR was attempted.
19. Inspected `package.json`, `package-lock.json`, `bun.lock`, and the CI workflow's install commands and lockfile comments.
20. Inspected `vercel.json`, `src/server.ts`, the health, checkout, Stripe webhook, gate-redeem and financial-review routes, plus the SMTP and staff feature-gate policies.
21. Inspected the root/home/ticket route metadata, image alt attributes, `robots.txt`, web manifest, route/test inventory and image-asset sizes.
22. Re-ran public GET probes for the homepage, health, ticket route, both candidate canonical-domain health URLs, the `www` candidate, and Coolify.
23. Repeated the HEAD, PR, issue and CI checks for this second-verification pass before writing this note.

### Exact repository, SHA and CI evidence

- Repository: `takatakca/festiiceca`, public; default branch `main`.
- Main HEAD: `1d4d1d3f48a7fbad67f0be11f5b3c498422f5d4a`; commit message: `docs(festiice): record final access blockers and cycle 6`; timestamp `2026-12-14T08:29:37Z`; parent `7e8eb3d1aa66e207192a7bdbc50f33aa3df8bbab`. The commit changed only `docs/CONTINUATION_AUDIT_2026-12-14.md` (13 additions, 1 deletion). GitHub reports this commit as unsigned (`verified=false`, reason `unsigned`).
- Application CI run #192: [49244637845](https://github.com/takatakca/festiiceca/actions/runs/49244637845), completed `success` on the exact main SHA. Its `build` job's install, locked-install dry run, SMTP-only source check, semantic lint, payment-readiness tests, server build, SSR/closed-checkout smoke and Vercel SSR output verification steps all completed successfully.
- PostgreSQL guard run #158: [49244637803](https://github.com/takatakca/festiiceca/actions/runs/49244637803), completed `success` on the exact main SHA. Its disposable PostgreSQL 17 fixtures covered checkout transaction guards, full-refund/QR revocation, slot operation roles/audit, ticket redemption, attendance reporting, financial exception/review controls and one-time SMTP approval records without sending messages. This is CI fixture evidence only—not evidence about the authoritative LIVE database, production migrations, RLS, grants, backups or restore.
- GitHub combined status on the exact SHA: `success`, context `Vercel`, description `Deployment has completed`, target [Vercel commit status](https://vercel.com/takatakcas-projects/festiiceca/5dfp6C3Q2fVDi6vNj5eCkodZNAxh), updated `2026-12-14T08:30:07Z`. This is the commit-associated integration signal only. No production deployment details or actual served SHA were inspected.
- Main branch endpoint: `protected=false`. A separate branch-protection read returned exactly `403 Resource not accessible by integration`; therefore required-review/check rule details were not accessible in this pass.
- Two reads of the open-issues collection returned an empty list. This does not imply that PR work is closed.

### PR and duplicate-work guard

- [PR #5](https://github.com/takatakca/festiiceca/pull/5) remains **open / draft / unmerged**. Head `272f2bd41c3e8d99eede66bdb0c958da7f3484d5` (`claude/hopeful-hopper-m9ztac`), base `f094c57c1b6725db3f161480c49ea0b507a4f6ad`; current API state `mergeable=false`, `mergeable_state=dirty`. It modifies `WORKLOG.md`, `bun.lock`, `package-lock.json`, `package.json`, favicon, security-header middleware, home/ticket routes, server and security tests. Leave its owner, branch, files and draft state intact.
- [PR #6](https://github.com/takatakca/festiiceca/pull/6) remains **open / draft / unmerged**. Head `8abc0344769c721caa349ad54e327f3405a0b519` (`phase2/festiice-implementation-pack-20261213`), base `1c2ffbcfb37941611f05df4470deae6b8c0a06fb`; current API state `mergeable=true`, `mergeable_state=clean`. Its only changed file is `docs/PHASE2_IMPLEMENTATION_PACK_2026-12-13.md`. Leave that active documentation PR intact as well.
- No comments, reviews, approvals, merges, rebases, cherry-picks, labels or PR mutations were made. No new PR was created.

### Public routes and Coolify probe — exact observed result

Read-only GET attempts were made for:
- `https://festiiceca.vercel.app/`
- `https://festiiceca.vercel.app/api/health`
- `https://festiiceca.vercel.app/billets`
- `https://festiice.ca/api/health`
- `https://www.festiice.ca/api/health`
- `https://festi-ice.ca/api/health`
- `https://coolify.takatak.ca/`

Every request ended before HTTP because the resolver could not resolve the hostname. Exact Coolify output:

```text
curl: (6) Could not resolve host: coolify.takatak.ca
CURL_HTTP=000 REMOTE_IP= EFFECTIVE=https://coolify.takatak.ca/
CURL_EXIT=6
```

The same exact curl error class was returned for each of the six public FESTI-ICE host/route probes, with the relevant hostname, `CURL_HTTP=000`, empty remote IP and `CURL_EXIT=6`. **No HTTP 503 was observed.** No DNS answer, HTTP response, response body, TLS handshake, health JSON or served `deploymentSha` was received. This is a resolver/observability blocker from this execution environment, not proof that the site or Coolify is down.

### Static security and release-gate review

- `src/routes/api/health.ts` returns only `ok`, `service=festiice` and a deployment SHA sourced from `VERCEL_GIT_COMMIT_SHA` / `APP_GIT_SHA`; its own comment says HTTP 200 proves handler reachability, not checkout or Supabase/Stripe integration.
- Checkout checks the `paymentConfigured()` gate first and returns 503 when closed; it then checks the exact configured origin, JSON content type, body size and strict Zod payload.
- Stripe webhook code verifies the request signature, persists financial exceptions for manual review, reconciles full refunds and returns retryable errors on failed fulfillment.
- Gate redemption verifies staff feature enablement, approved Supabase project binding, JWT, staff role and QR format before redemption. Finance read/write has separate staff feature gates and ADMIN/SUPER_ADMIN checks.
- Staff access is globally default-closed unless `FESTIICE_STAFF_ACCESS_ENABLED=true`; secondary feature flags must also be explicitly true. SMTP transport requires SMTP-specific config and master identity reference; individual ticket email also requires a matching, unexpired, unclaimed and unsent order/recipient approval. No credential values or secrets were read.
- CI's application workflow uses `npm install` before `npm ci --dry-run --ignore-scripts` and explicitly comments that the historical npm lockfile is out of sync and updated in the runner. A green CI run therefore does not demonstrate a clean install directly from the committed lockfile without that preceding install step.
- Main `vercel.json` contains the TanStack Start framework and `npm run build:vercel` command but no security headers. Main `src/server.ts` normalizes SSR errors but does not add global response security headers. PR #5 proposes the header middleware/tests, but that work is **not merged or live by this evidence**.
- The repository includes 15 Supabase SQL migrations, but the production destination has not been authoritatively identified and there is no live migration ledger/RLS/grant/back-up comparison. CI uses disposable PostgreSQL fixtures only.

### SEO, accessibility and performance review (static only)

- Root, homepage and ticket route provide French-Canadian language/title/description plus Open Graph title/description/type and Twitter card metadata.
- No canonical URL or social preview image meta was found in the inspected root/home/ticket route metadata. No sitemap file was present in the current tree. `public/robots.txt` allows major crawlers and all other user agents.
- `public/manifest.webmanifest` defines the French-Canadian standalone web app and 192/512 icons.
- Static inspection found `lang="fr-CA"`; all 7 inspected homepage `img` elements have an `alt` attribute; ticket page inspection found 5 labels, 5 `aria-label` attributes and 4 `role="status"` elements. This is not an axe/WCAG audit; no Playwright/axe/Lighthouse test suite was found in the project tree.
- The largest inspected source images are approximately 148–382 kB (hero 324 kB; map 382 kB; train 363 kB). There are lazy-loaded below-fold images, but no current public TTFB/Core Web Vitals/Lighthouse result could be measured because the hostnames did not resolve.

### Drive result

A Library search for FestiIce/Festi Ice returned no matching file in the searched Library index. A separate plugin-directory read identified Google Drive as `DISABLED_BY_ADMIN`, `NOT_AVAILABLE`, `installed=false`; no Drive tools/actions were exposed. **No Drive note was read, changed or synchronized.** This checkpoint is GitHub-only and is not synced to Drive.

### Remaining risks and owner decision queue

1. **P0 — canonical release authority:** Matt/owner must explicitly confirm the authoritative hosting provider and canonical hostname (`festiice.ca` or `festi-ice.ca`, including whether `www` is canonical). No DNS change or domain purchase was attempted.
2. **P0 — hosting read access:** grant Viewer/read-only access to the actual Vercel team/project with deployments, domains, runtime logs and non-secret metadata; alternatively provide the authoritative Coolify FestiIce application/service UUID and read-only access to the corresponding resource inventory. No Coolify project/service ID was provided or inferred.
3. **P0 — database authority:** owner must identify the authoritative production database/project and FestiIce tenant, then provide read-only migration ledger, schema/table inventory, RLS/policies/grants and backup/restore metadata. Existing Supabase reference mismatch remains unresolved; do not select an empty or unverified project by name.
4. **P0 — identity:** verify the TAKATAK master issuer/audience/JWKS and explicit `festiice` tenant membership/role contract before any staff/finance/gate access.
5. **P0 — branch governance:** owner/admin must inspect and enable appropriate `main` protection, required app/DB/deployment checks and review policy. Current branch endpoint says `protected=false`; the integration cannot read the protection resource.
6. **P1 — build reproducibility:** reconcile and commit consistent npm/Bun lockfiles and verify clean install from the committed lock without a prior mutating `npm install`.
7. **P1 — security and SEO:** review/merge the active security-header work only through its current PR owner; add canonical and social preview metadata after the domain decision, then generate/verify sitemap.
8. **P1 — UX acceptance:** run automated and manual keyboard/screen-reader/focus/contrast/mobile checks; run Lighthouse or equivalent from a working independent network.
9. **P0 — transaction lifecycle:** after authoritative DB/tenant/provider access and separate Matt approvals, test Stripe test/LIVE webhook binding, SMTP connection verification without sending, ticket QR issue/delivery, one-time gate redemption, full/partial refund handling, and rollback. These tests have not been run against production.
10. Keep checkout/sales, staff operations, finance writes, gate scanning and ticket recovery disabled until the evidence and per-action approvals are complete. Do not share secrets in chat or repository.

### Explicit no-write record and state

No email was sent or drafted; no purchase, payment, refund, order, or paid test was made; no secret or protected production environment value was read; no database/DNS/configuration/feature-flag change, migration, restore, production deployment, Coolify write, restart, deletion, or service action was performed. No assumed Matt decision was used. No PR, review, comment, approval or branch belonging to PR #5/#6 was modified.

**State: NON FINALIZED.** The current repository build, isolated database guards and GitHub Vercel commit context are green. Public site routes, production served SHA, authoritative production deployment/DB/tenant/security and real transaction/rollback acceptance remain unverified because required provider access and working public resolution are unavailable. Drive is not synchronized.


### Final second-pass recheck — documentation branch provider signal

- Documentation branch commit checked: `4534c1a3b2d2d6d57ad706ffa77121e9f06b3a24`; its Vercel GitHub context returned **`failure`**, exact description **`Deployment rate limited — retry in 24 hours.`**, target `https://vercel.com/takatakcas-projects?upgradeToPro=build-rate-limit`, timestamp `2026-12-14T14:00:37Z`.
- This status belongs to the non-main documentation branch commit; it does not provide a production deployment SHA or establish a production outage. The main-branch Vercel status remained `success` on `1d4d1d3f48a7fbad67f0be11f5b3c498422f5d4a`. No Vercel retry, paid upgrade, or deployment action was requested or performed.
- Second pass reconfirmed main HEAD `1d4d1d3f48a7fbad67f0be11f5b3c498422f5d4a`; PR #5 remains open/draft/dirty and PR #6 remains open/draft/clean; the open non-PR issue list remains empty. The documentation branch contains only this audit-file change. No branch belonging to PR #5/#6, no main ref, and no production resource was changed.
- Corrected Coolify probe transcript (verbatim):

```text
curl: (6) Could not resolve host: coolify.takatak.ca
CURL_HTTP=000 REMOTE_IP= EFFECTIVE=https://coolify.takatak.ca/
CURL_EXIT=6
```

