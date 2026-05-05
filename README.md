# Nettoyage Toiture 33

Site SEO local pour **nettoyagetoiture33.fr** — Nettoyage, démoussage et traitement hydrofuge de toiture à Bordeaux et en Gironde.

Stack : **Next.js 14 (App Router)**, **TypeScript**, **CSS natif** (zéro dépendance UI lourde), prêt à déployer sur **Vercel**.

---

## Démarrage rapide

```bash
# 1. Installer les dépendances
npm install

# 2. Copier .env.example vers .env.local et remplir les valeurs
cp .env.example .env.local

# 3. Lancer en dev
npm run dev
# → http://localhost:3000

# 4. Build production
npm run build
npm start
```

---

## Déploiement Vercel

1. Push le repo sur GitHub.
2. Sur Vercel : **New Project** → importer le repo.
3. Renseigner les variables d'environnement (cf. `.env.example`).
4. Déployer. Le domaine `nettoyagetoiture33.fr` peut être branché ensuite via les paramètres de domaine Vercel.

---

## Variables à remplacer (placeholders)

Le code est volontairement parsemé de placeholders à remplir :

| Élément | Où | Remarque |
|---|---|---|
| Téléphone | `data/site.ts` ou `.env.local` (`NEXT_PUBLIC_PHONE`) | Format affiché et brut (`tel:` link) |
| Email | `data/site.ts` ou `.env.local` (`NEXT_PUBLIC_EMAIL`) | |
| Adresse | `data/site.ts` (`address`) | Pour mentions légales et LocalBusiness schema |
| SIRET | `data/site.ts` (`siret`) | Pour mentions légales |
| Coordonnées GPS | `data/site.ts` (`geo`) | Pour LocalBusiness schema |
| Photos avant/après | `app/realisations/[slug]/page.tsx`, composant `BeforeAfterPlaceholder` | Remplacer les placeholders par de vraies images dans `/public/photos/` |
| Image OG par défaut | `data/site.ts` (`defaultOgImage`) | Créer `/public/og/default.jpg` (1200×630) |
| Formulaire | `components/ContactForm.tsx` | TODO d'intégration : Resend / Formspree / Web3Forms / route API |

---

## Architecture

```
app/
  layout.tsx                       # Layout global, JSON-LD Organization + WebSite
  page.tsx                         # Homepage
  globals.css                      # Design system (CSS variables)
  sitemap.ts                       # Sitemap.xml généré automatiquement
  robots.ts                        # Robots.txt
  not-found.tsx                    # 404

  nettoyage-toiture-bordeaux/      # Pages services (statiques)
  demoussage-toiture-bordeaux/
  traitement-hydrofuge-toiture-bordeaux/
  nettoyage-toiture-gironde/
  prix-nettoyage-toiture-bordeaux/
  devis-nettoyage-toiture-bordeaux/

  [ville]/page.tsx                 # Pages villes (dynamiques)
                                   # URL : /nettoyage-toiture-{slug}

  guide/
    page.tsx                       # Index des guides
    [slug]/page.tsx                # Page guide
  problemes/
    page.tsx                       # Index des problèmes
    [slug]/page.tsx                # Page problème
  realisations/
    page.tsx                       # Index des réalisations
    [slug]/page.tsx                # Page réalisation

  faq/page.tsx
  contact/page.tsx
  mentions-legales/page.tsx
  politique-confidentialite/page.tsx

components/                        # Composants réutilisables
data/                              # Source de vérité du site
  site.ts                          # Identité, coordonnées
  services.ts                      # Catalogue services
  cities.ts                        # Catalogue villes (avec contexte unique par ville)
  guides.ts                        # Silo guides
  problems.ts                      # Silo problèmes
  realisations.ts                  # Templates de réalisations
  faq.ts                           # FAQ générale
  seo-control-center.ts            # Pilotage SEO centralisé

lib/
  schema.ts                        # Générateurs JSON-LD
  metadata.ts                      # Helper metadata (titres, OG, canonical)

docs/                              # Stratégie GBP, roadmap 90j, content guidelines
```

