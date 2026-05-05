// Quartiers de Bordeaux — pages locales hyper-fines.
// Structure différente des villes : focus quartier, bâti spécifique, rues emblématiques.

export type FAQItem = { q: string; a: string };

export type Quartier = {
  slug: string;             // ex: "cauderan"
  name: string;             // ex: "Caudéran"
  parentCity: "Bordeaux";
  postalCode: string;
  // URL convention : /nettoyage-toiture-bordeaux-{slug}
  habitat: string;
  roofTypes: string[];
  intro: string;
  localContext: string;
  whyHere: string;
  // Rues / repères pour ancrer le contenu
  landmarks: string[];
  faq: FAQItem[];
};

export const quartiers: Quartier[] = [
  {
    slug: "cauderan",
    name: "Caudéran",
    parentCity: "Bordeaux",
    postalCode: "33200",
    habitat:
      "Maisons bourgeoises bordelaises, échoppes, villas familiales sur grands jardins. Quartier résidentiel, calme, très arboré.",
    roofTypes: ["Tuiles canal anciennes", "Quelques toitures en tuile mécanique sur rénovations"],
    intro:
      "Caudéran est l'un des quartiers les plus résidentiels de Bordeaux : grandes maisons, jardins arborés, ambiance presque pavillonnaire à deux pas du centre. Cette configuration accélère l'apparition de mousse sur les toitures, en particulier sur les pans orientés au nord.",
    localContext:
      "Caudéran combine bâti ancien et environnement très arboré. Les jardins matures, les chênes et platanes typiques du quartier projettent une ombre permanente sur de nombreux versants, ce qui favorise l'humidité résiduelle et le développement biologique sur les tuiles. Les toitures en tuile canal patinées sont fréquentes et demandent une approche douce.",
    whyHere:
      "Connaître Caudéran, ses rues larges, ses maisons sur reculement et son bâti patiné permet d'aborder chaque chantier avec la finesse adaptée. Pas de méthode brutale, pas d'agression de tuile centenaire.",
    landmarks: ["Avenue Louis-Barthou", "Place de l'Église de Caudéran", "Parc Bordelais (proximité)"],
    faq: [
      { q: "Vous intervenez à Caudéran ?", a: "Oui, régulièrement, avec une approche adaptée au bâti bourgeois caudéranais." },
      { q: "Mon toit en tuile canal ancienne, comment faites-vous ?", a: "Diagnostic préalable, méthode très douce, brossage et basse pression contrôlée, puis traitement biocide rémanent. Hydrofuge incolore en option pour préserver l'aspect d'origine." },
      { q: "Faut-il une autorisation pour intervenir à Caudéran ?", a: "Pour un nettoyage simple, généralement non. Pour de la nacelle sur voie publique, une autorisation peut être demandée — nous nous en occupons si besoin." },
      { q: "Vous gérez les copropriétés sur Caudéran ?", a: "Oui, sur étude. Plusieurs petits collectifs et villas en copropriété sur le quartier." },
      { q: "Combien de temps pour une maison classique de Caudéran ?", a: "Souvent une journée complète, parfois plus selon la surface et l'état d'encrassement." },
    ],
  },
  {
    slug: "chartrons",
    name: "Chartrons",
    parentCity: "Bordeaux",
    postalCode: "33000",
    habitat: "Échoppes, maisons de négociants, immeubles haussmanniens, anciens chais réhabilités.",
    roofTypes: ["Tuiles canal", "Toitures plates type chai", "Quelques zincs"],
    intro:
      "Les Chartrons concentrent un patrimoine architectural exceptionnel hérité du commerce du vin : échoppes, hôtels particuliers, anciens chais. Les toitures y demandent un savoir-faire respectueux du bâti et une vraie maîtrise de la mitoyenneté.",
    localContext:
      "Tissu urbain dense, mitoyenneté permanente, proximité immédiate de la Garonne. L'humidité fluviale couplée à la pollution urbaine accélère l'encrassement biologique et minéral des couvertures. Les anciens chais aux toitures plates ou en faible pente nécessitent souvent un traitement spécifique.",
    whyHere:
      "Travailler aux Chartrons, c'est savoir gérer les contraintes d'accès en mitoyenneté dense et préserver un patrimoine classé. Notre approche est calibrée pour le bâti haussmannien et pour les chais.",
    landmarks: ["Rue Notre-Dame", "Place du Marché des Chartrons", "Quai des Chartrons"],
    faq: [
      { q: "Vous intervenez sur les hôtels particuliers des Chartrons ?", a: "Oui, sur étude, avec une approche très soignée pour le patrimoine classé." },
      { q: "L'humidité de la Garonne change la donne ?", a: "Oui, elle accélère le développement biologique. Un traitement préventif rémanent est particulièrement utile." },
      { q: "Vous gérez les chais réhabilités ?", a: "Oui, les toitures plates ou en faible pente demandent une méthode adaptée que nous maîtrisons." },
      { q: "Comment gérer les voisins en mitoyenneté ?", a: "Communication en amont, protections soignées, créneaux adaptés. Tout est anticipé en amont." },
      { q: "Délais d'intervention aux Chartrons ?", a: "Variable selon planning et autorisations éventuelles, en général quelques semaines." },
    ],
  },
  {
    slug: "bastide",
    name: "La Bastide",
    parentCity: "Bordeaux",
    postalCode: "33100",
    habitat: "Mix entre bâti ancien rive droite, maisons rénovées, immeubles modernes du quartier en mutation.",
    roofTypes: ["Tuiles mécaniques", "Tuiles canal sur ancien", "Toitures terrasses sur récent"],
    intro:
      "La Bastide, sur la rive droite de la Garonne, est un quartier en pleine transformation. Bâti ancien et architecture contemporaine cohabitent. Les toitures y présentent une diversité réelle, et chaque intervention demande un diagnostic précis.",
    localContext:
      "Rive droite, exposition à l'humidité fluviale, présence de friches industrielles réhabilitées. Le bâti ancien côtoie les immeubles récents, ce qui implique des méthodes différentes selon les ensembles.",
    whyHere:
      "L'expérience du bâti rive droite et la capacité à passer d'une tuile canal centenaire à une couverture moderne en quelques rues fait la différence à La Bastide.",
    landmarks: ["Place Stalingrad", "Jardin botanique de la Bastide", "Quai de Brazza"],
    faq: [
      { q: "Vous intervenez à La Bastide ?", a: "Oui, sur tout le quartier, ancien comme récent." },
      { q: "Toitures terrasses sur les immeubles récents, vous savez faire ?", a: "Sur étude, avec méthode adaptée aux complexes d'étanchéité contemporains." },
      { q: "L'humidité de la Garonne joue ?", a: "Comme aux Chartrons : oui, l'humidité fluviale accélère le processus." },
      { q: "Quel délai pour un devis ?", a: "Quelques jours en moyenne." },
      { q: "Vous gérez les copros récentes ?", a: "Oui, sur étude des contraintes." },
    ],
  },
  {
    slug: "nansouty",
    name: "Nansouty",
    parentCity: "Bordeaux",
    postalCode: "33800",
    habitat: "Échoppes bordelaises classiques, petites maisons de ville, ambiance village dans la ville.",
    roofTypes: ["Tuiles canal", "Tuiles mécaniques sur rénovations"],
    intro:
      "Nansouty est l'archétype du quartier d'échoppes bordelaises : petites maisons mitoyennes, surfaces de toiture modestes, ambiance résidentielle calme. L'entretien y demande une approche fine et une bonne gestion des contraintes d'accès.",
    localContext:
      "Mitoyenneté omniprésente, surfaces de toiture limitées mais accès parfois compliqué. Le bâti ancien est délicat à manipuler. Beaucoup de toitures patinées par 80 ou 100 ans.",
    whyHere:
      "Gérer une intervention sur une échoppe à Nansouty, c'est avant tout savoir limiter l'impact sur les voisins et préserver une couverture parfois fragile.",
    landmarks: ["Place Nansouty", "Rue de Pessac", "Cours de la Somme"],
    faq: [
      { q: "Mon échoppe à Nansouty est ancienne, vous savez intervenir ?", a: "Oui, c'est même un de nos terrains habituels. Méthode très douce et préservation du bâti." },
      { q: "Surfaces petites, ça se ressent sur le prix ?", a: "Oui, mais le coût fixe d'installation reste à considérer. Les petites surfaces ne sont pas proportionnellement les moins chères." },
      { q: "Comment gérer les voisins très proches ?", a: "Communication, bâchage, créneaux adaptés. Standard pour nous à Nansouty." },
      { q: "Hydrofuge sur tuile canal patinée, c'est pertinent ?", a: "Souvent oui, pour stabiliser une tuile devenue poreuse sans agresser le caractère du bâti." },
      { q: "Délais ?", a: "Quelques jours pour le diagnostic puis intervention selon planning." },
    ],
  },
  {
    slug: "saint-augustin",
    name: "Saint-Augustin",
    parentCity: "Bordeaux",
    postalCode: "33000",
    habitat: "Maisons familiales, échoppes, quelques immeubles modernes. Quartier proche du Stade Chaban-Delmas.",
    roofTypes: ["Tuiles canal", "Tuiles mécaniques"],
    intro:
      "Saint-Augustin combine bâti ancien et secteurs résidentiels familiaux. Les toitures y présentent les problématiques classiques de mousse et de lichens, avec une intensité variable selon l'exposition et la présence d'arbres.",
    localContext:
      "Quartier mixte, beaucoup de jardins, exposition variable. Pas de spécificité extrême mais une diversité de bâti qui demande un diagnostic au cas par cas.",
    whyHere:
      "Saint-Augustin réclame une lecture fine du bâti pour calibrer la bonne méthode entre une échoppe ancienne et une maison familiale plus récente.",
    landmarks: ["Stade Chaban-Delmas (proximité)", "Place de l'Église Saint-Augustin", "Rue Mondenard"],
    faq: [
      { q: "Vous intervenez à Saint-Augustin ?", a: "Oui, sur tout le quartier." },
      { q: "Mon toit est récent, est-ce utile ?", a: "Si vous voyez de la mousse, oui. Plus on traite tôt, mieux c'est pour la durée de vie de la couverture." },
      { q: "Anti-mousse fort recommandé ici ?", a: "Selon l'exposition et la présence d'arbres dans votre jardin et celui des voisins." },
      { q: "Délai d'intervention ?", a: "Variable selon météo et planning." },
      { q: "Hydrofuge nécessaire ?", a: "Pas systématique. À voir selon l'état des tuiles." },
    ],
  },
  {
    slug: "bordeaux-maritime",
    name: "Bordeaux Maritime",
    parentCity: "Bordeaux",
    postalCode: "33300",
    habitat: "Bacalan, Lac, Aubiers : bâti ancien ouvrier, immeubles plus récents, anciens hangars réhabilités, secteurs en mutation.",
    roofTypes: ["Tuiles mécaniques", "Tuiles canal sur l'ancien", "Toitures industrielles réhabilitées"],
    intro:
      "Bordeaux Maritime regroupe Bacalan, le quartier du Lac et les Aubiers — un tissu hétérogène où patrimoine maritime et architecture contemporaine cohabitent. L'humidité importante de ce secteur en bordure de Garonne et de bassins favorise l'apparition rapide de mousses.",
    localContext:
      "Proximité immédiate de la Garonne et des bassins à flot, humidité forte, vents d'ouest fréquents. Les toitures y vieillissent plus rapidement que dans les secteurs plus secs de la ville.",
    whyHere:
      "Bordeaux Maritime, c'est de l'humidité marquée et un bâti varié : la méthode doit s'adapter chantier par chantier.",
    landmarks: ["Bassins à flot", "Cité du Vin", "Quartier de Bacalan"],
    faq: [
      { q: "L'humidité de la Garonne change beaucoup de choses ?", a: "Oui, elle accélère le développement biologique. Un traitement préventif rémanent est particulièrement utile à Bordeaux Maritime." },
      { q: "Vous travaillez sur les anciens hangars réhabilités ?", a: "Sur étude. Toitures industrielles réhabilitées : méthode spécifique." },
      { q: "Le quartier du Lac a-t-il des spécificités ?", a: "Bâti récent, proximité plan d'eau, humidité forte. Méthode standard avec préventif renforcé." },
      { q: "Délai d'intervention ?", a: "Quelques jours pour le diagnostic." },
      { q: "Hydrofuge utile ?", a: "Souvent oui dans ce secteur humide." },
    ],
  },
  {
    slug: "saint-seurin",
    name: "Saint-Seurin / Fondaudège",
    parentCity: "Bordeaux",
    postalCode: "33000",
    habitat: "Maisons bourgeoises, hôtels particuliers, immeubles haussmanniens, secteur résidentiel haut de gamme.",
    roofTypes: ["Tuiles canal patinées", "Toitures complexes haussmanniennes", "Quelques zincs et ardoises"],
    intro:
      "Saint-Seurin et Fondaudège forment un secteur résidentiel patrimonial très recherché de Bordeaux. Les toitures y sont souvent complexes, parfois patrimoniales, et demandent une expertise particulière.",
    localContext:
      "Bâti haut de gamme, toitures parfois mêlant zinc, ardoise et tuile, complexité architecturale. La pollution urbaine et l'humidité jouent leur rôle, mais la principale spécificité est la valeur patrimoniale du bâti.",
    whyHere:
      "Travailler à Saint-Seurin demande de savoir alterner les méthodes selon les matériaux d'une même toiture et de respecter scrupuleusement le caractère patrimonial.",
    landmarks: ["Basilique Saint-Seurin", "Place des Martyrs de la Résistance", "Cours de Verdun"],
    faq: [
      { q: "Vous intervenez sur les bâtiments classés du quartier ?", a: "Sur étude, avec respect des contraintes patrimoniales (ABF si applicable)." },
      { q: "Toiture mixte tuile + zinc, vous savez faire ?", a: "Oui, méthode adaptée à chaque matériau dans une même intervention." },
      { q: "Les hôtels particuliers, c'est différent ?", a: "Plus complexe en accès et en planning, mais nous avons l'expérience." },
      { q: "Délai pour un devis ?", a: "Quelques jours, parfois plus si l'inspection demande nacelle." },
      { q: "Hydrofuge incolore privilégié ici ?", a: "Souvent oui pour préserver le caractère du bâti." },
    ],
  },
  {
    slug: "bacalan",
    name: "Bacalan",
    parentCity: "Bordeaux",
    postalCode: "33300",
    habitat: "Anciennes échoppes ouvrières, bâtiments portuaires réhabilités, nouveaux immeubles, identité maritime forte.",
    roofTypes: ["Tuiles mécaniques", "Tuiles canal sur les échoppes", "Toitures industrielles transformées"],
    intro:
      "Bacalan est un quartier maritime emblématique de Bordeaux, en pleine mutation : anciennes échoppes ouvrières et bâtiments portuaires réhabilités côtoient les nouveaux immeubles. L'humidité fluviale et l'exposition aux vents accélèrent le vieillissement des toitures.",
    localContext:
      "Proximité directe de la Garonne et des bassins à flot, vents fréquents, humidité forte, particules industrielles résiduelles. Combinaison particulièrement favorable au développement biologique sur les couvertures.",
    whyHere:
      "Bacalan, c'est l'identité ouvrière et maritime de Bordeaux. Les échoppes anciennes et les bâtiments portuaires demandent une expertise spécifique que nous apportons.",
    landmarks: ["Bassins à flot", "Halle des Douves", "Rue Achard"],
    faq: [
      { q: "Vous intervenez à Bacalan ?", a: "Oui, sur tout le quartier, échoppes comme bâtiments réhabilités." },
      { q: "Les vents marins ont-ils un impact réel ?", a: "Indirect : ils transportent des particules et accélèrent le vieillissement de surface." },
      { q: "Hydrofuge particulièrement utile ?", a: "Oui, dans ce secteur humide, l'imperméabilisation est très pertinente." },
      { q: "Vous gérez les nouvelles copros de Bacalan ?", a: "Oui, sur étude des contraintes." },
      { q: "Délais ?", a: "Quelques jours pour le diagnostic." },
    ],
  },
];

export const quartierBySlug = (slug: string) => quartiers.find((q) => q.slug === slug);
export const allQuartierSlugs = quartiers.map((q) => q.slug);
export const quartierPath = (slug: string) => `/nettoyage-toiture-bordeaux-${slug}`;
