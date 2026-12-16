# FESTIICE — audit SEO / performance / accessibilité — 2026-12-14

## Statut et périmètre

Audit distinct des PR produit/finalisation existantes. Baseline figée sur `main` = `1d4d1d3f48a7fbad67f0be11f5b3c498422f5d4a`.

Preuves CI exactes au SHA:
- FESTI-ICE CI run 49244637845: SUCCESS.
- FESTI-ICE database guard tests run 49244637803: SUCCESS.
- Build Node exact-main: Vite 8.1.5, build SSR/Node réussi.
- Bundle client principal: `index-DWtAO-_O.js` = 600.42 kB minifié / 180.07 kB gzip; Vite émet l'avertissement >500 kB.
- Assets locaux les plus lourds dans le build: `havana-carte.jpeg` 381.51 kB; `havana-train.jpeg` 362.89 kB; `havana-sign.jpeg` 357.13 kB; `havana-fleurs-geantes.jpeg` 346.94 kB; `havana-la-playera.jpeg` 343.02 kB; `havana-rue-train.jpeg` 326.47 kB; hero 324.26 kB.

Ce document ne certifie PAS le LIVE. Une tentative publique fraîche le 2026-12-14 ~14:xx EST n'a obtenu aucune réponse HTTP exploitable via le lecteur réseau pour `festiice.ca`, `/robots.txt`, `/sitemap.xml` ni `festiiceca.vercel.app/api/health`. C'est une limite d'observabilité de cette session, pas une preuve de panne.

## Points déjà solides

- `src/routes/__root.tsx:79-115`: charset, viewport, title, description, Open Graph de base, Twitter card, favicon, manifest et `preconnect` des polices.
- `src/routes/__root.tsx:125`: `<html lang="fr-CA">`.
- `src/routes/index.tsx:35-57` et `src/routes/billets.tsx:20-45`: title/description et Open Graph route-spécifiques.
- `src/routes/operations.tsx:7-11`, `src/routes/operations_/reviews.tsx:7-11`, `src/routes/personnel.tsx:7-11`: `robots=noindex,nofollow` sur les écrans internes.
- Images principales généralement dotées de `alt`, `width` et `height`; beaucoup d'images secondaires utilisent `loading="lazy"`.
- `src/styles.css:121-124`: focus visible global.
- `src/styles.css:214-223`: réduction des animations avec `prefers-reduced-motion`.
- Galerie: boutons précédent/suivant étiquetés; lightbox supporte Échap et flèches; carte expose une liste textuelle équivalente aux repères.

## Écarts prioritaires

### A11Y-01 — CTA mobile invisible encore tabulable — priorité haute

**Source:** `src/components/site/StickyCta.tsx:15-25`.

Quand `visible=false`, le conteneur reçoit `pointer-events-none`, translation et opacité zéro, mais le `<Link>` reste dans l'ordre de tabulation. Un utilisateur clavier peut donc atteindre un contrôle visuellement absent.

**Patch prêt à appliquer:**
- solution préférée: ne rendre le CTA que lorsqu'il est visible; ou
- appliquer `inert` + `aria-hidden="true"` quand masqué, avec suppression explicite de la tabulation si nécessaire.
- conserver l'animation seulement sur l'état monté/visible.

**Tests:** Tab depuis le haut de page avant le seuil de scroll: aucun focus invisible. Après scroll: CTA atteignable et focus visible. Axe sans `aria-hidden-focus`.

### A11Y-02 — lightbox modale sans gestion de focus — priorité haute

**Source:** `src/components/site/PhotoLightbox.tsx:27-41,47-103`.

Le composant déclare `role="dialog"` + `aria-modal="true"`, gère Échap/flèches et bloque le scroll, mais:
- ne déplace pas le focus à l'ouverture;
- ne le piège pas dans la modale;
- ne restaure pas le focus sur l'élément déclencheur.

**Patch prêt à appliquer:** utiliser le composant Radix Dialog déjà présent dans les dépendances, ou implémenter focus initial, boucle Tab/Shift+Tab, restauration du focus et masquage/inert du fond.

**Tests:** ouverture par clavier, focus initial sur Fermer, Tab/Shift+Tab confinés, Échap ferme, focus restauré sur la vignette/bouton d'origine.

