// Silo comparatifs : pages de décision avec intention forte SEO.

export type FAQItem = { q: string; a: string };

export type Comparatif = {
  slug: string;
  title: string;
  metaDescription: string;
  h1: string;
  primaryKeyword: string;
  secondaryKeywords: string[];
  intro: string;
  // Comparaison structurée : 2 options à comparer sur N critères
  optionA: { name: string; pros: string[]; cons: string[]; idealFor: string };
  optionB: { name: string; pros: string[]; cons: string[]; idealFor: string };
  comparisonTable: { criterion: string; a: string; b: string }[];
  verdict: string;
  faq: FAQItem[];
  relatedServices?: string[];
  publishedAt: string;
  updatedAt: string;
};

export const comparatifs: Comparatif[] = [
  {
    slug: "hydrofuge-vs-peinture-toiture",
    title: "Hydrofuge ou peinture toiture : quelle solution choisir ?",
    metaDescription: "Hydrofuge vs peinture toiture : différences, durée de vie, coût, esthétique. Le comparatif honnête pour faire le bon choix.",
    h1: "Hydrofuge ou peinture toiture : que choisir ?",
    primaryKeyword: "hydrofuge ou peinture toiture",
    secondaryKeywords: ["peinture toit comparatif", "hydrofuge vs peinture", "imperméabilisation tuiles"],
    intro:
      "Quand une toiture montre des signes de fatigue, deux solutions reviennent souvent : appliquer un hydrofuge ou repeindre les tuiles. Les deux ont l'air d'aller dans le même sens, mais leur logique est très différente. Voici une comparaison honnête.",
    optionA: {
      name: "Hydrofuge",
      pros: [
        "Pénètre dans la tuile sans former de film épais",
        "Imperméabilise sans bloquer la respiration du matériau",
        "Effet perlant durable (5 à 10 ans)",
        "Préserve l'aspect d'origine (version incolore)",
        "Pas de risque d'écaillage",
      ],
      cons: [
        "Effet visuel discret en version incolore",
        "Ne corrige pas une tuile cassée ou très altérée",
        "Application demande une tuile sèche et propre",
      ],
      idealFor: "Toitures saines à légèrement poreuses dont on veut prolonger la durée de vie sans changer l'aspect.",
    },
    optionB: {
      name: "Peinture toiture",
      pros: [
        "Effet visuel marqué immédiatement",
        "Permet de changer la couleur",
        "Couvre les hétérogénéités fortes",
      ],
      cons: [
        "Forme un film qui peut s'écailler",
        "Bloque la respiration du matériau (risque de cloquage)",
        "Durée de vie souvent plus courte",
        "Refaire une peinture coûte cher",
        "Mauvaise image en cas de revente (acheteurs méfiants)",
      ],
      idealFor: "Cas très spécifiques où l'esthétique radicale prime sur la pérennité technique.",
    },
    comparisonTable: [
      { criterion: "Imperméabilité", a: "Excellente, par pénétration", b: "Bonne, par film de surface" },
      { criterion: "Durée de vie", a: "5 à 10 ans (qualité pro)", b: "Souvent 3 à 7 ans avant ré-application" },
      { criterion: "Aspect", a: "Discret (incolore) ou marqué (coloré)", b: "Très marqué, uniformisé" },
      { criterion: "Risque d'écaillage", a: "Aucun", b: "Réel sur tuile poreuse ou en cas de mauvaise préparation" },
      { criterion: "Respiration de la tuile", a: "Conservée", b: "Bloquée" },
      { criterion: "Coût initial", a: "Modéré", b: "Plus élevé en général" },
      { criterion: "Coût de renouvellement", a: "Modéré (re-application simple)", b: "Élevé (décapage souvent nécessaire)" },
      { criterion: "Avis des couvreurs", a: "Très majoritairement favorable", b: "Globalement déconseillée par la profession" },
    ],
    verdict:
      "Dans 95 % des cas, l'hydrofuge est la solution la plus saine et la plus pérenne. La peinture toiture résout un problème esthétique à court terme mais en crée souvent à moyen terme. Si votre toiture est saine, partez sur un nettoyage + démoussage + hydrofuge — l'effet est durable et respectueux du matériau.",
    faq: [
      { q: "Pourquoi les couvreurs déconseillent souvent la peinture ?", a: "Parce qu'un film qui ne respire pas peut piéger l'humidité dans la tuile, accélérer le gel-dégel et provoquer un écaillage progressif. L'hydrofuge évite ce problème." },
      { q: "Peut-on appliquer un hydrofuge sur une toiture déjà peinte ?", a: "Très limité. Souvent il faut décaper la peinture avant d'appliquer un hydrofuge, ce qui complique et renchérit l'opération." },
      { q: "Quelle solution se voit le plus ?", a: "La peinture, surtout en version vive. L'hydrofuge coloré donne un effet plus naturel." },
      { q: "Combien de temps un hydrofuge bien appliqué tient-il ?", a: "Généralement 5 à 10 ans selon le produit et l'exposition." },
    ],
    relatedServices: ["traitement-hydrofuge-toiture-bordeaux"],
    publishedAt: "2026-01-30",
    updatedAt: "2026-05-05",
  },
  {
    slug: "demoussage-manuel-vs-chimique",
    title: "Démoussage manuel ou chimique : que choisir ?",
    metaDescription: "Démoussage manuel vs chimique : avantages, limites, quand combiner les deux. Le guide pratique pour bien choisir.",
    h1: "Démoussage manuel ou chimique : comment choisir ?",
    primaryKeyword: "démoussage manuel ou chimique",
    secondaryKeywords: ["démoussage mécanique", "produit anti-mousse toiture", "comparatif démoussage"],
    intro:
      "Le démoussage d'une toiture peut être effectué à la main (mécanique) ou avec des produits (chimique). Les deux ne s'opposent pas : ce sont deux étapes complémentaires d'une intervention bien conduite.",
    optionA: {
      name: "Démoussage manuel / mécanique",
      pros: [
        "Élimine immédiatement les mousses installées",
        "Effet visuel direct",
        "Pas de produit chimique ajouté à cette étape",
      ],
      cons: [
        "Sans traitement complémentaire, la mousse repousse",
        "Demande de la précaution sur tuile fragile",
        "Plus long et donc parfois plus coûteux",
      ],
      idealFor: "Première étape d'une intervention complète : retirer le visible avant de traiter en profondeur.",
    },
    optionB: {
      name: "Démoussage chimique (biocide rémanent)",
      pros: [
        "Détruit les spores invisibles",
        "Effet rémanent : freine la repousse pendant plusieurs années",
        "Action en profondeur",
      ],
      cons: [
        "Ne retire pas immédiatement les mousses installées (ce n'est pas son rôle)",
        "Demande des produits homologués et un dosage précis",
        "Doit être appliqué dans des conditions météo correctes",
      ],
      idealFor: "Deuxième étape : empêcher la repousse après élimination mécanique.",
    },
    comparisonTable: [
      { criterion: "Effet visuel immédiat", a: "Oui", b: "Non" },
      { criterion: "Effet long terme", a: "Limité (la mousse repousse vite)", b: "Significatif (2 à 5 ans)" },
      { criterion: "Action sur les spores", a: "Aucune", b: "Forte" },
      { criterion: "Risque pour la tuile", a: "Existe si méthode trop agressive", b: "Faible si produit homologué et bien dosé" },
      { criterion: "Combinaison ?", a: "Indispensable", b: "Indispensable" },
    ],
    verdict:
      "Ce n'est pas un choix entre deux méthodes : c'est une combinaison. Une intervention pro consiste presque toujours en : démoussage mécanique pour retirer le visible, puis traitement biocide rémanent pour stabiliser le résultat. Choisir l'un sans l'autre, c'est soit un effet de court terme, soit un effet partiel.",
    faq: [
      { q: "Peut-on faire seulement un démoussage manuel ?", a: "Oui, mais la mousse reviendra vite. À éviter sauf cas très ponctuels." },
      { q: "Peut-on faire seulement un traitement chimique ?", a: "Oui, mais les mousses installées resteront visibles, le biocide les fera mourir lentement sans les retirer mécaniquement." },
      { q: "Le biocide est-il dangereux pour les plantes ?", a: "Avec dosage et protections adaptés, l'impact est très limité. C'est un point que nous gérons systématiquement." },
      { q: "Quelle saison privilégier ?", a: "Printemps et automne : météo stable, séchage rapide, conditions idéales pour les deux étapes." },
    ],
    relatedServices: ["demoussage-toiture-bordeaux"],
    publishedAt: "2026-02-02",
    updatedAt: "2026-05-05",
  },
  {
    slug: "tuile-canal-vs-tuile-mecanique",
    title: "Tuile canal ou tuile mécanique : quelles différences ?",
    metaDescription: "Tuile canal vs tuile mécanique : différences techniques, durée de vie, entretien, coût. Le comparatif pour comprendre votre toiture.",
    h1: "Tuile canal ou tuile mécanique : comparatif",
    primaryKeyword: "tuile canal ou tuile mécanique",
    secondaryKeywords: ["différence tuile canal mécanique", "type tuile toiture", "comparatif tuiles"],
    intro:
      "Tuile canal et tuile mécanique sont les deux familles les plus courantes en Gironde. Leur entretien diffère, leur durée de vie aussi. Voici les différences essentielles à connaître.",
    optionA: {
      name: "Tuile canal",
      pros: [
        "Esthétique méridionale et patrimoniale",
        "Très bonne ventilation naturelle",
        "Matériau noble (terre cuite)",
        "Patine dans le temps avec un charme spécifique",
      ],
      cons: [
        "Plus poreuse, demande un entretien plus suivi",
        "Pose plus longue et plus coûteuse",
        "Plus sensible à la haute pression abusive",
        "Devient parfois friable après plusieurs décennies",
      ],
      idealFor: "Bâti ancien, maisons traditionnelles girondines, propriétés viticoles, secteurs patrimoniaux.",
    },
    optionB: {
      name: "Tuile mécanique",
      pros: [
        "Pose rapide grâce aux emboîtements",
        "Moins poreuse en général",
        "Coût initial souvent inférieur",
        "Choix de finitions étendu",
      ],
      cons: [
        "Esthétique moins patrimoniale",
        "Vieillit moins joliment qu'une tuile canal",
        "Certaines tuiles béton perdent leur teinte avec le temps",
      ],
      idealFor: "Constructions modernes, pavillons, rénovations cherchant un compromis durabilité/coût.",
    },
    comparisonTable: [
      { criterion: "Origine", a: "Tradition méridionale, antique", b: "Apparue à la fin du XIXe siècle" },
      { criterion: "Forme", a: "Galbée, posée par paires", b: "Plate avec emboîtement" },
      { criterion: "Porosité", a: "Plus marquée avec l'âge", b: "Plus faible en général" },
      { criterion: "Pose", a: "Lente, savoir-faire fort", b: "Plus rapide (emboîtement)" },
      { criterion: "Entretien", a: "Suivi régulier recommandé", b: "Plus tolérant à long entretien" },
      { criterion: "Hydrofuge utile ?", a: "Très souvent", b: "Selon état" },
      { criterion: "Durée de vie", a: "Souvent un siècle si bien entretenue", b: "50 à 80 ans selon qualité" },
    ],
    verdict:
      "La tuile canal a un caractère que rien ne remplace : elle est faite pour durer si on l'entretient. La tuile mécanique est plus pragmatique, plus accessible. Le bon choix dépend du bâti existant, de l'environnement et de l'esthétique recherchée. Dans les deux cas, l'entretien régulier (nettoyage doux, démoussage rémanent, hydrofuge si pertinent) est ce qui détermine la longévité réelle.",
    faq: [
      { q: "Peut-on mélanger les deux sur une même toiture ?", a: "Techniquement possible mais esthétiquement risqué. À éviter sauf raison patrimoniale forte." },
      { q: "La tuile canal est-elle plus chère à l'achat ?", a: "Souvent oui, surtout avec une pose traditionnelle. À l'usage, sa longévité compense." },
      { q: "Comment entretenir une tuile mécanique ?", a: "Nettoyage doux, démoussage rémanent. Hydrofuge utile si la tuile commence à perdre sa couche de surface." },
      { q: "Comment reconnaître son type de tuile ?", a: "Tuile canal = forme galbée, posée en paires. Tuile mécanique = plate avec emboîtements visibles. En cas de doute, un diagnostic le confirme." },
    ],
    relatedServices: ["nettoyage-toiture-bordeaux", "traitement-hydrofuge-toiture-bordeaux"],
    publishedAt: "2026-02-04",
    updatedAt: "2026-05-05",
  },
];

export const comparatifBySlug = (slug: string) => comparatifs.find((c) => c.slug === slug);
export const allComparatifSlugs = comparatifs.map((c) => c.slug);
