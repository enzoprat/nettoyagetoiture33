// Catalogue des villes ciblées en SEO local.
// Chaque ville porte son contexte spécifique pour produire des pages réellement uniques.
// Pas de paragraphes copiés entre villes.

export type FAQItem = { q: string; a: string };

export type City = {
  slug: string; // utilisé dans l'URL : /nettoyage-toiture-{slug}
  name: string;
  postalCode?: string;
  zone:
    | "Bordeaux Métropole"
    | "Bassin d'Arcachon"
    | "Médoc"
    | "Libournais"
    | "Sud Gironde"
    | "Blayais";
  // Slugs des villes proches (pour le maillage interne)
  nearby: string[];
  // Quartiers/zones pour enrichir l'intro
  districts?: string[];
  // Type d'habitat dominant
  habitat: string;
  // Toitures fréquentes
  roofTypes: string[];
  // Problématiques locales crédibles
  localContext: string;
  // Paragraphe d'intro unique
  intro: string;
  // Pourquoi entreprise locale (unique par ville)
  whyLocal: string;
  // FAQ locale spécifique
  faq: FAQItem[];
  // Microcopy CTA spécifique
  cta: string;
  // Coordonnées approximatives (optionnel pour schema)
  geo?: { lat: number; lng: number };
};

// Helper to build the URL slug
export const cityPath = (slug: string) => `/nettoyage-toiture-${slug}`;

