# Roadmap SEO 90 jours — Nettoyage Toiture 33

Plan d'action concret pour une domination organique progressive sur Bordeaux et la Gironde.

---

## Jours 1 à 7 — Mise en ligne et fondations

### Technique
- [ ] Domaine `nettoyagetoiture33.fr` connecté à Vercel
- [ ] HTTPS validé, redirections `www → apex` (ou inverse selon choix) en place
- [ ] Variables `.env.local` remplies (téléphone, email, URL)
- [ ] Test de toutes les pages : aucune 404 interne
- [ ] Vérification des balises canonical, OG, schema sur Home, services, 1 ville test

### Search Console & analytics
- [ ] Propriété `https://nettoyagetoiture33.fr` ajoutée à Google Search Console
- [ ] Sitemap `https://nettoyagetoiture33.fr/sitemap.xml` soumis
- [ ] (Optionnel) Plausible ou GA4 installé — choisir l'un ou l'autre, pas les deux

### Google Business Profile
- [ ] Fiche GBP créée selon `docs/google-business-profile-plan.md`
- [ ] Vérification lancée (carte postale ou autre)
- [ ] 10 photos minimum publiées

### Pages prioritaires à publier en premier (déjà présentes)
1. `/` (homepage)
2. `/nettoyage-toiture-bordeaux` (page service la plus puissante)
3. `/devis-nettoyage-toiture-bordeaux` (page conversion)
4. `/contact`
5. `/nettoyage-toiture-bordeaux` (city Bordeaux Métropole top)

---

## Jours 8 à 30 — Indexation, contenu, premiers signaux

### Indexation
- [ ] Demande d'indexation manuelle sur Search Console pour les 10 pages prioritaires
- [ ] Vérifier que le `robots.txt` autorise bien tout
- [ ] Surveiller la couverture (pages indexées vs soumises)

### Contenu / éditorial
- [ ] Compléter `data/services.ts` si nouveaux contenus pertinents émergent (témoignages, photos)
- [ ] Personnaliser au moins 3 réalisations avec de vraies photos avant/après
- [ ] Compléter le contenu de la page `/contact` avec adresse + horaires GBP
- [ ] Ajouter une vraie image OG (1200×630) dans `/public/og/default.jpg`

### Maillage interne
- [ ] Vérifier que chaque page ville pointe vers 5 villes proches + 5 services + 1 guide
- [ ] Vérifier que chaque guide pointe vers 1-2 services + 1-2 villes
- [ ] Vérifier que chaque problème pointe vers le service qui résout

### Signaux locaux (off-site)
- [ ] Référencement dans les annuaires de qualité : Pages Jaunes, Solocal, Justacoté
- [ ] Cohérence NAP rigoureuse sur tous les annuaires
- [ ] Demander 5 premiers avis Google à des clients

### Backlinks initiaux
- [ ] Créer les profils sociaux (Facebook/Instagram pro) avec lien vers le site
- [ ] Si CCI ou organisations professionnelles locales : présence éventuelle

---

## Jours 31 à 60 — Renforcement et premiers résultats

### Search Console
- [ ] Analyser les premières requêtes qui génèrent des impressions
- [ ] Identifier les pages avec impressions mais peu de clics → optimiser title et meta description
- [ ] Surveiller les Core Web Vitals (LCP, INP, CLS)

### Optimisation CTR
- [ ] Pour les pages déjà classées (positions 8-20), affiner les titles/descriptions :
  - inclure des éléments de différenciation : "devis gratuit", "sans engagement", "Bordeaux"
  - tester des emojis très ponctuellement (✓) pour détacher visuellement
- [ ] Vérifier si certaines pages bénéficient d'un sitelink dans la SERP

### Contenu — pages à publier ensuite
- [ ] Compléter les **10 guides** avec, si possible, des images personnalisées
- [ ] Publier les **7 pages problèmes**
- [ ] Vérifier que chaque ville a un cas d'usage local crédible

### Avis clients
- [ ] Objectif 15 avis cumulés
- [ ] Réponses systématiques

### Posts GBP
- [ ] 4 posts publiés sur 30 jours (services, conseils, réalisations)

---

## Jours 61 à 90 — Densification et défense

### Audit
- [ ] Audit Lighthouse complet sur 5 pages clés, viser 95+ partout
- [ ] Audit SEO interne :
  - chaque page a-t-elle un h1 unique ?
  - les meta descriptions sont-elles toutes uniques ?
  - les canonical sont-elles cohérentes ?
- [ ] Vérification crawl : aucune chaîne de redirections, aucune 404 interne

### Contenu — densification
- [ ] Ajouter 2 à 3 nouveaux guides ciblant des intentions secondaires (selon Search Console)
- [ ] Ajouter 2 à 3 nouvelles villes si zones complémentaires confirmées
- [ ] Personnaliser 5 réalisations supplémentaires avec vraies photos chantier

### Backlinks
- [ ] Sollicitation de 3-5 liens locaux : artisans complémentaires (couvreur, charpentier, peintre), sites communaux ou associatifs
- [ ] Aucun achat de lien, aucun PBN, aucun spam

### KPI à mesurer (90j)
- Impressions GSC : montée régulière sur "nettoyage toiture Bordeaux", "démoussage Bordeaux", "hydrofuge toiture", + variantes villes
- Clics GSC : début de croissance régulière
- Positions moyennes : pages clés progressent vers le top 20, idéalement top 10
- Vues GBP : croissance hebdomadaire
- Demandes de devis : commencer à mesurer le taux de conversion réel

---

## Recommandations de suivi Search Console

### Hebdomadaire (15-20 min)
- Couverture des pages
- Top requêtes nouvelles vs anciennes
- Pages avec baisse soudaine (> 25 %)

### Mensuel (1-2h)
- Analyse approfondie des requêtes
- Identifier les "pages presque" : positions 11-20 → optimisations
- CTR moyen : repérer les pages sous la moyenne pour optimiser titre/description
- Audit des liens internes : pages orphelines ?

### Trimestriel (4-5h)
- Audit technique complet
- Audit contenu : pages obsolètes, à fusionner ou à étoffer
- Stratégie backlinks : nouvelles opportunités

---

## Ce qu'il NE faut PAS faire

- Acheter des avis Google
- Acheter des backlinks
- Multiplier les pages villes pauvres pour "couvrir" plus de zones
- Stocker des keywords dans le footer
- Cacher du contenu en CSS pour bourrer des keywords
- Cloaking (afficher différemment au robot et à l'utilisateur)

Ces pratiques fonctionnaient parfois il y a 10 ans. Aujourd'hui elles génèrent des pénalités algorithmiques (Helpful Content Update, Core Updates) ou des actions manuelles. Notre architecture vise une **domination durable**, pas un coup d'éclat de 6 mois.
