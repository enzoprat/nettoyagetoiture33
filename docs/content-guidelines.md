# Content Guidelines — Nettoyage Toiture 33

Règles éditoriales à respecter pour ajouter de nouvelles pages **sans jamais créer de contenu pauvre**.

L'objectif : maintenir une qualité défendable face aux Core Updates et à l'Helpful Content System de Google.

---

## Règle 0 — Aucune page ne doit pouvoir être supprimée sans que personne ne le remarque

Chaque page publiée doit :
1. **Répondre à une intention de recherche réelle** (informationnelle, commerciale, transactionnelle).
2. **Apporter une valeur unique** que ne donnent ni les autres pages du site, ni les concurrents génériques.
3. **Être consultable de manière autonome** — quelqu'un qui arrive dessus depuis Google doit en sortir avec une réponse claire.

Si une page ne remplit pas ces 3 critères : elle ne se publie pas. Mieux vaut 30 pages excellentes que 100 pages tièdes.

---

## Pages villes — règles strictes

### Ce qui doit être unique entre deux villes

- L'**intro** (paragraphe d'accroche)
- Le **contexte local** (climat, bâti, problématiques)
- Les **quartiers** mentionnés
- Le paragraphe **"pourquoi entreprise locale"**
- La **FAQ** (questions adaptées à la ville)
- Le **CTA texte**

### Ce qui peut être commun

- La **structure** des sections H2
- Les **services proposés** (ce sont les mêmes partout)
- La **méthode d'intervention** (même process partout)
- Les **maillages internes** (services, guides)

### Anti-patterns à éviter absolument

❌ Copier l'intro de la ville A et changer juste le nom dans la ville B.
❌ Publier une page ville sans contexte local crédible (juste "à Floirac aussi nous nettoyons les toitures").
❌ Multiplier les pages villes pour des communes où l'on n'intervient pas réellement.
❌ Mettre la même FAQ pour toutes les villes.

### Bon réflexe

Avant de publier une nouvelle ville, écrire au moins **3 phrases concrètes** qui ne pourraient s'écrire que pour CETTE ville (un quartier, un type de bâti, une particularité climatique, une distance à un fleuve, etc.).

---

## Pages services

### Profondeur attendue

- 1200 à 1800 mots minimum **utiles** (pas de remplissage).
- 6 à 10 sections H2 thématiques.
- 5 à 8 questions FAQ propres au service.
- Au moins 1 visuel ou diagramme (peut être schéma simple, pas obligatoirement photo).

### Anti-patterns

❌ Liste de keywords en bas de page ("nettoyage toiture pas cher Bordeaux moins cher devis rapide…").
❌ Paragraphes vides type "Le nettoyage de toiture est important pour votre maison".
❌ Promesses non vérifiables ("nous garantissons à vie").

---

## Guides

### Critères pour publier un guide

- Une **question réelle** que se posent les propriétaires (vérifiable via Search Console après publication, ou via outils type AlsoAsked, AnswerThePublic).
- Une **réponse claire et nuancée**.
- Une **expertise concrète** : si on n'a rien de spécifique à dire, on ne publie pas.

### Format

- Intro : la question + un teasing de la réponse
- 5 à 7 sections H2 qui structurent la réponse
- FAQ courte (4-6 questions complémentaires)
- Maillage interne vers services et villes pertinents
- Article schema + FAQPage schema

---

## Pages problèmes

### Format type

- Symptômes (ce que voit le propriétaire)
- Causes (origines techniques)
- Conséquences (pourquoi agir)
- Solutions (étapes ou variantes)
- FAQ
- Liens vers les services / villes / guides associés

### Anti-pattern

❌ Décrire le problème sans donner aucune solution actionnable.
❌ Solutions trop génériques ("contactez un professionnel" sans plus).

---

## Réalisations

### Statut clair

Tant qu'on n'a pas de vrai chantier documenté avec photos avant/après, **les réalisations sont des modèles**. La mention "Exemple de réalisation à personnaliser avec les photos du chantier" doit être visible.

### Quand devient-on légitime ?

Dès qu'on a :
- Photos avant/après réelles (avec accord du client)
- Ville et zone précises
- Description honnête de l'état avant et du résultat
- Date du chantier

À ce moment-là, retirer la mention "à personnaliser" et ajouter une marge de description plus engagée.

---

## Photos

### Règles

- Toutes les photos doivent être **vos propres photos** ou des images libres de droits avec licence vérifiée.
- Pas de photos volées sur Pinterest / Google Images / sites de concurrents.
- Pas de photos AI mélangées à de vraies photos sans transparence.
- Toujours **alt text descriptif** ("Toiture en tuile canal après démoussage à Caudéran").

---

## Avis clients

### Règles non négociables

- Aucun avis fictif, jamais.
- Pas de scripts ou de templates pour "écrire des avis types" et les attribuer à des prénoms.
- Si vous voulez afficher des avis, intégrez les **vrais** avis Google (via API GBP ou screenshot avec citation et lien).

### Mieux vaut zéro avis qu'un faux avis

Google détecte de mieux en mieux les schémas frauduleux. Une pénalité ou une suppression de fiche GBP est dévastatrice.

---

## Tarifs et prix

### Règles

- **Aucun prix ferme au m²** affiché sans diagnostic.
- Fourchettes indicatives possibles si **honnêtement larges**.
- Préciser systématiquement "sur devis" pour le prix réel.
- Ne jamais inventer un tarif "concurrentiel" pour la SERP.

---

## Maillage interne

### Règles d'or

- Chaque page doit recevoir des liens depuis au moins 3 autres pages du site.
- Chaque page doit pointer vers au moins 5 autres pages du site.
- Les ancres doivent être **descriptives et variées** (pas que "cliquez ici").
- Pas de liens artificiels (lien vers une page sans rapport sémantique).

---

## SEO Control Center

Avant de créer une nouvelle page, l'ajouter dans `data/seo-control-center.ts` avec :
- URL
- Type
- Mot-clé principal
- Intention
- Maillage prévu
- Statut "to-publish"

Une fois publiée, passer en "published" puis en "to-optimize" si le suivi indique qu'elle peut faire mieux.

---

## Fréquence d'audit

- **Mensuel** : repérer les pages qui n'ont aucune impression dans Search Console depuis 2 mois → enrichir, fusionner, ou désindexer.
- **Trimestriel** : vérifier la cohérence du maillage interne (outils type Screaming Frog gratuit jusqu'à 500 URLs).
- **Annuel** : audit éditorial complet, mise à jour des dates, des FAQ, des prix indicatifs si évolution réelle.

---

## En une phrase

> On publie moins, mais on publie mieux. Une page qui n'apporte rien d'unique ne se publie pas, peu importe son potentiel SEO théorique.
