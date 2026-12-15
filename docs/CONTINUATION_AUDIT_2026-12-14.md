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
