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

- At the audit baseline on `main`, `paymentProcessingConfigured()` accepted both `test/sk_test_` and `live/sk_live_`.
- This mismatch is now corrected on the PR branch: commit `fb12636c5e30a60c76812edb7419054f0f3f1c7b` accepts only `FESTIICE_PAYMENT_MODE=live` with an `sk_live_` prefix. Regression tests in `e3efec7569d470d0fb214aad3d952cbbea1837be` reject test mode and test keys.
- PR #2 checks at head `7fba5f59d27f336915cebca31e8eb3368d86d7d8`: application build/tests and PostgreSQL guard tests both SUCCESS. These are code/fixture tests, not Stripe provider calls.
- No Stripe key was read, changed, expired, rotated, or renewed.

**Remaining:** merge/release this correction only through the repository review process. No provider key changes are required.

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
4. [x] Enforce live-only Stripe configuration in code and regression tests in PR #2; do not touch existing keys.
5. Reconcile TAKATAK master identity and explicit FESTI-ICE tenant/product membership before staff access.
6. After owner item-by-item approval, execute the real payment → SMTP delivery → QR admission → full refund/revocation lifecycle. Keep the checkout closed until this evidence exists.

**Signed: Taktak**


## 2026-12-05 audit continuation — PR #2 CI result

- Pull request: https://github.com/takatakca/festiiceca/pull/2
- Head SHA at CI verification: `7fba5f59d27f336915cebca31e8eb3368d86d7d8`.
- Application CI `47603357999` SUCCESS; PostgreSQL guard CI `47603358005` SUCCESS.
- Vercel created a PR preview deployment, but its commit deployment status remained pending at the last check. The Vercel API independently returned HTTP 403 for the team scope, and the preview URL was not reachable through the available public HTTP verifier. Owner consent remains required.
- This branch enforces live-only Stripe configuration. It does not implement SMTP or the Coolify-hosted PostgreSQL/auth migration; both remain P0 blockers. No real Stripe transaction, email, QR scan, refund, migration or feature-flag enablement was performed.
- **Signed: Taktak**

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

Signé: Taktak (continuation GPT-6).
