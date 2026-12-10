## Release correction and operations counters — 2026-12-06

**Latest verified repository state:** PR #2 was **merged on 2026-12-06 at 13:13 UTC** (merge SHA `c989f96164eac29b83d52a70ba266da9e09cadb8`) and npm/Bun locks subsequently synchronized at `e85a501db1f3d64ab84e0ed89fb77c72bc2534bc`. Older handoff text saying "PR #2 is open" is historical and superseded by this section.

**Delivered independent improvement:** read-only, privacy-preserving admission totals for staff operations, inspired by a *single verified competitor*, Lepointdevente.com. Implementation SHA `56c0146f079eadc0511f714772d552b0a40d9c1c`. GitHub Actions app `47667355304` **SUCCESS**, database `47667355343` **SUCCESS**. GitHub Vercel integration status also reports **SUCCESS** for this code SHA, but no independent authorized Vercel API or public domain HTTP proof. See `docs/COMPETITOR_REVIEW_2026-12-06.md`.

**Production blockers unchanged:** the approved Coolify PostgreSQL LIVE deployment and restored database have not been identified, current app still requires Supabase Auth/PostgREST, TAKATAK identity and tenant rights are unverified, `.ca` HTTPS has not been confirmed, live Stripe/SMTP/QR/refund have not been exercised with item-by-item Matt consent. New SQL `20261206110000_operator_attendance_summary.sql` remains unapplied to LIVE. The service must not claim "100% complete", paid sales enabled or attendance metrics online merely from CI.

**No external customer communications, payments, refund, migration, hosting purchase, or feature-flag enablement occurred in this work.**

### Migration en attente : `20261206110000_operator_attendance_summary.sql`

Ordre fonctionnel : après `orders`, `tickets` avec état VALID/USED/REFUNDED/VOID, `time_slots` et les rôles de service de la plateforme approuvée. La fonction SQL `operator_slot_attendance(uuid[])` expose uniquement des nombres, et seulement au service_role. L'API de sessions existante valide JWT et rôle staff et demeure fermée sans `FESTIICE_STAFF_ACCESS_ENABLED=true`. Ne pas appliquer sur Supabase nommé FESTI ICE vide ni une base inconnue; le PostgreSQL LIVE Coolify et sa compatibilité Auth/RPC restent à identifier. Aucun courrier, charge, remboursement ou migration LIVE n'a été exécuté.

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

## Release interlocks: staff endpoints

See `docs/STAFF_ACCESS_RELEASE.md`. By default `GET /api/operations/sessions`, `PATCH /api/operations/sessions`, `GET/PATCH /api/operations/financial-reviews` and `POST /api/gate/redeem` answer HTTP **503** even if an old local Supabase account carries an apparently powerful role. Staff UI reports a disabled feature. **Do not enable flags solely because the local roles exist.**

`FESTIICE_STAFF_ACCESS_ENABLED=true` is the master interlock. Additional explicit flags: `FESTIICE_OPERATIONS_WRITES_ENABLED`, `FESTIICE_FINANCE_REVIEW_READS_ENABLED`, `FESTIICE_FINANCE_REVIEW_WRITES_ENABLED`, `FESTIICE_GATE_SCANNING_ENABLED`. All absent/false in unverified environments. They require a real approved central TAKATAK membership bridge, staging authorization tests and matching Supabase project.

Vercel scope 403 was verified in December; owner consent is required before listing production again. The old October READY cannot be reused as proof of this new SHA.

## 2026-10-28 — Stripe: ambiguous session creation is not a safe release condition