---

## SEO Control Center

Voir `data/seo-control-center.ts`. C'est la **source de vérité** centralisée pour :

- Toutes les URLs publiées
- Mot-clé principal et mots-clés secondaires
- Intention de recherche
- Priorité SEO (1 = max, 3 = secondaire)
- Type de page : `home | service | city | guide | problem | realisation | conversion | legal | support`
- Title, meta description, H1
- Liens internes entrants et sortants recommandés
- Schemas JSON-LD utilisés
- Statut : `to-publish | published | to-index | to-optimize`

Helpers exportés : `getEntry(url)`, `filterByType(type)`, `filterByPriority(p)`, `allUrls()`.

---

## Couches SEO mises en place

- ✅ Title et meta description **uniques** par page
- ✅ **Canonical** par page (via `buildMetadata`)
- ✅ **Open Graph** + Twitter Card
- ✅ JSON-LD : `Organization`, `WebSite`, `LocalBusiness` (RoofingContractor), `Service`, `FAQPage`, `BreadcrumbList`, `Article`
- ✅ **Sitemap.xml** généré automatiquement à partir des données
- ✅ **Robots.txt** propre, pointe vers le sitemap
- ✅ Maillage interne contextualisé sur toutes les pages (services ↔ villes ↔ guides ↔ problèmes ↔ réalisations)
- ✅ Architecture en silos : services / villes / guides / problèmes / réalisations
- ✅ **Breadcrumbs** visibles + JSON-LD
- ✅ HTML sémantique (h1 unique, h2/h3 logiques)
- ✅ Mobile-first, sticky CTA mobile, header sticky avec téléphone

---

## TODO d'intégration

Une fois en place, brancher :

- [ ] **Google Search Console** — propriété `nettoyagetoiture33.fr`, soumettre le sitemap
- [ ] **Google Analytics 4** ou **Plausible** (`NEXT_PUBLIC_PLAUSIBLE_DOMAIN` ou `NEXT_PUBLIC_GA_ID`)
- [ ] **Google Tag Manager** si conversion tracking avancé
- [ ] **Formulaire** : connecter `components/ContactForm.tsx` à un backend
  - Option recommandée : créer `app/api/contact/route.ts` qui appelle Resend
  - Alternative no-backend : Formspree, Web3Forms, EmailJS
- [ ] **Google Business Profile** : voir `docs/google-business-profile-plan.md`
- [ ] **Avis clients** : afficher uniquement de **vrais** avis (Google Business / Trustpilot)
- [ ] **Photos avant/après** : remplacer tous les placeholders par les vraies photos chantier
- [ ] **Réalisations** : remplir les vraies données chantier dans `data/realisations.ts`
- [ ] Page Bordeaux service "nettoyage-toiture-bordeaux" : enrichir avec photos de la ville si possible

---

## Documentation interne

- [`docs/google-business-profile-plan.md`](./docs/google-business-profile-plan.md) — Stratégie GBP
- [`docs/seo-90-days-roadmap.md`](./docs/seo-90-days-roadmap.md) — Roadmap 90 jours
- [`docs/content-guidelines.md`](./docs/content-guidelines.md) — Règles éditoriales pour ne jamais créer de contenu pauvre

---

## Performance

- Pas de framework UI lourd
- CSS natif avec variables (~10 ko)
- Pas d'animations excessives
- Polices système (zéro requête web font)
- Composants simples, sans hydratation inutile
- Images : utiliser `next/image` une fois les vraies photos en place

Cible : **Lighthouse 95+** sur mobile et desktop.

---

## Notes de qualité

- **Zéro fausse promesse** : pas d'avis fictifs, pas de notes inventées, pas de prix "ferme" sans devis.
- **Zéro doorway page** : chaque page ville est réellement différenciée par son contexte local.
- **Zéro keyword stuffing** : optimisation discrète, lecture fluide pour l'humain.
- **Zéro contenu dupliqué** entre les pages villes (intro, FAQ, "pourquoi local" tous uniques).

---

© Nettoyage Toiture 33
