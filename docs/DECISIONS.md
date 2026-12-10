# FESTI-ICE — Architectural decisions and security log

Updated: 2026-10-16.

1. Maintain `takatakca/festiiceca` `main` as source of truth. Respect existing standalone FESTI-ICE branding and layout, not TAKATAK homepage or another vertical. TAKATAK remains the master identity authority if integration is subsequently approved; tenant authorization is server enforced.
2. App is SSR TanStack Start/Nitro; never publish just static `dist`. Vercel project is configured `tanstack-start`, Node 24, `npm run build:vercel` with automatically detected server output, while Docker uses `npm run build:node`.
3. Do not bypass Vercel's known XSS blocker. TanStack Start 1.168.60+, React Router 1.170.41, Router Core 1.171.34, Router Plugin 1.168.42; locked npm/Bun installation and CI security checks.
4. Two operational flags: `fulfillmentConfigured()` validates trusted DB/payment/email credentials, `paymentConfigured()` adds `FESTIICE_CHECKOUT_ENABLED=true`. Pausing NEW checkout does not block signed webhooks for existing customer payments. Stripe mode requires explicit `test` or `live`, matching key prefix.
5. Server validates ticket prices in CAD cents and holds capacity through database transaction. No simulated payment or order confirmation; Stripe Checkout URL only after DB slot hold and persisted session. Webhook signature checked; QR tokens issued after paid confirmation and email delivery uses idempotency key.
6. Do not activate paid functions or migrate unknown database: app `supabase/config.toml` uses `xsozkxcnjmyjjaorkxlx`, connected named project `anyiaszbjsyrxfgjbwdt` is a different empty project. No billable project to be created.
7. Vercel `READY` is not equal to public domain availability. Deployment domains are SSO-protected, and canonical custom domain undecided (`festiice.ca` vs `festi-ice.ca`). Public HTTPS and operational Stripe integration require separate release gates.
8. Staff scanning only with verified Supabase JWT and explicit user role; preserve strict merchant data separation, no service-role key on public UI.
9. Security advisor on the connected but not authorized FESTI ICE project flagged public `SECURITY DEFINER public.rls_auto_enable()`; review after identifying correct target, do not blindly run DDL.
10. Formatting debt: CI temporarily disables legacy Prettier rule; lint, native regression tests, SSR smoke, Vercel artifact check remain required before new releases.

## 2026-10-16 security / operations addenda

11. Paid event receipt must be independent of email provider availability. New sales require successful email configuration, but signed Stripe paid/refunded events continue to reconcile records when email is down. A failed customer ticket email should receive a retryable webhook response.
12. New `PENDING_PAYMENT` order inserts fail closed when the selected session has already started/within five minutes, when season/event is demo or closed/outside approved sale window, or when a normalized email address has >=3 pending reservations in the preceding 20 minutes. The SQL before-insert guard runs atomically in the checkout transaction, and uses transaction advisory locks; public API roles cannot execute its trigger function.
13. Public availability hides elapsed local Montréal slots and excludes active demo seasons, but PostgreSQL remains the authoritative source of booking eligibility.
14. Signed Stripe `charge.refunded` with confirmed full refund and CAD amount reconciles payment status and revokes all associated QR tickets idempotently. Partial refunds/disputes are NOT auto-processed: manual review is required. This code does **not** initiate any Stripe refund.
15. The isolated PostgreSQL 17 CI tests verify new SQL guards, not all historical schema migrations or paid integration. No live DB mutation until project mismatch resolved, backup checked and sandbox payment tests pass.

## Operator security decisions — 16 October 2026

16. Site operational control uses a private token-bearing API, not public client writes. The server validates Supabase JWT and product staff roles; PostgreSQL checks the actor's OPERATION/ADMIN/SUPER_ADMIN entitlement again inside its SECURITY DEFINER function; execute is revoked for anon/authenticated roles.
17. A slot OPEN/CLOSED transition is serialized under the same advisory lock as capacity holds, requires 10–500 character reason and appends an audit row. No transition from CANCELLED/ADVISORY; reopening must pass season/event published, non-test and future-time checks. Duplicate no-op changes do not create duplicate audit records.
18. GROUPE TAKATAK **central identity remains the intended authority**. Current local FESTI-ICE `user_roles` is legacy scaffolding, not a validated shared TAKATAK master identity/tenant grant. A signed and reviewed bridge is required before releasing operational role changes to public production.

## 2026-10-16 — Admission safety and webhook exception durability