- GitHub pushed `147c498b1b8c53376dbb08ac072d745e68356264` (WORKLOG claim), `8bd6e0b4cba5e7856e138cd6e6d457e70ce30806` (compensation code/tests).
- `src/lib/checkout.server.ts`: a potentially completed Stripe Checkout creation can lose its HTTP response. The server **keeps** the existing 45-min hold if creation was attempted but the session outcome is unknown; it does NOT release capacity speculatively. When a session ID is known, the server expires the exact Stripe session and verifies returned `status=expired` and matching `id` before calling service-only `cancel_checkout_order`.
- `src/lib/checkout-compensation.ts` and `tests/checkout-compensation.test.ts`: deterministic regression tests for pre-attempt cancellation, uncertain response, verified expiration, wrong session and wrong status.
- CI `40739976622` (application Node tests, lint, builds/SSR) and `40739977433` (isolated PostgreSQL) **SUCCESS** at `8bd6e0b4cba5e7856e138cd6e6d457e70ce30806`.
- Vercel `dpl_7KxRRbqgrjLHJ8ykm7CKgcpAhBMa` production-target **READY** at the same SHA `8bd6e0b4cba5e7856e138cd6e6d457e70ce30806`. Not proof of a public `.ca` website or real payment test.
- Earlier handoff `3d969875` and Drive handoff: https://docs.google.com/document/d/1adqsb88_NGVUja-YCtEnE-f-rjxMabo2AeRp8zLvwsU/edit . Note the final documentation SHA is later; the next agent should resolve it from the current `main`.
- No live Supabase changes, no Stripe charges, no customer data, no new domain or deployment override, no recurring job enabled. Sales and financial admin writes remain OFF.

**Operational rollback behavior:** Post-Stripe network uncertainty keeps inventory held for its database TTL (45 minutes) instead of releasing immediately. If Stripe returns a session ID even with an invalid Checkout redirect URL, cleanup attempts expiration; only a response with matching `cs_...` and `status=expired` allows the DB cancellation. This prevents inventory overselling while a potentially payable checkout exists. No live Stripe request was executed in this session.

## 2026-10-28 — Récupération privée de courriels de billets

Endpoint `GET /api/cron/recover-tickets` : **non planifié et fermé par défaut**. Paramètres nécessaires après validation de production :
- `FESTIICE_DELIVERY_RECOVERY_ENABLED=true` pour autoriser l'appel;
- `FESTIICE_DELIVERY_RECOVERY_SECRET` : clé privée aléatoire >=32 caractères, envoyée via `Authorization: Bearer …` depuis un scheduler privé approuvé;
- variables Supabase/Stripe/Resend et sender validés déjà requis par `fulfillmentConfigured()`.

L'endpoint retourne un résumé sans coordonnées client : `{attempted,delivered,failures,overdue}`. Trois commandes maximum par invocation, payées depuis >=2 minutes et <23 heures; clé Idempotency-Key existante réutilisée. Si `failures>0`, HTTP 503; sinon 200. Les dossiers `overdue` ont besoin d'une intervention humaine afin de ne pas dépasser les 24 heures de rétention d'idempotence fournisseur. Une configuration Vercel Cron est volontairement omise tant que le projet/domaine autorisé et les secrets n'ont pas été validés. **N'ajouter aucune valeur de secret à GitHub.**

GitHub `dbfa3134`, Actions `40739247114` et `40739246902` **SUCCESS**. Vercel READY cible production au SHA exact : `dpl_Hs4nMusEPqa6vvuS7UvDPdCNrQtp`; projet encore `live:false` et domaine `.ca` non configuré. Docs Drive agents: https://docs.google.com/document/d/1adqsb88_NGVUja-YCtEnE-f-rjxMabo2AeRp8zLvwsU/edit. Test HTTPS sur domaine officiel manquant.

# FESTI-ICE — Deployment and operations

**Updated:** 2026-10-16. Repo `takatakca/festiiceca`, branch `main`.

## Hosting actually discovered
- Vercel project ID `prj_qGUb3ABR8oP4OwPGUce9LF9soMAp` under team `team_5evutKT6yGLTYxyLNsFfl1eH` (`takatakcas-projects`). GitHub pushes to `main` automatically trigger production-target deployments. No manual deployment is needed for normal commits.
- Updated Vercel framework to `tanstack-start`, `buildCommand=npm run build:vercel`, install `npm ci --no-audit --no-fund`, Node 24, output auto-detected. `vercel.json` tracks corresponding repository configuration. SSR API must remain supported: no `dist` static-only configuration.
- Latest confirmed READY: `dpl_8JqFuufvKAy9Jm7RZYmSgXr1Fojk` at SHA `0114b084633970aa0847eadc5b1beec9abe63feb`. Inspector: https://vercel.com/takatakcas-projects/festiiceca/8JqFuufvKAy9Jm7RZYmSgXr1Fojk
- Vercel reported aliases `festiiceca.vercel.app`, `festiiceca-takatakcas-projects.vercel.app`, `festiiceca-git-main-takatakcas-projects.vercel.app`; protected by team SSO. Not proof that custom domain works.
- Independent optional self-hosted Coolify/Contabo target: `Dockerfile.coolify` runs `npm ci`, `npm run build:node`; Node runtime `PORT=8080`, `HOST=0.0.0.0`. Not verified live on Coolify/MochaHost.