### A11Y-03 — pattern ARIA tabs incomplet — priorité haute

**Source:** `src/components/site/HavanaGallery.tsx:84-101`.

Le composant déclare `role="tablist"` et `role="tab"` avec `aria-selected`, mais ne fournit ni `tabpanel`, ni `aria-controls`, ni roving tabindex, ni navigation flèches conforme au pattern tabs.

**Patch prêt à appliquer:** deux options sûres:
1. simplifier en boutons normaux avec `aria-pressed`; ou
2. implémenter entièrement tabs/tabpanel, IDs, aria-controls/labelledby, roving tabindex et ArrowLeft/ArrowRight/Home/End.

**Recommandation:** option 1, plus simple et fidèle à l'UX actuelle.

### A11Y-04 — calendrier: libellé d'état faux pour certaines dates — priorité haute

**Source:** `src/routes/billets.tsx:262-275`.

`disabled = past || !published || published.slots.length === 0`, mais l'aria-label devient toujours « séance non publiée » quand `disabled=true`. Une date passée publiée ou une date sans créneau est donc annoncée avec un état inexact.

**Patch prêt à appliquer:** calculer un libellé distinct:
- passée;
- non publiée;
- complète/aucun créneau;
- disponible/publiée;
- sélectionnée via `aria-current="date"` ou `aria-pressed`.

### A11Y-05 — progression/quantité insuffisamment annoncées — priorité moyenne

**Source:** `src/routes/billets.tsx:360-380,549-568`.

Les boutons +/- ont de bons labels, mais la quantité est un simple `span`; la progression affiche seulement un style visuel.

**Patch:** ajouter `aria-live="polite"` ou une valeur accessible liée au groupe de quantité; ajouter `aria-current="step"` à l'étape active et un libellé « étape X sur 4 ».

### A11Y-06 — état actif des POI de carte non exposé — priorité moyenne

**Source:** `src/components/site/HavanaMap.tsx:79-95,128-147`.

Les boutons ont un nom accessible, mais l'état actif n'est pas communiqué.

**Patch:** `aria-pressed={active === p.id}` sur les deux familles de boutons et une région `role="status"`/description associée si le détail change dynamiquement.

### A11Y-07 — menu mobile: relation/fermeture clavier à compléter — priorité moyenne

**Source:** `src/components/site/Header.tsx:62-87`.

Le bouton a `aria-expanded` et un label dynamique, mais pas `aria-controls`; le menu n'a pas d'ID et Échap ne ferme pas explicitement le panneau.

**Patch:** ID stable, `aria-controls`, listener Échap quand ouvert et retour de focus au bouton si fermeture clavier.

### SEO-01 — aucun sitemap dans le dépôt — priorité haute

**Source:** arbre exact-main; `public/robots.txt:1-15`.

Aucun `sitemap.xml` ou route sitemap n'existe. `robots.txt` autorise les crawlers mais n'a pas de directive `Sitemap:`.

**Patch prêt à appliquer:**
- générer `/sitemap.xml` depuis une liste contrôlée de routes publiques;
- inclure seulement `/` et `/billets` tant que ce sont les routes publiques stables;
- exclure `/personnel`, `/operations*`, `/api/*`;
- ajouter `Sitemap: <canonical-origin>/sitemap.xml` à robots.
- ne pas coder en dur un domaine non vérifié: utiliser un `PUBLIC_SITE_URL` validé en environnement de production.

### SEO-02 — canonical absent; variantes de /billets paramétrées — priorité haute

**Source:** `src/routes/__root.tsx:79-115`; `src/routes/index.tsx:40-57`; `src/routes/billets.tsx:18-45`.

Aucune balise `rel=canonical`. `/billets` accepte `date`, `theme`, `checkout`; sans canonical, plusieurs URL peuvent représenter la même page indexable.

**Patch:** helper central `siteUrl()` + canonical route-spécifique:
- home -> `/`;
- billets -> `/billets`, sans paramètres de navigation/retour checkout.
Le helper doit refuser/ignorer une origine invalide au lieu d'émettre une canonical fausse.

### SEO-03 — métadonnées sociales incomplètes — priorité moyenne/haute