19. A QR token is NOT enough to enter: service role validates staff permission, locks the order before ticket (consistent with refunds), requires a paid order plus matching booked session and same Montréal date, checks non-demo active/open published season/date/slot, then marks a single valid ticket USED. A refunded ticket/order or stale-day ticket is rejected, and repeated scans return ALREADY_USED without admitting a second person. No customer PII is returned.
20. The foundation `create_checkout_order` migration itself must pass a disposable PostgreSQL integration test with tax totals, capacity, delayed finalization, missing/mismatched Stripe sessions, duplicate payment events, and cancellation. The newer CI now checks this in addition to individual later migrations; it does not replace real Stripe webhook tests.
21. Do not acknowledge signed Stripe partial refund, ambiguous refund or dispute events only by logging; persist a minimal opaque record with unique event ID before returning success to Stripe. Records are service-role only, with read-only STAFF ADMIN/SUPER_ADMIN view; this queue never initiates money transfers. Full-refund reconciliation remains separate.
22. The financial-review UI is a non-nested route `/operations/reviews` because `/operations` is already a standalone TanStack Router page (without an Outlet). It does not inherit unrelated operational component data. An authentic central TAKATAK role/tenant bridge is still a production prerequisite.

## 16 octobre — correctifs de continuité de paiement

23. Les webhooks Stripe de paiements déjà payés NE doivent PAS exiger des identifiants Resend actifs pour persister le statut financier. `paymentProcessingConfigured` protège l'enregistrement; la livraison des QR vérifie `fulfillmentConfigured` séparément. Ne pas ouvrir de nouveaux achats sans Resend.
24. Un checkout Stripe peut avoir été créé mais ne pas avoir été persisté dans `orders`. La compensation n'est permise qu'après une requête Stripe d'expiration réellement réussie ou événement d'expiration signé, et seulement pour commande encore `PENDING_PAYMENT`. Une autre session Stripe persistée est protégée contre la cancellation. Migration et essais PostgreSQL isolés: `20261016200000_checkout_session_compensation.sql`.
25. La clôture administrative d'une revue financière n'a pas été publiée dans cette session. Ne pas présenter l'interface actuelle, en lecture seule, comme une interface de résolution.

## Finance review write policy — 2026-10-16

26. Manual financial event review is NOT an actual Stripe refund, and never modifies ticket/ledger payment amounts. Only state `REVIEWED` or `DISMISSED` with a meaningful 10–500 character reason. Record the human administrator's subject ID and time; hold a row lock and never overwrite an already completed resolution on replay.
27. The protected PATCH endpoint checks both the present Supabase JWT/ADMIN role and SQL-level actor role through a service_role-only RPC. A separate `FESTIICE_FINANCE_REVIEW_WRITES_ENABLED` server flag remains false until the master TAKATAK entitlement/tenant bridge and authoritative database are verified. Browser request validation alone is not sufficient.
28. Do not conflate a Vercel `READY` for an old SHA with a successful release of current code. No paid ticketing or financial-write enablement without a verified production environment and DNS.

## Implementation verification and rollout — 2026-10-16

29. `PATCH /api/operations/financial-reviews` is a proper TanStack Start server handler alongside GET. The SSR HTTP smoke test must prove write endpoint returns 503 while the `FESTIICE_FINANCE_REVIEW_WRITES_ENABLED` flag is unset. This caught and resolved a real route registration error (latest verified app CI `38961413268`).
30. The financial decision SQL is service-role only, uses an authenticated actor's admin role re-check, records reason/time/actor and refuses overwriting a resolved record. PostgreSQL validation `38961413271` is GREEN; live finance writes remain OFF and require central TAKATAK product authorization and canonical Supabase project.

## 2026-10-28 — Sécurité de la récupération des billets

31. La clé Resend Idempotency-Key est conservée 24h seulement selon la documentation officielle. Les nouvelles reprises automatiques sont bornées à moins de 23h depuis `paid_at`; hors délai ou date invalide, l'envoi échoue fermé et le dossier est laissé pour révision humaine. La fenêtre protège aussi les anciens retries Stripe contre les doubles courriels après expiration de la clé.
32. L'endpoint privé n'est pas ouvert ni programmé sans vérification : `FESTIICE_DELIVERY_RECOVERY_ENABLED`, secret de >=32 caractères, auth Bearer à comparaison constante, backend/Resend valide, maximum 3 commandes par invocation. Aucun PII client ni QR token dans la réponse ou les logs de relance.
33. READY sur Vercel au SHA du code ne remplace ni l'association d'un domaine `.ca`, ni la santé HTTPS publique, ni le paiement/QR E2E sur fournisseurs réels. Maintenir vente et écriture financière désactivées.

## 2026-10-28 — Strict Stripe cancellation after uncertain creation

34. A failed HTTP response while creating a Stripe Checkout Session is an **unknown** outcome, not proof no session exists. Once a request to Stripe was attempted, do not call `cancel_checkout_order` and release inventory until the exact provider session is proven expired.
35. A successful expiration HTTP status alone is insufficient: require an object with the expected `cs_...` ID and `status=expired`. If the session ID was unavailable, retain the pending 45-minute hold for bounded automatic expiration and later reconciliation.
36. These guards are implemented and tested with pure regression cases, CI success `40739976622`/`40739977433`; not a real Stripe API integration. Production domain, central TAKATAK identity and Supabase authority remain prerequisites to open sales.

## 2026-12-05 — Fail-closed staff endpoints while central identity is missing