## Commands / CI
- `npm ci --no-audit --no-fund`
- `node --experimental-strip-types --test tests/payment-readiness.test.ts`
- `npx eslint . --rule 'prettier/prettier: off'` (legacy baseline)
- `npm run build:node` for Docker, `npm run build:vercel` for Vercel; GitHub CI verifies both and `.vercel/output/config.json`.
- `/api/health` returns `{ok:true,service:"festiice",deploymentSha:<sha|null>}`. 200 proves HTTP application handler only, not upstream Stripe/database integration.
- GitHub workflow `lockfile-sync.yml` automatically commits `bun.lock` and `package-lock.json` after manifest changes if installs/tests/build pass; no force pushes. Vercel Git integration deploys each `main` commit.

## Required production variables (protect secrets at Vercel; never paste values into Git)
`FESTIICE_APPROVED_SUPABASE_PROJECT_REF` (actual reviewed Supabase project), `SUPABASE_URL`, `SUPABASE_SERVICE_ROLE_KEY`, `SUPABASE_PUBLISHABLE_KEY`, `STRIPE_SECRET_KEY`, `STRIPE_WEBHOOK_SECRET`, `FESTIICE_PAYMENT_MODE=test|live`, `FESTIICE_CANONICAL_ORIGIN`, `RESEND_API_KEY`, `FESTIICE_TICKET_FROM_EMAIL`. Set `FESTIICE_CHECKOUT_ENABLED=false` until staged positive paid-order, email, capacity and staff scan tests pass. When pausing sales, keep webhook fulfillment credentials so previously-paid orders can still complete.

## Launch and rollback gates
1. Verify domain ownership/canonical origin (conflicting `festiice.ca` and `festi-ice.ca`) and DNS/SSL; protect staging with SSO, approve deliberate public access at the custom domain.
2. Verify Supabase project ref in code versus connected account (not equal). Back up before applying/reviewing migrations and test RLS/RPC scopes.
3. Test Stripe signatures, test payments, duplicate webhooks, expired hold race, refunds, payment-to-QR and delivery replays; staff-specific scanner tests.
4. Confirm exact deploy SHA in `/api/health`, HTTPS GET `/` and `/billets`, no secrets in output, and rollback mechanism. A `READY` build alone is not proof of customer-facing launch.
5. If errors occur, set checkout OFF; continue processing already-paid webhooks and reconcile unsettled orders. Roll back Vercel from its deployment history without destructively rolling back paid tickets/data.

**Public website domain status:** not verified. **Vercel production-target build:** READY at `0114b084`. **Ticket sales:** not activated.

## 2026-10-16 follow-up — dependency and security gates

- The Vercel project `prj_qGUb3ABR8oP4OwPGUce9LF9soMAp` has no project-level environment keys configured according to its inspected inventory (values were not decrypted). A Vercel `READY` SSR build cannot execute a live paid checkout without trusted Supabase/Stripe/Resend settings.
- Hardened Stripe signature tests execute within `FESTI-ICE CI` and SQL-specific checkout/refund tests execute in ephemeral PostgreSQL 17 (`.github/workflows/database-guards.yml`).
- Migration order after verified project identification, backup and review: existing `20261014190000_checkout_transactional_foundation.sql`, then `20261016150000_checkout_session_guards.sql`, then `20261016160000_stripe_full_refund_reconciliation.sql`. All remain unapplied to production.
- The `FESTIICE_CHECKOUT_ENABLED` variable blocks **new** sales, not webhook settlement and refunds for previous orders. The payment processing readiness requirements exclude Resend availability; the email worker checks Resend separately and webhook returns a retryable response if ticket delivery fails.
- Customer-readable time slots filter out session starts within five minutes of the server's Québec local clock, and the database hardening trigger independently validates the same cutoff.
- Keep SSO protection until a public domain and DNS are authorized and verified. Query `/api/health` over the resulting HTTPS hostname; compare the returned SHA to GitHub and Vercel.