**Source:** `src/routes/__root.tsx:80-114`, `src/routes/index.tsx:40-57`, `src/routes/billets.tsx:28-45`.

Présents: title, description, og:title, og:description, og:type, twitter:card. Manquent notamment `og:url`, `og:image`, dimensions/alt de l'image, `twitter:title`, `twitter:description`, `twitter:image`.

**Patch:** image sociale locale dédiée (1200x630), URL absolue basée sur origine canonique; métadonnées par route.

### SEO-04 — données structurées absentes — priorité moyenne

Le contenu contient un événement, un lieu, une organisation et une FAQ, mais aucun JSON-LD n'est émis dans les heads inspectés.

**Patch:** JSON-LD serveur:
- `Event` uniquement pour des dates/séances réellement publiées;
- `Place`/adresse du Havana Resort;
- `Organization`/brand;
- FAQ structurée seulement si elle correspond exactement au contenu visible.
Ne jamais fabriquer de date, disponibilité, prix ou statut de vente.

### SEO-05 — 404/error en anglais et meta héritée — priorité moyenne

**Source:** `src/routes/__root.tsx:19-76`.

Le site est `fr-CA`, mais les écrans 404/erreur sont en anglais. Le head n'ajoute pas de `noindex` spécifique au 404 dans ce composant.

**Patch:** franciser; vérifier par test SSR que la route inexistante renvoie HTTP 404; si le framework le permet, ajouter `noindex` sur le document 404 sans casser le head normal.

## Performance

### PERF-01 — bundle client principal >500 kB — priorité haute

**Preuve CI exacte:** run 49244637845, Vite 8.1.5:
- `index-DWtAO-_O.js`: 600.42 kB minifié / 180.07 kB gzip.
- avertissement Vite: chunks >500 kB.

**Patch:**
- analyser le graph de bundle;
- découper les fonctionnalités non critiques, en particulier galerie/lightbox/carte/PWA prompt;
- charger dynamiquement les composants sous la ligne de flottaison;
- éviter d'inclure des dépendances serveur ou admin dans le chunk public;
- ajouter budget CI pour empêcher la régression.

### PERF-02 — médias lourds et absence de variantes responsives — priorité haute

**Sources:** build CI + `src/routes/index.tsx:106-112,247-255,500-506,561-570,583-590,620-629`; `src/components/site/HavanaGallery.tsx:118-188`; `src/components/site/HavanaMap.tsx:68-78`.

Plusieurs JPEG font ~284–382 kB. La galerie utilise `sizes`, mais sans `srcSet`: `sizes` seul ne permet pas au navigateur de choisir un fichier plus petit. Les miniatures peuvent donc charger la même ressource pleine taille.

**Patch:**
- générer variantes AVIF/WebP + fallback et largeurs 320/640/960/1440 selon usage;
- `srcSet` + `sizes` réels;
- thumbnails dédiées;
- conserver width/height intrinsèques;
- établir un budget image par rôle.

### PERF-03 — héros LCP optimisable — priorité haute

**Source:** `src/routes/index.tsx:105-112`; asset hero = 324.26 kB.

Le héros est eager implicitement, avec dimensions, ce qui est bien; il n'a toutefois ni source responsive moderne ni `fetchPriority="high"`.

**Patch:** image responsive/AVIF-WebP; `fetchPriority="high"`; ne précharger qu'une seule ressource LCP correspondant au viewport; mesurer LCP avant/après.

### PERF-04 — logo raster 177 kB sans dimensions intrinsèques — priorité moyenne

**Source:** `src/components/site/FestiIceLogo.tsx:24-30`; `public/festi-ice-logo.jpeg` ≈176.9 kB.

Le composant fixe la hauteur CSS mais ne fournit pas `width`/`height` HTML.

**Patch:** utiliser l'actif officiel le plus léger (SVG si disponible, sinon WebP/AVIF/raster optimisé) et fournir dimensions intrinsèques/aspect-ratio pour réduire le risque CLS.

### PERF-05 — drag de carte met React à jour à chaque pointermove — priorité moyenne

**Source:** `src/components/site/HavanaMap.tsx:49-67`.

Chaque `pointermove` appelle `setOffset`, donc potentiellement un render React par événement.

