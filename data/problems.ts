// Silo problèmes : pages qui répondent à des intentions de recherche centrées sur un symptôme.

export type FAQItem = { q: string; a: string };

export type Problem = {
  slug: string;
  title: string;
  metaDescription: string;
  h1: string;
  primaryKeyword: string;
  secondaryKeywords: string[];
  intro: string;
  symptoms: string[];
  causes: string[];
  consequences: string[];
  solutions: { title: string; text: string }[];
  faq: FAQItem[];
  relatedServices?: string[];
  relatedGuides?: string[];
  relatedCities?: string[];
};

export const problems: Problem[] = [
  {
    slug: "mousse-sur-toiture",
    title: "Mousse sur toiture : causes, risques et solutions",
    metaDescription: "Mousse sur toiture : pourquoi elle apparaît, ses risques réels, comment l'éliminer durablement. Conseils pros pour Bordeaux et Gironde.",
    h1: "Mousse sur toiture : causes et solutions",
    primaryKeyword: "mousse sur toiture",
    secondaryKeywords: ["enlever mousse toit", "toit envahi mousse", "traitement mousse toiture"],
    intro: "La mousse sur une toiture est l'un des signes les plus visibles d'un toit qui demande de l'attention. Voici une analyse complète : pourquoi elle s'installe, ce qu'elle entraîne, et comment la traiter efficacement.",
    symptoms: [
      "Plaques vertes ou noires sur les tuiles",
      "Coussinets de mousse épais sur les arêtes",
      "Tuiles qui restent humides longtemps après la pluie",
      "Gouttières fréquemment bouchées par des fragments de mousse",
    ],
    causes: [
      "Humidité ambiante élevée (climat girondin, bord de mer, marais)",
      "Ombre permanente (arbres proches, pans nord)",
      "Tuiles devenues poreuses avec le temps",
      "Pollution de l'air et particules organiques",
    ],
    consequences: [
      "Tuiles qui se dégradent plus vite",
      "Cycles gel/dégel destructeurs sur la couche de surface",
      "Évacuations bouchées et ruissellements parasites",
      "Risque accru d'infiltration à terme",
    ],
    solutions: [
      { title: "Démoussage curatif", text: "Élimination mécanique des mousses installées (brossage, basse pression) puis traitement biocide qui détruit les spores restantes." },
      { title: "Anti-mousse rémanent", text: "Application d'un produit qui continue d'agir plusieurs années pour limiter la repousse." },
      { title: "Hydrofuge en complément", text: "Pour imperméabiliser la couche de surface des tuiles et freiner le processus." },
      { title: "Aménagement environnemental", text: "Élagage de branches qui ombragent en permanence, nettoyage des gouttières, surveillance régulière." },
    ],
    faq: [
      { q: "La mousse va-t-elle abîmer ma toiture rapidement ?", a: "Pas du jour au lendemain, mais elle accélère le vieillissement. Plus on traite tôt, mieux c'est." },
      { q: "Le traitement détruit-il la mousse définitivement ?", a: "Le préventif rémanent freine la repousse pendant plusieurs années, mais à long terme elle peut revenir si l'environnement reste favorable." },
      { q: "Mousse uniquement côté nord, est-ce normal ?", a: "Oui, c'est très classique. Le nord reçoit moins de soleil et reste humide plus longtemps." },
      { q: "Peut-on simplement gratter la mousse ?", a: "Possible mais insuffisant : sans traitement biocide, elle repousse en quelques mois." },
    ],
    relatedServices: ["demoussage-toiture-bordeaux", "nettoyage-toiture-bordeaux"],
    relatedGuides: ["mousse-toiture-danger", "quand-demousser-sa-toiture"],
    relatedCities: ["merignac", "pessac", "gradignan", "cestas"],
  },
  {
    slug: "tuiles-noires",
    title: "Tuiles noires sur toiture : que faire ?",
    metaDescription: "Tuiles noires : pourquoi elles foncent, est-ce grave, comment retrouver l'aspect d'origine. Diagnostic et solutions concrètes.",
    h1: "Tuiles noires : pourquoi et comment réagir",
    primaryKeyword: "tuiles noires",
    secondaryKeywords: ["toiture noire", "traces noires tuiles", "tuile encrassée"],
    intro: "Quand des tuiles deviennent noires, c'est rarement la couleur d'origine qui change : ce sont des dépôts biologiques ou minéraux qui s'installent. Bonne nouvelle, c'est presque toujours réversible.",
    symptoms: [
      "Versants entiers qui ont noirci",
      "Traces foncées qui s'étalent depuis les arêtes",
      "Tuiles d'un noir mat et uniforme",
      "Apparition progressive sur plusieurs années",
    ],
    causes: [
      "Algues microscopiques qui se développent dans l'humidité",
      "Lichens noirs",
      "Pollution atmosphérique (zones urbaines)",
      "Tuiles devenues poreuses qui retiennent les salissures",
    ],
    consequences: [
      "Esthétique nettement dégradée",
      "Tuiles qui peuvent s'altérer plus vite",
      "Effet thermique (un toit noir absorbe plus la chaleur en été)",
    ],
    solutions: [
      { title: "Diagnostic préalable", text: "Identifier si c'est de l'algue, du lichen, ou un dépôt minéral : la méthode change un peu." },
      { title: "Nettoyage adapté", text: "Méthode douce, brossage et basse pression, traitement spécifique selon l'origine." },
      { title: "Anti-mousse rémanent", text: "Indispensable pour empêcher la repousse rapide." },
      { title: "Hydrofuge", text: "Optionnel mais souvent pertinent pour stabiliser durablement le résultat." },
    ],
    faq: [
      { q: "Mes tuiles vont-elles redevenir comme neuves ?", a: "Très souvent oui. Parfois, sur tuile très poreuse, un voile reste : un hydrofuge coloré peut alors uniformiser." },
      { q: "Est-ce que ça revient vite ?", a: "Sans préventif, oui. Avec un traitement rémanent, plusieurs années de répit." },
      { q: "Tuiles noires = toiture en mauvais état ?", a: "Pas forcément. C'est souvent juste un encrassement de surface." },
      { q: "Peut-on faire ce nettoyage soi-même ?", a: "Risqué en hauteur et délicat techniquement. Un pro est plus sûr et plus durable." },
    ],
    relatedServices: ["nettoyage-toiture-bordeaux", "demoussage-toiture-bordeaux"],
    relatedGuides: ["nettoyage-toiture-haute-pression-danger"],
  },
  {
    slug: "toiture-poreuse",
    title: "Toiture poreuse : diagnostic et solutions",
    metaDescription: "Toiture poreuse : reconnaître les signes, comprendre les causes, choisir entre hydrofuge et réfection. Conseils d'expert.",
    h1: "Toiture poreuse : que faire ?",
    primaryKeyword: "toiture poreuse",
    secondaryKeywords: ["tuiles poreuses", "tuile absorbe eau", "toiture humide"],
    intro: "Une toiture poreuse n'est pas forcément en fin de vie. Selon l'état réel des tuiles, plusieurs solutions existent. Diagnostic d'abord, action ensuite.",
    symptoms: [
      "Tuiles qui restent sombres longtemps après la pluie",
      "Mousse qui revient malgré les traitements",
      "Sensation 'mate' au toucher",
      "Couleur des tuiles ternie",
    ],
    causes: [
      "Vieillissement naturel des matériaux",
      "Anciens nettoyages haute pression abusifs",
      "Cycles gel/dégel répétés",
      "Tuiles bas de gamme à l'origine",
    ],
    consequences: [
      "Humidité retenue qui favorise la mousse",
      "Vieillissement accéléré",
      "À terme, risque accru d'infiltration",
    ],
    solutions: [
      { title: "Diagnostic état réel", text: "Évaluer si la tuile est encore exploitable ou si elle est en fin de vie. La décision suit." },
      { title: "Nettoyage doux + hydrofuge", text: "Sur tuile encore exploitable, c'est la solution principale. L'hydrofuge restaure l'imperméabilité de surface." },
      { title: "Remplacement partiel", text: "Quelques tuiles très altérées peuvent être changées sans tout refaire." },
      { title: "Réfection", text: "Si la majorité est en fin de vie, la réfection devient pertinente." },
    ],
    faq: [
      { q: "L'hydrofuge sauve-t-il ma toiture ?", a: "Sur tuile encore saine, oui. Sur tuile en fin de vie, non." },
      { q: "Comment savoir où en sont mes tuiles ?", a: "Par diagnostic visuel et tactile. Un pro fait ça en quelques dizaines de minutes." },
      { q: "Peut-on appliquer un hydrofuge sur tuile très poreuse ?", a: "Possible mais avec réserves : la pénétration est différente, l'efficacité moindre." },
      { q: "Quel coût comparé à une réfection ?", a: "Hydrofuge : quelques milliers d'euros maximum sur surface moyenne. Réfection : largement supérieur. C'est un argument fort en faveur du traitement quand c'est pertinent." },
    ],
    relatedServices: ["traitement-hydrofuge-toiture-bordeaux", "nettoyage-toiture-bordeaux"],
    relatedGuides: ["toiture-poreuse-que-faire", "hydrofuge-toiture-incolore-ou-colore"],
  },
  {
    slug: "lichens-sur-tuiles",
    title: "Lichens sur tuiles : diagnostic et traitement",
    metaDescription: "Lichens sur tuiles : pourquoi ils apparaissent, dangers réels, traitement durable. Méthode pro pour s'en débarrasser.",
    h1: "Lichens sur tuiles : que faire ?",
    primaryKeyword: "lichens sur tuiles",
    secondaryKeywords: ["lichen toiture", "taches jaunes tuiles", "traitement lichen toit"],
    intro: "Les lichens, ces excroissances jaunes, oranges ou grises sur les tuiles, sont plus tenaces que la mousse. Voici comment les identifier et les traiter durablement.",
    symptoms: [
      "Taches rondes plates jaunes, oranges, grises ou noires",
      "Lichens qui s'étalent en collerette",
      "Difficulté à les retirer mécaniquement",
    ],
    causes: [
      "Air humide combiné à de la lumière",
      "Tuiles devenues poreuses, propices à l'accroche",
      "Pollution atmosphérique faible (lichens = bio-indicateurs d'air sain en réalité)",
    ],
    consequences: [
      "Dégradation lente de la couche de surface",
      "Esthétique altérée durablement",
      "Difficulté de traitement plus grande qu'avec une simple mousse",
    ],
    solutions: [
      { title: "Traitement biocide spécifique", text: "Les lichens demandent un produit spécifique, plus adapté que les anti-mousses standards." },
      { title: "Action mécanique douce", text: "Brossage adapté pour décoller les lichens sans agresser la tuile." },
      { title: "Délai d'action", text: "Le traitement met parfois plusieurs semaines à montrer son plein effet : il faut être patient." },
      { title: "Préventif rémanent", text: "Pour éviter la repousse, qui peut être plus rapide qu'avec la mousse simple." },
    ],
    faq: [
      { q: "Lichens et mousses, même chose ?", a: "Non : la mousse est une plante, le lichen est une symbiose champignon-algue. Les traitements diffèrent légèrement." },
      { q: "Les lichens font-ils des dégâts ?", a: "À long terme oui, par érosion lente de la couche de surface." },
      { q: "Une fois traités, les lichens reviennent ?", a: "Souvent moins vite que la mousse, mais cela arrive. Préventif recommandé." },
      { q: "Faut-il un produit spécifique pour les lichens ?", a: "Oui, idéalement. Les anti-mousses généralistes sont moins efficaces sur les lichens établis." },
    ],
    relatedServices: ["demoussage-toiture-bordeaux", "nettoyage-toiture-bordeaux"],
  },
  {
    slug: "traces-rouges-toiture",
    title: "Traces rouges sur toiture : origine et solutions",
    metaDescription: "Traces rouges sur tuiles : algues, oxydation, salissures. Identification et nettoyage adapté.",
    h1: "Traces rouges sur toiture : que faire ?",
    primaryKeyword: "traces rouges toiture",
    secondaryKeywords: ["taches rouges tuiles", "rouille toiture", "marques rouges toit"],
    intro: "Des traces rougeâtres sur une toiture peuvent avoir plusieurs origines : algues spécifiques, dépôts ferreux, ou simple usure de la couche colorée. Le diagnostic guide la solution.",
    symptoms: [
      "Traces rougeâtres ou orangées sur les versants",
      "Concentration parfois autour des points métalliques (faîtages, abergements)",
      "Évolution lente sur plusieurs années",
    ],
    causes: [
      "Algues spécifiques qui produisent un pigment rouge/orangé",
      "Oxydation au contact d'éléments métalliques",
      "Usure de la couche colorée d'origine sur certaines tuiles",
      "Dépôts venus de zinc/cuivre voisins",
    ],
    consequences: [
      "Esthétique dégradée",
      "Pas toujours de dégât technique grave, surtout sur usure de couleur",
      "Possible accélération du vieillissement si la cause est biologique",
    ],
    solutions: [
      { title: "Identification de la cause", text: "Algue ? Oxydation ? Usure ? Le diagnostic précise." },
      { title: "Nettoyage adapté", text: "Méthode douce avec produit ciblé selon l'origine." },
      { title: "Hydrofuge coloré éventuel", text: "Si la couche de couleur est usée, un hydrofuge coloré peut uniformiser." },
      { title: "Traitement préventif", text: "Pour éviter le retour si l'origine est biologique." },
    ],
    faq: [
      { q: "Est-ce de la rouille ?", a: "Rarement de la rouille pure. Plus souvent une algue ou une usure colorée." },
      { q: "Les traces rouges abîment-elles la toiture ?", a: "Pas forcément, surtout si c'est une usure de couleur. Le diagnostic distingue les cas." },
      { q: "Peut-on retrouver la couleur d'origine ?", a: "Souvent oui par nettoyage, parfois avec hydrofuge coloré pour uniformiser." },
      { q: "Faut-il intervenir d'urgence ?", a: "Pas urgent, mais ne pas laisser s'étendre indéfiniment." },
    ],
    relatedServices: ["nettoyage-toiture-bordeaux", "traitement-hydrofuge-toiture-bordeaux"],
  },
  {
    slug: "infiltration-apres-mousse-toiture",
    title: "Infiltration après mousse sur toiture : que faire ?",
    metaDescription: "Infiltration liée à une toiture encrassée : diagnostic, mesures d'urgence, plan d'action. Conseils pros pour limiter les dégâts.",
    h1: "Infiltration et toiture encrassée : plan d'action",
    primaryKeyword: "infiltration mousse toiture",
    secondaryKeywords: ["toiture qui fuit mousse", "infiltration tuile poreuse", "toit qui prend l'eau"],
    intro: "Quand une infiltration survient sur une toiture déjà bien encrassée, le lien est souvent direct. Voici comment réagir intelligemment, étape par étape.",
    symptoms: [
      "Auréole sous combles ou au plafond",
      "Charpente humide ou tachée",
      "Isolation imbibée par endroits",
      "Goutte à goutte par temps de pluie",
    ],
    causes: [
      "Mousse épaisse qui retient l'eau et la fait stagner",
      "Tuiles devenues poreuses qui absorbent au lieu d'évacuer",
      "Tuiles fissurées ou déplacées masquées sous la mousse",
      "Évacuations bouchées qui font refluer l'eau",
    ],
    consequences: [
      "Charpente fragilisée à terme",
      "Isolation à remplacer si gravement imbibée",
      "Risque sanitaire (moisissures)",
      "Coût croissant si non traité",
    ],
    solutions: [
      { title: "Mesures d'urgence", text: "Limiter l'humidité intérieure (seau, bâche), aérer, sécuriser la zone. Pas de réparation pérenne sans diagnostic." },
      { title: "Diagnostic précis", text: "Localiser le ou les points d'entrée d'eau, évaluer l'état de la couverture, des tuiles, de la sous-toiture." },
      { title: "Réparations ciblées", text: "Remplacement de tuiles cassées, scellement, nettoyage des évacuations." },
      { title: "Traitement global", text: "Une fois la fuite stoppée, démoussage et éventuel hydrofuge pour stabiliser durablement." },
    ],
    faq: [
      { q: "Faut-il refaire toute la toiture ?", a: "Pas toujours. Souvent, des réparations ciblées + entretien global suffisent." },
      { q: "Mon assurance prend-elle en charge ?", a: "Selon votre contrat. Beaucoup couvrent les infiltrations, surtout si l'entretien a été régulier. À vérifier rapidement." },
      { q: "Combien de temps pour réparer une infiltration ?", a: "De quelques heures à plusieurs jours selon la cause." },
      { q: "Démousser ma toiture aurait-il évité l'infiltration ?", a: "Souvent oui : un entretien régulier limite considérablement le risque." },
    ],
    relatedServices: ["nettoyage-toiture-bordeaux", "demoussage-toiture-bordeaux"],
    relatedGuides: ["mousse-toiture-danger"],
  },
  {
    slug: "gouttieres-bouchees",
    title: "Gouttières bouchées : causes, risques, solutions",
    metaDescription: "Gouttières bouchées : pourquoi, conséquences, comment les nettoyer durablement. Lien avec l'entretien de toiture.",
    h1: "Gouttières bouchées : que faire ?",
    primaryKeyword: "gouttières bouchées",
    secondaryKeywords: ["nettoyage gouttières", "gouttière qui déborde", "évacuation toiture"],
    intro: "Des gouttières bouchées sont la conséquence la plus visible d'un entretien insuffisant. Elles aggravent en retour les problèmes de toiture. Le cercle vicieux peut se casser facilement.",
    symptoms: [
      "Eau qui déborde par-dessus les gouttières lors de pluie",
      "Végétation qui pousse dans les gouttières",
      "Ruissellements anormaux en façade",
      "Stagnation d'eau dans les chéneaux",
    ],
    causes: [
      "Feuilles mortes accumulées",
      "Fragments de mousse provenant de la toiture",
      "Aiguilles de pin (en pinède)",
      "Nids divers (oiseaux, insectes)",
    ],
    consequences: [
      "Façade dégradée par ruissellement",
      "Infiltration possible au niveau des entrées de gouttière",
      "Sous-toiture humide à terme",
      "Mousse aggravée sur la toiture (cycle vicieux)",
    ],
    solutions: [
      { title: "Nettoyage des gouttières", text: "Retrait manuel des débris, contrôle visuel, écoulement testé." },
      { title: "Combinaison avec démoussage", text: "Si la mousse de la toiture nourrit les gouttières, traiter les deux ensemble est cohérent." },
      { title: "Pose de protections", text: "Grilles ou crapaudines pour limiter les obstructions, surtout en environnement boisé." },
      { title: "Entretien régulier", text: "Idéalement deux fois par an, surtout après l'automne." },
    ],
    faq: [
      { q: "À quelle fréquence nettoyer les gouttières ?", a: "Une à deux fois par an minimum, plus fréquemment en pinède ou sous arbres." },
      { q: "Les grilles anti-feuilles sont-elles efficaces ?", a: "Plutôt oui, mais elles ne dispensent pas d'un contrôle régulier." },
      { q: "Peut-on nettoyer les gouttières en même temps que la toiture ?", a: "Très recommandé, surtout en environnement boisé." },
      { q: "Gouttière qui déborde = toujours un bouchon ?", a: "Souvent oui, parfois c'est un défaut de pente ou une casse. Diagnostic à faire." },
    ],
    relatedServices: ["nettoyage-toiture-bordeaux", "demoussage-toiture-bordeaux"],
    relatedCities: ["gradignan", "cestas", "saint-medard-en-jalles"],
  },
];

export const problemBySlug = (slug: string) => problems.find((p) => p.slug === slug);
export const allProblemSlugs = problems.map((p) => p.slug);