## October 16 — operations module

- Route `/operations` lists future dates/slots after an authorized staff login; direct `GET/PATCH /api/operations/sessions` rejects requests without approved Supabase project and server role. Writes require a verified operator role, Origin, approved status and reason, plus a transactional audit record.
- New migration after checkout and refund migrations: `supabase/migrations/20261016170000_operational_slot_controls.sql`. Apply ONLY to the correctly identified and backed-up FESTI-ICE database.
- Operational changes use the exact same PostgreSQL advisory slot lock as checkout holds. Reopening refuses elapsed, test/unpublished, non-active or out-of-sales-period sessions. Do not mutate production without full dedicated-role and TAKATAK entitlement verification.
- `38943418966` GitHub application CI and `38943418754` database guard suite passed at `4ce8b291`; Vercel `dpl_1H2dz3MCR2dFaQYCLpQy1SX6t66X` READY with matching SHA. **No public domain or payment launch verified.**

## 2026-10-16 — Gateway and financial exception migrations

After the correctly identified database is backed up and prior migrations are present, review and apply in order:
`20261016183000_secure_ticket_redemption.sql` then
`20261016193000_financial_event_review_ledger.sql`.
The first refuses any scanner token unless the authenticated actor has an approved staff role, order is paid, ticket is active and today's Montréal local date matches the purchased open session; locks align with full-refund transaction. Public roles cannot execute the RPC. The second introduces an RLS-protected private ledger of signed Stripe disputes, partial refunds and unknown refund events with durable idempotence.

The authorized operator can read exceptions at `/operations/reviews` via an ADMIN/SUPER_ADMIN-only API. The page has no action to refund customers. Current Vercel production variables and the real Supabase identity/project have NOT been verified: application build success does not make finance or scanning live.

`database-guards.yml` now runs (1) the original legacy-style fixtures with QR/finance hardening, and (2) a **second isolated Postgres database** applying the actual foundation checkout RPC migration, then transaction tests of pricing, holds, paid QR issuance, replay, cancellation and capacity. Both do not touch real production or Supabase.

## Final verification and deployment access blocker — 2026-10-16

- `fed69b87e62391332e1cdb91c3262c7d6922f9dc` passed both GitHub checks: `38956624758` (application) and `38956624629` (disposable PostgreSQL).
- At last check, the newest Vercel deployment listed `READY` is `dpl_HGJMfSNBZnrYWuHhoyAiumDgQgxx` for **older** SHA `41871005e8f971e39444939547025e1c5df03550`. No Vercel READY proof for latest SHA was returned.
- An authorized-scope explicit deployment request to existing team `team_5evutKT6yGLTYxyLNsFfl1eH`, project `prj_qGUb3ABR8oP4OwPGUce9LF9soMAp`, targeting production from `main`, failed with **HTTP 403 forbidden**, access to `takatakcas-projects` denied. No deployment was created and no force or bypass attempted. A team-authorized Vercel connection/CI credential is required to publish later commits. Git integration may resume separately; always verify actual SHA and public HTTPS.

## Incident et vérifications du 16 octobre (dernière reprise)

- Version GitHub validée en CI: `9b3182d8`, app `38957983237`, PostgreSQL `38957983184`, réussis. Le commit final de documentation est à vérifier séparément.
- Vercel projet `prj_qGUb3ABR8oP4OwPGUce9LF9soMAp`: dernière version READY retournée par le connecteur `dpl_Bhs6FEcmhLA5xUeoP7473c2kMFAv`, SHA ancien `e69cfccf`. POST déploiement explicite antérieur: HTTP 403 scope `takatakcas-projects`. Ne pas le répéter sans changement d'autorisation.
- Liste des domaines du projet: uniquement `festiiceca.vercel.app` (vérifié au sens de configuration Vercel), aucun domaine `.ca`. Le HTTP/HTTPS public et le hash déployé ne sont pas validés.
- Migration non déployée `20261016200000_checkout_session_compensation.sql` après toutes les migrations de billetterie précédentes. Vérifier l'ID Supabase et une sauvegarde avant toute application.
- Pour une erreur lors de la création de Stripe Checkout: le serveur expire d'abord la session Stripe active; ensuite il libère la réservation, même si le rattachement Stripe à la commande a échoué. Ne pas libérer si l'expiration ne peut pas être confirmée. Le webhook de paiement demeure indépendant de la panne du fournisseur de courriels.