**Patch:** throttling via `requestAnimationFrame`, ou transform piloté par ref pendant le drag puis commit de l'état à la fin.

### PERF-06 — polices web externes dans le chemin critique — priorité basse/moyenne

**Source:** `src/routes/__root.tsx:105-110`.

Le code a déjà `preconnect` et `display=swap`, ce qui est positif. Le CSS Google Fonts reste toutefois une dépendance externe au rendu.

**Patch optionnel:** auto-héberger les WOFF2 utilisés, limiter les graisses, preload seulement des fichiers réellement critiques. Mesurer avant d'adopter.

## Gates CI à ajouter

La CI actuelle vérifie lint, tests Node, build Node, smoke SSR, gates fonctionnels et build Vercel, mais pas SEO/a11y/perf.

Proposition:
1. **Metadata/SEO smoke déterministe**
   - démarrer le serveur SSR local;
   - vérifier `/`, `/billets`, `/robots.txt`, `/sitemap.xml`;
   - exactement un title, description, canonical;
   - canonical stable sans query;
   - OG/Twitter attendus;
   - sitemap sans routes privées/API;
   - 404 = HTTP 404 et noindex si implémenté.
2. **A11y automatisée**
   - Playwright + axe sur `/` et `/billets`;
   - tests ciblés focus CTA, galerie, lightbox, menu, calendrier;
   - aucune violation critique/sérieuse.
3. **Clavier manuel obligatoire avant release**
   - 320/375/768/1440 px;
   - Tab/Shift+Tab/Enter/Escape/flèches;
   - zoom 200%;
   - prefers-reduced-motion.
4. **Performance**
   - Lighthouse CI local, mobile + desktop, avec seuils non fragiles;
   - budget bundle principal et CSS;
   - budget images;
   - échouer si chunk public >500 kB tant que l'exception n'est pas explicitement documentée.
5. **Build inchangé**
   - `npm run lint`;
   - tests Node existants;
   - `npm run build:node`;
   - smoke SSR existant;
   - DB guard existant.

## Ordre de patch proposé

### Commit A — SEO pur, aucun comportement transactionnel
- helper origine canonique;
- canonical public;
- OG/Twitter complet;
- sitemap + directive robots;
- JSON-LD non transactionnel, uniquement à partir de données publiées;
- tests metadata/sitemap.

### Commit B — accessibilité
- StickyCta non focusable quand caché;
- galerie: remplacer faux tabs par boutons `aria-pressed` ou tabs complets;
- lightbox avec gestion de focus;
- calendrier états accessibles;
- progression/quantités;
- POI actifs;
- menu mobile aria-controls + Escape;
- tests axe + clavier.

### Commit C — performance médias/bundle
- image responsive pipeline;
- héros prioritaire;
- logo optimisé/dimensionné;
- lazy/dynamic import galerie/carte/lightbox/install prompt si mesure favorable;
- throttling drag carte;
- budget bundle/images.

### Commit D — gates CI
- metadata smoke;
- axe/Playwright;
- Lighthouse/budgets;
- conserver les gates fonctionnels existants.

## Rollback

- Aucun reset/force-push.
- Garder chaque groupe en commit indépendant pour permettre un `git revert` ciblé.
- Aucun changement DB, Stripe, SMTP, checkout, staff, finance, scanner ou recovery dans ce scope.
- Ne pas déployer sans autorisation distincte.
- Après autorisation future, vérifier local/CI puis exact SHA servi; si régression SEO/a11y/perf, revert du commit concerné et redéploiement seulement avec l'autorisation de release applicable.
- Les flags commerciaux restent inchangés et OFF selon la relève tant que leurs propres gates ne sont pas prouvées.

## Critères de sortie de ce chantier

Le patch peut être considéré prêt à proposer seulement quand:
- sitemap/canonical/OG structurés passent les tests;
- zéro violation axe critique/sérieuse sur les routes publiques principales;
- parcours clavier complet sans focus invisible ni fuite de modal;
- chunk public principal sous budget documenté;
- images critiques responsives avec LCP mesuré;
- CI exact-head verte;
- vérification HTTP/provider fraîche possible sur le domaine canonique.

Ce document est une revue source et un plan d'application. Il ne constitue pas une certification LIVE, un déploiement ou une approbation commerciale.