37. A role granted inside FESTI-ICE legacy `public.user_roles` does **not** demonstrate TAKATAK central product/tenant membership. Until central authorization is integrated and tested, deny even authenticated staff-read endpoints and privileged writes, including admission scans, by default using `FESTIICE_STAFF_ACCESS_ENABLED` (OFF).
38. More invasive actions (close/reopen sessions, read/resolve Stripe exception cases and mark QR as used) each require separate server interlocks. Feature switches are defense-in-depth only: JWT validation, server-side role check, SQL role check and tenant scoping remain required and must not be bypassed.
39. During the December Vercel API 403 for `takatakcas-projects`, request official team consent via the supported connection action; never substitute old READY proof for new release. The connected named FESTI ICE Supabase is empty and must not be mistaken for the different project referenced by the source config.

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

## 2026-12-06 — Comptage d'entrées comparable au concurrent

44. Pour améliorer l'exploitation sans toucher aux ventes ni aux données personnelles, ajout d'un rapport de présence **agrégé et en lecture seule**: billets des commandes payées (VALID/USED), entrées USED, reste VALID; billets remboursés/annulés et commandes non payées exclus. Date/heure de lecture, rafraîchissement 45 secondes.
45. Le RPC ne peut être appelé que par le rôle service, depuis l'API de sessions authentifiée existante et son verrou `FESTIICE_STAFF_ACCESS_ENABLED` OFF par défaut. Si SQL/API échoue, répondre 503, jamais présenter des valeurs zéro inventées. Les noms, email, QR, paiements restent absents du payload.
46. Les fonctionnalités de Lepointdevente.com comme la recherche nominative, les offres promotionnelles et les passes gratuits ne sont pas introduites sans autorisation de tenant/produit et conditions tarifaires/politique d'envoi Matt. Un écart documenté ne vaut pas autorisation de transaction ni preuve de parité commerciale.
47. La PR #2 a été fusionnée par le dépôt le 6 décembre 2026; ses restrictions SMTP-only et Stripe LIVE doivent rester. Vercel success rapporté par GitHub ne prouve pas l'URL publique. 100% interdit en l'absence de preuve du LIVE, d'un PostgreSQL Coolify et d'autorisation des actions externes.


## 2026-12-10 — Project reference reconciliation and RLS warning (no database change)

- Never treat a matching project name/slug as proof that a Supabase instance is the authorized production backend. The current repo config references `xsozkxcnjmyjjaorkxlx`; the prior connector read described `anyiaszbjsyrxfgjbwdt` as an empty project; Gmail confirms an old `festiiceca` project `cltpzjyzynvbohhfuayt` was paused on 2026-09-26. Owner/organization/tenant and backup evidence are still required.
- Gmail alerts on 2026-09-15 and 2026-09-22 show historical `rls_disabled_in_public` for `cltp...`. No table name or remediation confirmation is included in the emails. Do not resume or expose this project until the live Security Advisor and table grants/RLS are reviewed.
- A safe remediation requires RLS plus exact policies and grants, and tests for SELECT/INSERT/UPDATE/DELETE under `anon` and `authenticated`. RLS with no policies blocks ordinary Data API traffic. Do not blindly run blanket DDL or policies that cross tenant boundaries. Supabase RLS guide: https://supabase.com/docs/guides/database/postgres/row-level-security ; Advisor reference: https://supabase.com/docs/guides/observability/advisors.
- Supabase's current docs say the paused Free project can be resumed for one year, with DB <=1GB on Free; larger DB requires transfer to Pro. The original pause email's 90-day wording is superseded by current documentation. No transfer, paid upgrade or restore performed.
- Since 2026-10-30, new `public` tables require explicit `GRANT` statements in the same migration per Supabase's 2026-09-24 email. New migrations must review these grants alongside RLS.
- No changes to any of the three projects, no migration, restore, secret, DNS, payment or flag occurred in this checkpoint.


## 2026-12-10 — Baseline RLS et contrôle de dérive du schéma

Lecture statique des 15 migrations versionnées : les 16 tables du premier lot (2026-09-03) et les 8 tables de billetterie (2026-09-07) ont toutes RLS activé et 42 policies au total; les tables ultérieures `slot_operational_audit`, `financial_event_reviews` et `ticket_email_outbound_authorizations` sont RLS, révoquées pour `PUBLIC`/`anon`/`authenticated`, et réservées au `service_role`; `operator_slot_attendance` est une fonction `service_role` only. Les migrations RPC retirent également EXECUTE des rôles publics/clients pour les procédures sensibles.

Ceci est le **baseline du dépôt**, pas l'état d'une base distante. Le finding Gmail de septembre sur `cltp...` pourrait représenter une table hors repo, une dérive ou des migrations non appliquées; l'objet précis demeure inconnu. Il faut comparer `supabase_migrations.schema_migrations`, tables exposées, RLS/policies/grants et Security Advisor sur une cible dont le propriétaire a confirmé l'identité. Les policies historiques `user_roles` ne remplacent pas l'intégration centrale TAKATAK ni le contrôle tenant. Aucun SQL live n'est exécuté par cette décision.