## Admin-only financial review decisions — 2026-10-16

New migration, **not applied to any live Supabase project:** `20261016210000_financial_review_resolution.sql`, dependent on `20261016193000_financial_event_review_ledger.sql` and existing `user_roles`. It adds a review reason and service-role-only RPC for audited REVIEWED/DISMISSED status. No money movement. PostgreSQL CI tests role restriction, reason audit and replay safety.

`GET /api/operations/financial-reviews` remains restricted to ADMIN/SUPER_ADMIN. `PATCH` additionally requires `FESTIICE_FINANCE_REVIEW_WRITES_ENABLED=true` on the server, a verified Supabase project, same Origin, valid JWT, ADMIN/SUPER_ADMIN and a database re-check. The flag defaults OFF: do not configure it until the central TAKATAK entitlement bridge, correct tenant and authorized production credentials are tested.

Vercel most recent observed READY `dpl_BtNDZxtMSu3HTvNdtV4Maj87wqpD` points to older `9e74fa87`. No latest-code/public `.ca` proof. To release: authorized Vercel team access, Git SHA match, public HTTPS `/api/health` match, then vendor E2E in an approved test environment.

## Verified final implementation — 2026-10-16

- **Last green feature commit:** `2499eba57510735679f4752740728260f725369c`. GitHub app CI run `38961413268` completed SUCCESS (semantic lint, all unit tests, Node SSR smoke including default-disabled PATCH, Vercel output build). PostgreSQL CI run `38961413271` completed SUCCESS (payment/QR/refund/manual-review integration, least-privilege checks).
- Earlier commits `cb8fd28e`, `3b9e69ca`, `c385dc0d` had SSR handler registration/brace mistakes. Fixed correctly by `2499eba5`: PATCH is nested under `server.handlers` and both scopes close. Do not reinstate any failed route structure.
- No source deployment to Vercel can be confirmed for `2499eba5`. The last listed READY remains `dpl_BtNDZxtMSu3HTvNdtV4Maj87wqpD` at older Git SHA `9e74fa87`; manual Vercel team deploy authorization previously returned HTTP 403. No official domain attached or public response verified.
- Default-disabled config must remain: `FESTIICE_FINANCE_REVIEW_WRITES_ENABLED=false` (or absent), `FESTIICE_CHECKOUT_ENABLED=false`. No Supabase application migrations have been applied to a verified live environment, and no real financial transaction was tested.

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


## 2026-12-10 — Live storefront verification recorded after PR #3 / PR #4

- **Code revision checked by the production smoke reported in GitHub handoff:** `db525513a31a2b7ab163056cd96eb9f95f04dd50`; Vercel production deployment `dpl_Dqc234ZSotffxCqTsr42iLzEnofK` recorded READY. The handoff reports `/api/health` returning `{ok:true,service:"festiice",deploymentSha:"db525513..."}`, plus Chromium desktop (1366px) and mobile (390px) checks for `/`, `/billets`, `/personnel`, `/operations`, `/operations/reviews` and HTTP 503 for checkout/staff/finance/gate/recovery APIs. This evidence is sourced from the agent report merged through PR #4; it was not independently reproducible with this session's web/browser access.
- The repository's documentation-only main HEAD is now `9e01d47c9fe6cb139d232dea20d57ce11f3f46b7` (PR #4 merge); GitHub app CI `48658093714` and DB CI `48658093863` are SUCCESS at that exact SHA. GitHub Vercel commit status is SUCCESS with target https://vercel.com/takatakcas-projects/festiiceca/FXRn3NsLP8wHyw7eEsNeE1CVDnMM; public health has not been independently re-queried after the docs-only merge.
- Vercel inventory recorded in the handoff: 0 project environment variables, 0 runtime errors during the preceding 7-day window, and only `festiiceca.vercel.app` attached. No Supabase, Stripe or SMTP production credentials are configured according to that inventory; new ticket purchases and sensitive staff APIs remain closed (503).
- Custom domains remain unresolved: `festi-ice.ca` reported unregistered/NXDOMAIN and available for purchase; `festiice.ca` registered at IONOS and pointed to Apache `209.42.24.127` (403), not Vercel. No purchase or DNS mutation is authorized/performed here. Domain selection and registrar access remain owner actions.
- Backend remains unresolved: repo ref `xsozkxcnjmyjjaorkxlx` does not match the previously accessible empty project `anyiaszbjsyrxfgjbwdt`; the authorized Coolify database service and verified backup/restore are not inventoried. TAKATAK tenant authorization, Stripe test/production and SMTP setup are not certified.
- Do not enable `FESTIICE_CHECKOUT_ENABLED`, staff/operations/finance/gate/recovery flags or claim full commercial launch until destination/backup, central identity, provider E2E and rollback pass. No payment, refund, email, migration, purchase, DNS edit, secret change or manual deployment was done.