export const cities: City[] = [
  {
    slug: "merignac",
    name: "Mérignac",
    postalCode: "33700",
    zone: "Bordeaux Métropole",
    nearby: ["pessac", "le-bouscat", "saint-medard-en-jalles", "le-haillan", "eysines"],
    districts: ["Beutre", "Capeyron", "Arlac", "Chemin Long", "Bourranville"],
    habitat: "Maisons individuelles et pavillons, quartiers résidentiels arborés.",
    roofTypes: ["Tuiles mécaniques", "Tuiles canal", "Quelques toitures ardoise"],
    localContext:
      "Beaucoup de jardins et d'arbres matures à proximité immédiate des toitures, ce qui favorise l'accumulation de feuilles, de pollens et le développement de mousses sur les versants exposés au nord.",
    intro:
      "À Mérignac, la majorité des maisons sont des pavillons avec jardin, souvent bordés d'arbres. Cette configuration accélère l'apparition de mousse sur les tuiles, en particulier sur les pans nord. Nous intervenons dans tous les quartiers de Mérignac pour un nettoyage de toiture adapté à chaque type de couverture.",
    whyLocal:
      "Connaître les quartiers de Mérignac, leur exposition, le type de bâti dominant permet d'anticiper la méthode et les produits adaptés. Notre proximité réduit les délais et facilite un éventuel passage de contrôle après l'intervention.",
    faq: [
      { q: "Intervenez-vous dans tous les quartiers de Mérignac ?", a: "Oui, sur tout Mérignac : Beutre, Capeyron, Arlac, Chemin Long, Bourranville, Centre-ville, etc." },
      { q: "Mérignac est très arborée, ça change quelque chose ?", a: "Oui : les feuilles et l'ombre humide favorisent fortement la mousse. Un traitement préventif rémanent est souvent particulièrement utile à Mérignac." },
      { q: "Quel délai pour un devis à Mérignac ?", a: "En général quelques jours pour le rendez-vous diagnostic, puis devis sous peu." },
      { q: "Pouvez-vous traiter aussi les gouttières en même temps ?", a: "Oui, le nettoyage de gouttières est souvent associé au nettoyage de toiture, surtout dans les zones arborées comme Mérignac." },
      { q: "Les pavillons mérignacais ont-ils des spécificités ?", a: "Beaucoup de tuiles mécaniques posées dans les années 70-90 qui peuvent commencer à devenir poreuses : un hydrofuge peut alors être pertinent." },
    ],
    cta: "Devis gratuit à Mérignac",
    geo: { lat: 44.8431, lng: -0.6437 },
  },
  {
    slug: "pessac",
    name: "Pessac",
    postalCode: "33600",
    zone: "Bordeaux Métropole",
    nearby: ["talence", "merignac", "gradignan", "cestas"],
    districts: ["Saige", "Cap de Bos", "Toctoucau", "Magonty", "France", "Sardine"],
    habitat: "Zones pavillonnaires étendues, secteurs résidentiels, maisons des années 60-80 nombreuses.",
    roofTypes: ["Tuiles mécaniques", "Tuiles béton", "Tuiles canal"],
    localContext:
      "Forte humidité dans certains secteurs (proximité forêt et zones boisées), toitures parfois anciennes avec tuiles devenues poreuses, mousse récurrente sur les versants peu exposés.",
    intro:
      "Pessac est une commune étendue avec une diversité de bâtis : maisons des années 60-80, pavillons plus récents, secteurs proches de la forêt. La mousse et les lichens y sont très fréquents, en particulier sur les toitures anciennes. Nous adaptons le nettoyage à l'état réel de chaque couverture.",
    whyLocal:
      "Beaucoup de toitures pessacaises ont entre 30 et 50 ans, avec des tuiles parfois fragilisées. Un diagnostic local approfondi évite d'appliquer des méthodes trop agressives qui pourraient empirer la situation.",
    faq: [
      { q: "Vous intervenez dans tout Pessac ?", a: "Oui, dans tous les quartiers : Saige, Cap de Bos, Toctoucau, Magonty, France, Sardine, etc." },
      { q: "Mes tuiles sont anciennes, est-ce un problème ?", a: "Pas forcément. Sur tuile vieillissante, on privilégie une méthode douce et un hydrofuge peut prolonger leur durée de vie au lieu de les changer." },
      { q: "Y a-t-il des risques de mousse plus forts à Pessac ?", a: "Oui dans les secteurs proches des bois, où l'ombre et l'humidité accélèrent le phénomène." },
      { q: "Pouvez-vous nettoyer les toitures de petits collectifs à Pessac ?", a: "Oui, sur étude. Nous adaptons matériel et planning aux contraintes." },
      { q: "Combien de temps dure une intervention à Pessac ?", a: "En moyenne une demi-journée à une journée selon la surface et l'accessibilité." },
    ],
    cta: "Devis gratuit à Pessac",
    geo: { lat: 44.806, lng: -0.6314 },
  },
  {
    slug: "talence",
    name: "Talence",
    postalCode: "33400",
    zone: "Bordeaux Métropole",
    nearby: ["pessac", "begles", "gradignan", "villenave-dornon"],
    districts: ["Thouars", "Médoquine", "Centre", "Peixotto"],
    habitat: "Maisons de ville mitoyennes, petits jardins, surfaces de toitures souvent plus modestes mais accès parfois contraint.",
    roofTypes: ["Tuiles canal anciennes", "Tuiles mécaniques", "Quelques ardoises"],
    localContext:
      "Beaucoup de maisons mitoyennes avec accès limité, parfois nécessité d'une approche par échelle ou nacelle, gestion stricte du voisinage.",
    intro:
      "Talence concentre beaucoup de maisons de ville mitoyennes. Les surfaces de toiture sont souvent plus petites qu'en pavillon, mais les contraintes d'accès et de voisinage demandent une intervention soignée et bien préparée.",
    whyLocal:
      "Travailler à Talence, c'est savoir gérer la contrainte d'accès, protéger les façades voisines, organiser la sécurité. Notre approche est calibrée pour le bâti urbain dense.",
    faq: [
      { q: "Je suis en mitoyenneté à Talence, comment ça se passe ?", a: "Nous prévoyons protections, sécurisation et communication avec les voisins si nécessaire. Tout est anticipé en amont." },
      { q: "Les surfaces sont petites, ça change le prix ?", a: "Oui, généralement les petites surfaces donnent des montants plus faibles, mais le coût fixe d'installation reste à considérer." },
      { q: "Faut-il des autorisations à Talence ?", a: "Pour un nettoyage simple, généralement non. Pour de la nacelle sur voie publique, une autorisation peut être nécessaire — nous nous en occupons." },
      { q: "Pouvez-vous intervenir sur des immeubles de Talence ?", a: "Oui, sur étude. Nous adaptons matériel et planning." },
      { q: "Combien de temps pour un nettoyage à Talence ?", a: "Souvent une demi-journée pour une maison de ville classique." },
    ],
    cta: "Devis gratuit à Talence",
    geo: { lat: 44.8089, lng: -0.5897 },
  },
  {
    slug: "begles",
    name: "Bègles",
    postalCode: "33130",
    zone: "Bordeaux Métropole",
    nearby: ["talence", "bordeaux", "villenave-dornon", "floirac"],
    districts: ["Quartier de la Mairie", "Estienne d'Orves", "Les Sécheries"],
    habitat: "Maisons anciennes du bâti girondin, échoppes, et constructions plus récentes en zones rénovées.",
    roofTypes: ["Tuiles canal traditionnelles", "Tuiles mécaniques"],
    localContext:
      "Toitures exposées à l'humidité (proximité Garonne, anciens marais), maisons anciennes parfois avec charpentes et tuiles fragiles, lichens fréquents.",
    intro:
      "Bègles a un caractère particulier : beaucoup d'échoppes et de maisons girondines anciennes, cohabitant avec des constructions récentes. L'humidité de la zone et la proximité de la Garonne accélèrent l'encrassement des toitures.",
    whyLocal:
      "Nous savons reconnaître une tuile canal ancienne en bon état d'une tuile devenue trop poreuse pour supporter un nettoyage agressif. Cette nuance est essentielle à Bègles.",
    faq: [
      { q: "Mon échoppe à Bègles est ancienne, comment intervenir ?", a: "Diagnostic poussé d'abord. Méthode douce, brossage et basse pression, puis traitement adapté. L'hydrofuge peut prolonger la vie de tuiles anciennes." },
      { q: "Y a-t-il plus de mousse à Bègles à cause de la Garonne ?", a: "L'humidité est en effet plus marquée. Un traitement préventif est souvent particulièrement utile dans ce secteur." },
      { q: "Vous intervenez sur les zones rénovées de Bègles ?", a: "Oui, partout sur Bègles, des Sécheries au quartier de la Mairie." },
      { q: "Quel délai pour un devis ?", a: "En général quelques jours pour le diagnostic sur place." },
      { q: "Faut-il privilégier hydrofuge incolore ou coloré sur tuile ancienne ?", a: "Souvent l'incolore préserve mieux le caractère du bâti, mais cela dépend de l'état et de la teinte d'origine. À voir au diagnostic." },
    ],
    cta: "Devis gratuit à Bègles",
    geo: { lat: 44.8089, lng: -0.5478 },
  },
  {
    slug: "villenave-dornon",
    name: "Villenave-d'Ornon",
    postalCode: "33140",
    zone: "Bordeaux Métropole",
    nearby: ["begles", "talence", "gradignan", "cadaujac"],
    districts: ["Pont-de-la-Maye", "Chambéry", "Geneste", "Courréjean"],
    habitat: "Pavillons familiaux, lotissements, quelques bâtis anciens.",
    roofTypes: ["Tuiles mécaniques", "Tuiles béton"],
    localContext:
      "Zones pavillonnaires avec jardins, présence d'arbres, humidité matinale en bordure de la rive Garonne.",
    intro:
      "Villenave-d'Ornon, en deuxième couronne, présente surtout des pavillons familiaux. Les toitures y vieillissent normalement, avec les problèmes classiques de mousse côté nord et de tuiles parfois encrassées.",
    whyLocal:
      "Notre intervention couvre toute la commune, du Pont-de-la-Maye à Courréjean. Nous adaptons selon l'âge du bâti et le type de couverture.",
    faq: [
      { q: "Vous intervenez dans tous les lotissements de Villenave ?", a: "Oui, dans toute la commune et sur tous les types de pavillons." },
      { q: "Pouvez-vous nettoyer une toiture en tuile béton à Villenave ?", a: "Oui, la tuile béton se nettoie comme la tuile terre cuite mais avec quelques précautions de produits." },
      { q: "Faut-il un hydrofuge sur tuile béton récente ?", a: "Pas systématiquement. Si la tuile est encore en bon état, un démoussage rémanent suffit souvent." },
      { q: "Combien de temps dure un nettoyage type pavillon ?", a: "En général une journée pour un pavillon classique de 100 à 130 m²." },
      { q: "Quels secteurs de Villenave couvrez-vous ?", a: "Pont-de-la-Maye, Chambéry, Geneste, Courréjean, et tous les autres quartiers." },
    ],
    cta: "Devis gratuit à Villenave-d'Ornon",
  },
  {
    slug: "gradignan",
    name: "Gradignan",
    postalCode: "33170",
    zone: "Bordeaux Métropole",
    nearby: ["pessac", "talence", "villenave-dornon", "cestas"],
    districts: ["Centre", "Malartic", "Laurenzanne"],
    habitat: "Pavillons récents et bâti familial, beaucoup de jardins arborés.",
    roofTypes: ["Tuiles mécaniques", "Tuiles canal sur le bâti ancien"],
    localContext:
      "Beaucoup d'arbres matures, ombre fréquente sur les toitures, mousse régulière sur les pans nord, environnement plutôt résidentiel calme.",
    intro:
      "Gradignan est une commune verte, agréable, mais l'omniprésence des arbres entraîne une accumulation rapide de feuilles dans les gouttières et de mousse sur les toitures. Notre intervention combine souvent nettoyage de toiture et nettoyage des évacuations.",
    whyLocal:
      "Nous prévoyons systématiquement un volet 'évacuations' à Gradignan : c'est un point de douleur typique des maisons sous arbres.",
    faq: [
      { q: "Vous intervenez dans tout Gradignan ?", a: "Oui, sur toute la commune et ses différents quartiers." },
      { q: "Le nettoyage gouttières est-il inclus ?", a: "Il peut être ajouté au devis. Très recommandé à Gradignan vu la végétation." },
      { q: "Faut-il un traitement préventif fort à Gradignan ?", a: "Oui, l'environnement boisé favorise la repousse de mousse. Un anti-mousse rémanent est judicieux." },
      { q: "Combien de fois nettoyer en environnement boisé ?", a: "Inspection visuelle tous les 2-3 ans, intervention complète quand l'encrassement le justifie." },
      { q: "Pouvez-vous tailler les branches qui touchent la toiture ?", a: "Ce n'est pas notre métier principal mais nous pouvons vous orienter vers un partenaire élagueur." },
    ],
    cta: "Devis gratuit à Gradignan",
  },
  {
    slug: "le-bouscat",
    name: "Le Bouscat",
    postalCode: "33110",
    zone: "Bordeaux Métropole",
    nearby: ["bordeaux", "bruges", "eysines", "merignac"],
    districts: ["Centre", "Lyautey", "Champ de Courses"],
    habitat: "Maisons bourgeoises, échoppes, immeubles anciens en frange de Bordeaux.",
    roofTypes: ["Tuiles canal", "Quelques toitures en zinc"],
    localContext:
      "Tissu urbain dense, beaucoup de bâti ancien, contraintes d'accès en mitoyenneté, exposition à la pollution urbaine.",
    intro:
      "Le Bouscat, en bordure immédiate de Bordeaux, conjugue le caractère du bâti ancien et les contraintes du tissu urbain. Les toitures y demandent souvent une approche fine, autant pour préserver les tuiles anciennes que pour gérer le voisinage.",
    whyLocal:
      "L'expérience du bâti ancien bordelais et bouscatais est essentielle pour ne pas abîmer une toiture qui a déjà parfois plus d'un siècle.",
    faq: [
      { q: "Mon toit en zinc peut-il être nettoyé ?", a: "Oui, mais avec une méthode très douce, sans produit acide. Les rares toitures zinc du Bouscat demandent une attention spécifique." },
      { q: "Vous intervenez sur les maisons bourgeoises du Bouscat ?", a: "Oui, c'est notre quotidien. Nous savons travailler proprement sur du patrimoine." },
      { q: "Comment gérer le voisinage en mitoyenneté ?", a: "Communication en amont, protections soignées, horaires raisonnables. Tout est anticipé." },
      { q: "Délais d'intervention au Bouscat ?", a: "Variables selon planning et météo, souvent quelques semaines en haute saison." },
      { q: "Y a-t-il des spécificités fiscales ou réglementaires ?", a: "Pour un simple nettoyage, généralement non. Si la toiture relève d'un secteur protégé, nous vous orienterons." },
    ],
    cta: "Devis gratuit au Bouscat",
  },
  {
    slug: "cenon",
    name: "Cenon",
    postalCode: "33150",
    zone: "Bordeaux Métropole",
    nearby: ["lormont", "floirac", "bordeaux", "artigues-pres-bordeaux"],
    districts: ["Palmer", "Le Loret", "La Saraillère", "Cenon-Centre"],
    habitat: "Maisons individuelles sur les coteaux, immeubles, mixité urbaine.",
    roofTypes: ["Tuiles mécaniques", "Tuiles canal sur ancien"],
    localContext:
      "Coteaux exposés, vue dégagée, vents fréquents, toitures parfois pentues. Conditions d'accès variées selon le terrain.",
    intro:
      "Cenon, sur les coteaux de la rive droite, présente des toitures parfois pentues avec des contraintes d'accès. La méthode d'intervention y est calibrée selon la configuration du terrain et l'orientation du bâti.",
    whyLocal:
      "Travailler sur les coteaux de la rive droite demande une vigilance accrue côté sécurité et une bonne lecture du bâti.",
    faq: [
      { q: "Vous intervenez sur les toitures pentues de Cenon ?", a: "Oui, avec sécurisation adaptée (échelle de toit, harnais, échafaudage si nécessaire)." },
      { q: "Quels quartiers de Cenon couvrez-vous ?", a: "Tous : Palmer, Le Loret, La Saraillère, Cenon-Centre, etc." },
      { q: "L'exposition aux vents accélère-t-elle l'encrassement ?", a: "Pas forcément, mais elle peut amener davantage de poussières et de débris végétaux." },
      { q: "Combien de temps prévoir pour un toit en coteau ?", a: "Souvent une journée complète en raison du temps de mise en sécurité." },
      { q: "Pouvez-vous intervenir aussi sur les copros de Cenon ?", a: "Oui, sur étude." },
    ],
    cta: "Devis gratuit à Cenon",
  },
  {
    slug: "lormont",
    name: "Lormont",
    postalCode: "33310",
    zone: "Bordeaux Métropole",
    nearby: ["cenon", "bassens", "bordeaux", "bruges"],
    districts: ["Carriet", "Génicart", "Lormont-Centre", "La Ramade"],
    habitat: "Mixité forte : pavillons sur coteaux, maisons en pied de coteau, collectifs.",
    roofTypes: ["Tuiles mécaniques", "Tuiles canal", "Quelques toitures en bac acier"],
    localContext:
      "Topographie marquée par les coteaux, exposition variable selon l'orientation, présence de l'humidité de la Garonne en pied de coteau.",
    intro:
      "Lormont combine pavillons de coteau et maisons de plaine. La mousse y est fréquente, surtout sur les versants ombragés. Nous adaptons la méthode et les protections selon le profil du terrain.",
    whyLocal:
      "La connaissance du dénivelé typique de Lormont permet d'organiser l'accès et la sécurité dès le diagnostic.",
    faq: [
      { q: "Vous intervenez à Carriet, Génicart, La Ramade ?", a: "Oui, sur tout Lormont." },
      { q: "Les pavillons en pied de coteau sont-ils plus humides ?", a: "Oui, ce qui favorise la mousse. Un traitement rémanent y est souvent pertinent." },
      { q: "Comment se passe l'accès sur un toit pentu de coteau ?", a: "Sécurisation préalable, équipement adapté. C'est la priorité numéro un avant toute intervention." },
      { q: "Pouvez-vous intervenir aussi en copro ?", a: "Oui, sur étude des contraintes." },
      { q: "Quels matériaux savez-vous traiter à Lormont ?", a: "Tuiles canal, tuiles mécaniques, bac acier (avec méthode adaptée)." },
    ],
    cta: "Devis gratuit à Lormont",
  },
  {
    slug: "bruges",
    name: "Bruges",
    postalCode: "33520",
    zone: "Bordeaux Métropole",
    nearby: ["bordeaux", "le-bouscat", "blanquefort", "eysines"],
    districts: ["Le Tasta", "Petit Bruges", "Centre"],
    habitat: "Pavillons et lotissements récents, quelques zones plus anciennes.",
    roofTypes: ["Tuiles mécaniques", "Tuiles béton"],
    localContext:
      "Forte croissance pavillonnaire récente, toitures encore relativement jeunes, mais zones humides en certains secteurs proches du marais.",
    intro:
      "Bruges connaît une croissance importante depuis 20 ans. Beaucoup de toitures sont jeunes, mais l'humidité et la proximité du marais provoquent des apparitions de mousse plus rapides qu'attendu.",
    whyLocal:
      "Sur des toitures jeunes, on évite l'hydrofuge prématuré et on privilégie un traitement préventif efficace, sans surcoût inutile.",
    faq: [
      { q: "Ma toiture a moins de 10 ans, faut-il la nettoyer ?", a: "Si vous voyez de la mousse, oui. Plus on traite tôt, moins le matériau est attaqué." },
      { q: "Faut-il un hydrofuge sur une toiture neuve ?", a: "Pas immédiatement. Souvent, un démoussage préventif rémanent suffit largement les premières années." },
      { q: "La proximité du marais joue ?", a: "Oui, l'humidité accélère légèrement le développement de mousse." },
      { q: "Vous intervenez à Petit Bruges et au Tasta ?", a: "Oui, partout sur Bruges." },
      { q: "Combien coûte un nettoyage type pavillon récent ?", a: "Variable selon surface et état. Devis gratuit après diagnostic." },
    ],
    cta: "Devis gratuit à Bruges",
  },
  {
    slug: "eysines",
    name: "Eysines",
    postalCode: "33320",
    zone: "Bordeaux Métropole",
    nearby: ["le-haillan", "le-bouscat", "merignac", "bruges"],
    districts: ["Le Vigean", "Carbonnieux", "Migron"],
    habitat: "Pavillons familiaux, zones maraîchères historiques, lotissements.",
    roofTypes: ["Tuiles mécaniques", "Tuiles canal"],
    localContext:
      "Eysines garde une identité rurale et maraîchère, avec des terrains parfois humides, propices au développement de mousse.",
    intro:
      "Eysines, ancienne commune maraîchère, conserve un caractère semi-rural avec des sols parfois humides. Les toitures pavillonnaires y prennent la mousse rapidement, surtout dans les anciens quartiers.",
    whyLocal:
      "Notre approche tient compte des spécificités d'Eysines : bâti pavillonnaire, environnement parfois plus humide qu'ailleurs en métropole.",
    faq: [
      { q: "Vous intervenez au Vigean, à Carbonnieux ?", a: "Oui, sur toute la commune." },
      { q: "Les terrains humides accélèrent-ils la mousse ?", a: "Oui, c'est un facteur clair, en particulier sur les pans peu ensoleillés." },
      { q: "Combien de temps pour un nettoyage à Eysines ?", a: "Une journée pour un pavillon classique, parfois plus selon l'état." },
      { q: "Faut-il un anti-mousse plus puissant à Eysines ?", a: "Pas plus puissant, mais bien dosé et bien appliqué. La rémanence prime." },
      { q: "Pouvez-vous combiner nettoyage toiture et gouttières ?", a: "Oui, c'est très souvent recommandé." },
    ],
    cta: "Devis gratuit à Eysines",
  },
  {
    slug: "saint-medard-en-jalles",
    name: "Saint-Médard-en-Jalles",
    postalCode: "33160",
    zone: "Bordeaux Métropole",
    nearby: ["le-haillan", "merignac", "saint-jean-dillac", "blanquefort"],
    districts: ["Centre", "Issac", "Hastignan", "Magudas"],
    habitat: "Commune étendue, pavillons sur grands terrains, quelques propriétés.",
    roofTypes: ["Tuiles mécaniques", "Tuiles canal", "Quelques toitures plus anciennes"],
    localContext:
      "Beaucoup de jardins arborés, pinède proche, secteurs ruraux avec exposition prolongée à la végétation.",
    intro:
      "Saint-Médard-en-Jalles est une commune vaste, avec des secteurs très arborés et une pinède toute proche. Les retombées d'aiguilles, l'ombre et l'humidité sont des facteurs aggravants pour la mousse et les lichens.",
    whyLocal:
      "Bien connaître les différents secteurs (Centre, Issac, Hastignan, Magudas) permet d'organiser efficacement l'intervention sur cette commune étendue.",
    faq: [
      { q: "Vous intervenez à Issac, Hastignan, Magudas ?", a: "Oui, sur toute la commune." },
      { q: "La proximité de la pinède est-elle problématique ?", a: "Elle apporte beaucoup d'aiguilles dans les gouttières et accélère l'encrassement biologique." },
      { q: "Faut-il combiner avec nettoyage de gouttières ?", a: "Très recommandé à Saint-Médard." },
      { q: "Quelle fréquence de traitement à Saint-Médard ?", a: "Inspection tous les 2 ans, intervention dès que l'encrassement progresse." },
      { q: "Pouvez-vous intervenir sur de grandes propriétés ?", a: "Oui, sur étude. Nous adaptons matériel et planning." },
    ],
    cta: "Devis gratuit à Saint-Médard-en-Jalles",
  },
  {
    slug: "blanquefort",
    name: "Blanquefort",
    postalCode: "33290",
    zone: "Bordeaux Métropole",
    nearby: ["bruges", "le-bouscat", "saint-medard-en-jalles", "ambares-et-lagrave"],
    districts: ["Centre", "Caychac", "Curepipe", "Le Mauvilly"],
    habitat: "Maisons individuelles, lotissements, secteur agricole et propriétés viticoles.",
    roofTypes: ["Tuiles canal", "Tuiles mécaniques"],
    localContext:
      "Mix entre habitat pavillonnaire et propriétés agricoles, exposition à l'humidité et aux poussières des cultures, présence de bâtiments anciens.",
    intro:
      "Blanquefort marie zones pavillonnaires et propriétés agricoles ou viticoles. Les bâtiments y sont variés et demandent une approche au cas par cas, surtout lorsqu'on intervient sur des dépendances anciennes.",
    whyLocal:
      "Nous savons intervenir aussi bien sur un pavillon classique que sur les dépendances d'une propriété viticole, avec l'adaptation de méthode nécessaire.",
    faq: [
      { q: "Travaillez-vous sur les propriétés viticoles ?", a: "Oui, sur étude. Bâtiments principaux et dépendances." },
      { q: "Y a-t-il des spécificités à Caychac ou Curepipe ?", a: "Habitat pavillonnaire majoritaire, méthode classique." },
      { q: "Les poussières agricoles encrassent-elles les toits ?", a: "Oui, en complément du développement biologique habituel." },
      { q: "Délai pour un devis à Blanquefort ?", a: "Quelques jours en moyenne." },
      { q: "Vous intervenez sur tuiles canal anciennes ?", a: "Oui, avec méthode douce et hydrofuge éventuel." },
    ],
    cta: "Devis gratuit à Blanquefort",
  },
  {
    slug: "floirac",
    name: "Floirac",
    postalCode: "33270",
    zone: "Bordeaux Métropole",
    nearby: ["cenon", "bouliac", "bordeaux", "artigues-pres-bordeaux"],
    districts: ["Dravemont", "Centre", "Bouteautx"],
    habitat: "Maisons individuelles, immeubles, mixité urbaine de la rive droite.",
    roofTypes: ["Tuiles mécaniques", "Tuiles canal"],
    localContext:
      "Coteaux et plaine, mixité, certains secteurs assez humides en bas, secteurs plus dégagés sur les hauteurs.",
    intro:
      "Floirac présente une topographie variée, à la fois plaine et coteaux. La mousse et les lichens y sont fréquents en partie basse. Notre méthode est adaptée à chaque profil de bâti.",
    whyLocal:
      "Bonne connaissance du bâti rive droite, méthode d'accès calibrée selon la pente et l'orientation.",
    faq: [
      { q: "Vous intervenez à Dravemont ?", a: "Oui, sur tout Floirac." },
      { q: "Les coteaux de Floirac demandent une attention particulière ?", a: "Oui pour la sécurité et l'accès, le travail en lui-même reste classique." },
      { q: "Combien de temps pour un nettoyage type pavillon ?", a: "Une journée en général." },
      { q: "Faut-il un hydrofuge à Floirac ?", a: "Selon l'état des tuiles, à voir au diagnostic." },
      { q: "Délais d'intervention ?", a: "Variables selon météo et planning." },
    ],
    cta: "Devis gratuit à Floirac",
  },
  {
    slug: "carbon-blanc",
    name: "Carbon-Blanc",
    postalCode: "33560",
    zone: "Bordeaux Métropole",
    nearby: ["lormont", "ambares-et-lagrave", "bassens", "cenon"],
    districts: ["Centre", "Le Pinet"],
    habitat: "Pavillons familiaux, zones résidentielles calmes.",
    roofTypes: ["Tuiles mécaniques", "Tuiles canal"],
    localContext:
      "Petite commune résidentielle, environnement pavillonnaire, présence d'arbres dans de nombreux jardins.",
    intro:
      "Carbon-Blanc est une commune résidentielle calme. Les pavillons y présentent les problématiques classiques de mousse et d'encrassement, sans particularités extrêmes. Une intervention bien menée donne d'excellents résultats durables.",
    whyLocal:
      "Notre service rapproché permet une intervention efficace sans surcoût de déplacement.",
    faq: [
      { q: "Vous intervenez à Carbon-Blanc ?", a: "Oui, régulièrement, sur toute la commune." },
      { q: "Quels traitements proposez-vous ?", a: "Nettoyage, démoussage rémanent, hydrofuge incolore ou coloré." },
      { q: "Devis sous quel délai ?", a: "Quelques jours en général." },
      { q: "Vous travaillez sur les copros locales ?", a: "Oui, sur étude." },
      { q: "Quelle saison privilégier ?", a: "Printemps ou automne, hors épisodes de pluies soutenues." },
    ],
    cta: "Devis gratuit à Carbon-Blanc",
  },
  {
    slug: "ambares-et-lagrave",
    name: "Ambarès-et-Lagrave",
    postalCode: "33440",
    zone: "Bordeaux Métropole",
    nearby: ["carbon-blanc", "saint-louis-de-montferrand", "blanquefort", "bassens"],
    districts: ["Centre", "La Gorp", "Sabarèges"],
    habitat: "Pavillons, maisons anciennes, zones rurales et marais en bordure.",
    roofTypes: ["Tuiles mécaniques", "Tuiles canal", "Quelques fibrociments anciens sur dépendances"],
    localContext:
      "Proximité des marais et de la Garonne, humidité forte, mousse et lichens très fréquents.",
    intro:
      "Ambarès-et-Lagrave, en bordure de marais, connaît une humidité élevée. Les toitures y prennent la mousse rapidement, et certaines dépendances anciennes ont des couvertures délicates à entretenir.",
    whyLocal:
      "Connaître les particularités du Nord de la métropole évite des erreurs de méthode sur des bâtis anciens et fragiles.",
    faq: [
      { q: "L'humidité d'Ambarès change-t-elle la méthode ?", a: "Surtout les délais entre étapes, pour bien laisser sécher avant traitement et hydrofuge." },
      { q: "Vous intervenez sur les dépendances en fibrociment ?", a: "Sur étude, avec une méthode très douce et un produit adapté." },
      { q: "Combien de temps pour un pavillon classique ?", a: "Souvent une journée." },
      { q: "Devis sous quel délai ?", a: "Quelques jours." },
      { q: "Faut-il un hydrofuge ?", a: "Souvent recommandé compte tenu de l'humidité ambiante." },
    ],
    cta: "Devis gratuit à Ambarès-et-Lagrave",
  },
  {
    slug: "artigues-pres-bordeaux",
    name: "Artigues-près-Bordeaux",
    postalCode: "33370",
    zone: "Bordeaux Métropole",
    nearby: ["cenon", "floirac", "carbon-blanc", "tresses"],
    districts: ["Centre", "Le Trincaud", "La Blancherie"],
    habitat: "Pavillons sur grands terrains, zones résidentielles arborées.",
    roofTypes: ["Tuiles mécaniques", "Tuiles béton"],
    localContext:
      "Cadre vert, jardins arborés, ombre fréquente, mousse récurrente.",
    intro:
      "Artigues-près-Bordeaux est une commune verte, avec des grands terrains et des arbres mature. Les toitures pavillonnaires y développent rapidement de la mousse côté nord et nord-est.",
    whyLocal:
      "L'environnement boisé d'Artigues nécessite un volet préventif fort dans le traitement, et un suivi à moyen terme.",
    faq: [
      { q: "Vous intervenez sur tout Artigues ?", a: "Oui." },
      { q: "Les jardins arborés sont-ils protégés pendant l'intervention ?", a: "Oui, nous bâchons et veillons à ne rien abîmer." },
      { q: "Préventif fort ou hydrofuge ?", a: "Souvent un démoussage rémanent puissant suffit, hydrofuge selon état des tuiles." },
      { q: "Délai pour un devis ?", a: "Quelques jours." },
      { q: "Pouvez-vous traiter aussi les abris jardin et dépendances ?", a: "Oui, sur étude." },
    ],
    cta: "Devis gratuit à Artigues-près-Bordeaux",
  },
  {
    slug: "cestas",
    name: "Cestas",
    postalCode: "33610",
    zone: "Bordeaux Métropole",
    nearby: ["pessac", "gradignan", "canejan", "saint-jean-dillac"],
    districts: ["Centre", "Gazinet", "Toctoucau", "Pierroton"],
    habitat: "Commune très étendue, beaucoup de maisons en pleine pinède, environnement forestier marqué.",
    roofTypes: ["Tuiles mécaniques", "Tuiles canal", "Quelques zones plus rurales"],
    localContext:
      "Pinède omniprésente, retombées d'aiguilles, ombre forte, humidité, mousse et lichens fréquents.",
    intro:
      "Cestas est l'archétype de la commune en pleine pinède. Aiguilles dans les gouttières, ombre quasi permanente, humidité du sol forestier : la mousse y est rarement un cas isolé, c'est un phénomène structurel.",
    whyLocal:
      "Le travail en environnement forestier demande une vigilance particulière (sécurité, gestion des arbres, accès) et une connaissance fine du terrain.",
    faq: [
      { q: "Vous intervenez à Gazinet, Toctoucau, Pierroton ?", a: "Oui, sur toute la commune." },
      { q: "La pinède accélère la mousse ?", a: "Oui, fortement. Préventif rémanent vivement recommandé." },
      { q: "Faut-il combiner avec nettoyage de gouttières ?", a: "Indispensable à Cestas vu les aiguilles." },
      { q: "Délai d'intervention ?", a: "Selon planning et météo, quelques semaines en haute saison." },
      { q: "Vous traitez aussi les grandes propriétés en pinède ?", a: "Oui, sur étude." },
    ],
    cta: "Devis gratuit à Cestas",
  },
  {
    slug: "le-haillan",
    name: "Le Haillan",
    postalCode: "33185",
    zone: "Bordeaux Métropole",
    nearby: ["merignac", "saint-medard-en-jalles", "eysines"],
    districts: ["Centre", "Bel-Air"],
    habitat: "Pavillons familiaux, lotissements, environnement résidentiel.",
    roofTypes: ["Tuiles mécaniques", "Tuiles béton"],
    localContext:
      "Commune calme, pavillonnaire, présence d'espaces verts, problématiques classiques de mousse.",
    intro:
      "Le Haillan est une commune résidentielle paisible. Les toitures pavillonnaires y demandent un entretien classique : nettoyage, démoussage et éventuellement hydrofuge selon l'état.",
    whyLocal:
      "Service rapproché, intervention rapide, suivi possible.",
    faq: [
      { q: "Vous intervenez au Haillan ?", a: "Oui, dans toute la commune." },
      { q: "Quel traitement pour pavillon récent ?", a: "Souvent démoussage rémanent suffit, hydrofuge plus tard si besoin." },
      { q: "Délai pour le devis ?", a: "Quelques jours." },
      { q: "Vous traitez aussi les annexes et carports ?", a: "Oui, dans le devis global." },
      { q: "Quelle saison choisir ?", a: "Printemps ou automne idéal." },
    ],
    cta: "Devis gratuit au Haillan",
  },
  {
    slug: "saint-jean-dillac",
    name: "Saint-Jean-d'Illac",
    postalCode: "33127",
    zone: "Bordeaux Métropole",
    nearby: ["merignac", "saint-medard-en-jalles", "cestas", "le-haillan"],
    districts: ["Centre", "Pichoy", "Garreau"],
    habitat: "Maisons sur grands terrains, environnement forestier et résidentiel.",
    roofTypes: ["Tuiles mécaniques", "Tuiles canal"],
    localContext:
      "Pinède proche, jardins arborés, grands terrains, mousse fréquente.",
    intro:
      "Saint-Jean-d'Illac, à la lisière de la grande pinède, présente les mêmes enjeux que Cestas voisine : retombées végétales, ombre et humidité, mousse marquée. Les maisons sur grands terrains demandent une organisation logistique parfois plus poussée.",
    whyLocal:
      "Notre intervention couvre toute la commune en s'adaptant à la configuration des grandes parcelles.",
    faq: [
      { q: "Vous intervenez à Saint-Jean-d'Illac ?", a: "Oui." },
      { q: "Le grand terrain change-t-il la prestation ?", a: "Oui en logistique (camion, accès, distance), pas en méthode." },
      { q: "Faut-il faire le tour des dépendances ?", a: "Souvent recommandé, ces bâtiments aussi se dégradent avec la mousse." },
      { q: "Devis dans quel délai ?", a: "Quelques jours." },
      { q: "Préventif fort recommandé ?", a: "Oui en environnement forestier." },
    ],
    cta: "Devis gratuit à Saint-Jean-d'Illac",
  },
  {
    slug: "libourne",
    name: "Libourne",
    postalCode: "33500",
    zone: "Libournais",
    nearby: ["saint-emilion", "fronsac", "izon"],
    districts: ["Centre historique", "Quartier de la Gare", "Saint-Pardon"],
    habitat: "Bâti ancien autour de la bastide, propriétés viticoles, maisons girondines.",
    roofTypes: ["Tuiles canal anciennes", "Quelques toitures en ardoise"],
    localContext:
      "Bâti ancien typique, humidité de la Dordogne et de l'Isle, propriétés viticoles autour, exigences patrimoniales possibles.",
    intro:
      "Libourne est une bastide historique entourée d'un vignoble prestigieux. Le bâti ancien et les propriétés autour de la Dordogne demandent une approche particulièrement soignée, autant pour respecter le patrimoine que pour gérer une humidité parfois élevée.",
    whyLocal:
      "Travailler sur du bâti ancien libournais et sur des propriétés viticoles demande de la finesse. Notre méthode est calibrée pour ne jamais endommager une tuile ancienne.",
    faq: [
      { q: "Vous intervenez sur les propriétés viticoles libournaises ?", a: "Oui : châteaux, dépendances, maisons. Sur étude." },
      { q: "Que faire sur des tuiles canal très anciennes ?", a: "Méthode douce, pas de haute pression, hydrofuge très souvent recommandé." },
      { q: "L'humidité de la Dordogne joue-t-elle un rôle ?", a: "Oui, comme pour la Garonne, l'humidité accélère l'apparition de mousses et lichens." },
      { q: "Délai d'intervention au Libournais ?", a: "Variable selon planning." },
      { q: "Vous intervenez aussi à Saint-Émilion et Fronsac ?", a: "Oui, sur étude." },
    ],
    cta: "Devis gratuit à Libourne",
  },
  {
    slug: "arcachon",
    name: "Arcachon",
    postalCode: "33120",
    zone: "Bassin d'Arcachon",
    nearby: ["la-teste-de-buch", "gujan-mestras", "le-pyla"],
    districts: ["Ville d'Hiver", "Ville d'Été", "Pereire", "L'Aiguillon"],
    habitat: "Villas balnéaires, maisons en bois, bâtisses bourgeoises de la Ville d'Hiver, résidences modernes.",
    roofTypes: ["Tuiles mécaniques", "Ardoises", "Quelques toitures en zinc, bois ou terrasses"],
    localContext:
      "Air salin, vents marins, humidité forte, exposition aux embruns, toitures soumises à un vieillissement accéléré.",
    intro:
      "Arcachon, ville balnéaire emblématique, confronte ses toitures à un environnement particulièrement agressif : sel, embruns, humidité, vents. Les villas de la Ville d'Hiver et les résidences face au Bassin demandent un entretien régulier et adapté.",
    whyLocal:
      "Maîtriser les particularités du climat marin du Bassin permet de proposer la bonne méthode et le bon traitement, sans gaspillage et avec une efficacité durable.",
    faq: [
      { q: "L'air salin abîme-t-il vraiment les toitures ?", a: "Il accélère le vieillissement et le dépôt biologique, surtout sur les versants exposés au Bassin." },
      { q: "Faut-il un hydrofuge spécifique en bord de mer ?", a: "Un hydrofuge de qualité est particulièrement pertinent à Arcachon pour limiter l'absorption d'humidité." },
      { q: "Vous intervenez en Ville d'Hiver ?", a: "Oui, avec une approche très soignée vu le caractère patrimonial." },
      { q: "Quelle fréquence d'entretien sur le Bassin ?", a: "En général un entretien plus rapproché qu'en métropole, à voir au cas par cas." },
      { q: "Pouvez-vous intervenir sur des toitures mixtes (tuile/zinc) ?", a: "Oui, avec adaptation de la méthode pour chaque matériau." },
    ],
    cta: "Devis gratuit à Arcachon",
  },
  {
    slug: "la-teste-de-buch",
    name: "La Teste-de-Buch",
    postalCode: "33260",
    zone: "Bassin d'Arcachon",
    nearby: ["arcachon", "gujan-mestras", "biganos"],
    districts: ["Centre", "Cazaux", "Le Pyla"],
    habitat: "Maisons familiales, villas, secteurs résidentiels et zones forestières (Cazaux, dunes).",
    roofTypes: ["Tuiles mécaniques", "Tuiles canal", "Quelques bois et zinc"],
    localContext:
      "Combine air salin du Bassin et environnement forestier (forêt usagère). Mousse fréquente côté forêt, vieillissement marin côté Bassin.",
    intro:
      "La Teste-de-Buch est l'une des plus grandes communes de France en superficie. On y trouve à la fois des maisons en zone urbaine, des villas du Pyla, et des habitations en zone forestière vers Cazaux. Les enjeux d'entretien varient fortement selon le secteur.",
    whyLocal:
      "Distinguer un toit de Cazaux (forêt) d'un toit du Pyla (mer/dune) change radicalement l'approche. C'est un savoir-faire local.",
    faq: [
      { q: "Vous intervenez à Cazaux ?", a: "Oui, comme dans tout La Teste." },
      { q: "Les villas du Pyla demandent-elles un traitement spécifique ?", a: "Oui, l'environnement marin et dunaire impose une méthode et un hydrofuge bien dosés." },
      { q: "Délai d'intervention sur le Bassin ?", a: "Variable selon saison touristique et météo." },
      { q: "Faut-il intervenir plus souvent sur le littoral ?", a: "Souvent oui, surtout sur les versants exposés." },
      { q: "Vous prenez en charge les grandes villas ?", a: "Oui, sur étude." },
    ],
    cta: "Devis gratuit à La Teste-de-Buch",
  },
  {
    slug: "gujan-mestras",
    name: "Gujan-Mestras",
    postalCode: "33470",
    zone: "Bassin d'Arcachon",
    nearby: ["la-teste-de-buch", "le-teich", "arcachon"],
    districts: ["Centre", "Larros", "Le Canal"],
    habitat: "Maisons familiales, secteur ostréicole historique, villas plus récentes.",
    roofTypes: ["Tuiles mécaniques", "Tuiles canal", "Quelques toitures bois et zinc sur cabanes"],
    localContext:
      "Air salin, humidité du Bassin, présence d'eau permanente, environnement particulièrement humide.",
    intro:
      "Gujan-Mestras, capitale de l'ostréiculture, est marquée par son rapport à l'eau. Les toitures y vieillissent vite côté embruns, et l'humidité ambiante favorise mousses et lichens.",
    whyLocal:
      "L'expérience du climat du Bassin oriente le choix des produits et des fréquences d'entretien.",
    faq: [
      { q: "Le sel attaque-t-il les tuiles ?", a: "Indirectement : il accélère les processus chimiques de surface et le développement biologique." },
      { q: "Vous intervenez sur les cabanes ostréicoles ?", a: "Sur étude." },
      { q: "Hydrofuge particulièrement utile à Gujan ?", a: "Oui, l'imperméabilisation est très pertinente en environnement marin." },
      { q: "Délai pour devis ?", a: "Quelques jours." },
      { q: "Vous intervenez à Larros ?", a: "Oui, sur tout Gujan-Mestras." },
    ],
    cta: "Devis gratuit à Gujan-Mestras",
  },
  {
    slug: "andernos",
    name: "Andernos-les-Bains",
    postalCode: "33510",
    zone: "Bassin d'Arcachon",
    nearby: ["ares", "lanton", "audenge"],
    districts: ["Centre", "Le Mauret", "Bétey"],
    habitat: "Villas balnéaires, maisons familiales, lotissements résidentiels.",
    roofTypes: ["Tuiles mécaniques", "Tuiles canal"],
    localContext:
      "Côté nord du Bassin, climat marin, vents fréquents, humidité, mais légèrement moins de salinité directe que côté Pyla.",
    intro:
      "Andernos-les-Bains, sur la rive nord du Bassin, conjugue villas balnéaires et habitat résidentiel calme. Les toitures y subissent le climat marin, avec mousses fréquentes sur les pans nord.",
    whyLocal:
      "Notre intervention prend en compte les particularités de la rive nord du Bassin, légèrement différentes de celles d'Arcachon.",
    faq: [
      { q: "Vous intervenez à Andernos ?", a: "Oui, régulièrement." },
      { q: "Climat marin = traitement plus fréquent ?", a: "En général oui, surtout sur versants exposés." },
      { q: "Hydrofuge utile ?", a: "Souvent recommandé sur le Bassin." },
      { q: "Vous traitez aussi à Arès et Lanton ?", a: "Oui, sur étude." },
      { q: "Délais ?", a: "Variables, voir avec nous." },
    ],
    cta: "Devis gratuit à Andernos",
  },
  {
    slug: "lacanau",
    name: "Lacanau",
    postalCode: "33680",
    zone: "Médoc",
    nearby: ["le-porge", "saint-helene", "carcans"],
    districts: ["Lacanau-Océan", "Lacanau-Ville", "Le Moutchic"],
    habitat: "Maisons de bord de mer, villas, résidences secondaires, habitations en pinède.",
    roofTypes: ["Tuiles mécaniques", "Quelques tuiles canal", "Toitures bois sur certaines villas"],
    localContext:
      "Front océanique direct, vents marins, air salin, humidité, pinède en arrière. Conditions exigeantes pour les toitures.",
    intro:
      "Lacanau combine façade océanique et arrière-pays forestier. Les toitures font face aux vents marins, à l'air salin direct et aux retombées de la pinède. C'est un cocktail particulièrement éprouvant.",
    whyLocal:
      "Notre intervention sur Lacanau intègre l'expérience de l'environnement océanique direct, plus exigeant que le Bassin lui-même.",
    faq: [
      { q: "Vous intervenez à Lacanau-Océan ?", a: "Oui." },
      { q: "Faut-il un hydrofuge spécifique en front de mer ?", a: "Un hydrofuge robuste est très pertinent face à l'océan." },
      { q: "Pouvez-vous intervenir sur résidences secondaires ?", a: "Oui, sur prise de RDV adaptée." },
      { q: "Délai pour un devis ?", a: "Quelques jours." },
      { q: "Pouvez-vous traiter les maisons en pinède ?", a: "Oui, comme côté Cestas." },
    ],
    cta: "Devis gratuit à Lacanau",
  },
  {
    slug: "langon",
    name: "Langon",
    postalCode: "33210",
    zone: "Sud Gironde",
    nearby: ["bazas", "saint-macaire", "preignac"],
    districts: ["Centre", "Brouqueyran"],
    habitat: "Bâti ancien, propriétés viticoles, maisons familiales.",
    roofTypes: ["Tuiles canal anciennes", "Tuiles mécaniques"],
    localContext:
      "Climat plus continental qu'à Bordeaux, écarts thermiques marqués, propriétés viticoles autour, bâti ancien fréquent.",
    intro:
      "Langon, sous-préfecture du Sud Gironde, présente un bâti ancien marqué et un environnement viticole. Les toitures en tuile canal y demandent un entretien attentif, sans agressivité.",
    whyLocal:
      "L'expérience du bâti ancien sud-girondin et des propriétés viticoles oriente précisément la méthode.",
    faq: [
      { q: "Vous intervenez à Langon et alentours ?", a: "Oui, sur tout le Sud Gironde sur étude." },
      { q: "Les écarts thermiques abîment-ils les tuiles ?", a: "Oui, surtout les tuiles devenues poreuses. Hydrofuge souvent pertinent." },
      { q: "Vous traitez les châteaux et dépendances ?", a: "Sur étude." },
      { q: "Délai d'intervention ?", a: "Variable selon distance et planning." },
      { q: "Vous intervenez aussi à Bazas ?", a: "Oui, sur étude." },
    ],
    cta: "Devis gratuit à Langon",
  },
  {
    slug: "blaye",
    name: "Blaye",
    postalCode: "33390",
    zone: "Blayais",
    nearby: ["plassac", "saint-ciers-sur-gironde", "saint-andre-de-cubzac"],
    districts: ["Centre historique", "Citadelle"],
    habitat: "Bâti ancien, citadelle classée, propriétés viticoles, maisons familiales.",
    roofTypes: ["Tuiles canal", "Tuiles plates anciennes"],
    localContext:
      "Bâti patrimonial fort (citadelle Vauban), bâti ancien autour, exposition à l'humidité de l'estuaire de la Gironde.",
    intro:
      "Blaye et son Blayais sont marqués par un patrimoine fort et une viticulture renommée. L'humidité de l'estuaire et le caractère ancien des toitures imposent une approche prudente, respectueuse du bâti.",
    whyLocal:
      "Travailler dans le Blayais demande un savoir-faire orienté patrimoine et une méthode douce.",
    faq: [
      { q: "Vous intervenez sur des bâtis classés ?", a: "Sur étude, en respectant les contraintes patrimoniales." },
      { q: "L'estuaire change-t-il les conditions ?", a: "Oui, l'humidité et les brouillards favorisent la mousse." },
      { q: "Vous travaillez dans tout le Blayais ?", a: "Sur étude (Plassac, Saint-Ciers-sur-Gironde, etc.)." },
      { q: "Méthode sur tuile canal ancienne ?", a: "Douce, sans haute pression." },
      { q: "Hydrofuge utile ?", a: "Souvent oui, pour stabiliser des tuiles devenues poreuses." },
    ],
    cta: "Devis gratuit à Blaye",
  },
];

export const cityBySlug = (slug: string) => cities.find((c) => c.slug === slug);

export const allCitySlugs = cities.map((c) => c.slug);