## 2026-12-10 18:30 EST — latest Vercel / code / RLS evidence

- GitHub comparison `db525513a31a2b7ab163056cd96eb9f95f04dd50...f143768184723bfe751ec8dadc48499822cf0393` shows only `WORKLOG.md` and documentation changes; no application source changed after `db525513a31a2b7ab163056cd96eb9f95f04dd50`.
- Application CI `48664080937` and PostgreSQL guard CI `48664080900` both SUCCESS at `f143768184723bfe751ec8dadc48499822cf0393`; GitHub Vercel combined status success points to https://vercel.com/takatakcas-projects/festiiceca/9LjtKAK7YQCeZzvQjQchA831JDLQ.
- Fresh public check attempted for `https://festiiceca.vercel.app/api/health`, home, billets and both .ca health URLs. The web tool reported inaccessible; direct curl returned `Could not resolve host`. This is an observer DNS limitation, not proof of an outage. The last production health response recorded by Claude Code remains the earlier deployment `dpl_Dqc234ZSotffxCqTsr42iLzEnofK` at source SHA `db525513a31a2b7ab163056cd96eb9f95f04dd50`.
- Supabase source ID remains `xsozkxcnjmyjjaorkxlx`; the prior empty project ref is `anyiaszbjsyrxfgjbwdt`; the historical Gmail project `cltpzjyzynvbohhfuayt` is `festiiceca`, paused 2026-09-26, with RLS warnings on 2026-09-15 and 2026-09-22. Do not pick a backend or restore on project name alone.
- Security Advisor finding `rls_disabled_in_public` can allow public API CRUD when RLS is off. Follow the RLS guide with scoped policies and four-operation allow/deny tests, not a blind enablement. New public tables since 2026-10-30 also need explicit grants in migrations (Supabase email warning 2026-09-24).
- Current Supabase pausing doc says one year to restore; on Free the DB must be <=1GB, otherwise transfer to Pro. Owner must confirm eligibility, data size and backups in the dashboard. No restoration, paid transfer, DDL, purchase, DNS, or payment performed.
- Google Drive connector is disabled by admin and unavailable; this entry was not synchronized to Drive.


## 2026-12-10 — Static migration baseline for future backend reconciliation

The repository currently contains 15 SQL migrations. Static inspection: initial migrations create 16 core public tables and 8 ticketing tables; all 24 enable RLS, with 42 policies defined across them. Later tables `slot_operational_audit`, `financial_event_reviews` and `ticket_email_outbound_authorizations` enable RLS and revoke client/public table privileges, granting only the required `service_role` access. `operator_slot_attendance` is a service-role-only function. Sensitive RPC EXECUTE privileges are revoked from public/client roles and granted to service_role as appropriate.

This is only the schema baseline encoded in Git; CI runs against disposable PostgreSQL fixtures. It does not prove any of the three Supabase projects contains the migrations. When a project is authorized, compare migration history, public tables, RLS, policies, grants, exposed schemas and SECURITY DEFINER functions to this baseline before proposing any DDL. The historical `cltp...` advisor alert may refer to an untracked table, schema drift, or unapplied migrations; the alert email does not name the table.
