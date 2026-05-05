// Silo guides : contenu éditorial expert pour intentions informationnelles fortes.

export type FAQItem = { q: string; a: string };

export type Guide = {
  slug: string;
  title: string;
  metaDescription: string;
  h1: string;
  primaryKeyword: string;
  secondaryKeywords: string[];
  intro: string;
  sections: { h2: string; content: string }[];
  faq: FAQItem[];
  // Slugs des services et villes pour le maillage
  relatedServices?: string[];
  relatedCities?: string[];
  relatedProblems?: string[];
  publishedAt: string;
  updatedAt?: string;
};

export const guides: Guide[] = [
  {
    slug: "nettoyage-toiture-haute-pression-danger",
    title: "Nettoyage toiture haute pression : danger ou solution ?",
    metaDescription: "Nettoyage toiture haute pression : risques pour les tuiles, alternatives douces, méthode pro. Notre analyse complète et nos recommandations.",
    h1: "Nettoyage de toiture haute pression : danger ou solution ?",
    primaryKeyword: "nettoyage toiture haute pression danger",
    secondaryKeywords: ["nettoyer toiture karcher", "haute pression tuiles", "nettoyage doux toiture"],
    intro: "Le nettoyage haute pression d'une toiture séduit par sa rapidité visible. Mais il peut aussi accélérer la dégradation des tuiles s'il est mal employé. Voici l'analyse honnête, sans langue de bois.",
    sections: [
      { h2: "Comment fonctionne le nettoyage haute pression", content: "Un jet d'eau projeté à plusieurs centaines de bars retire la mousse, les lichens et les salissures de surface. Sur du béton ou un mur dur, c'est efficace et peu risqué. Sur une toiture, l'équation est plus subtile car le matériau est plus fragile et l'orientation du jet a un impact majeur." },
      { h2: "Pourquoi la haute pression peut abîmer une toiture", content: "Les tuiles vieillissent : leur couche de surface s'use. Un jet trop puissant ou mal orienté peut emporter cette couche, fragiliser les arêtes, créer des micro-fissures. À court terme, le résultat visuel est satisfaisant. À moyen terme, l'absorption d'eau augmente et la toiture vieillit plus vite." },
      { h2: "Les cas où la haute pression peut être envisagée", content: "Sur des tuiles en bon état, peu poreuses, avec un opérateur expérimenté qui maîtrise la distance, l'angle et la pression, la méthode peut donner un résultat acceptable. Mais c'est une exception, pas la règle." },
      { h2: "Les alternatives douces", content: "Brossage manuel ou mécanique léger, basse pression, traitement biocide rémanent qui agit dans le temps : ces méthodes sont plus longues mais beaucoup plus respectueuses de la toiture. Le résultat ne se mesure pas seulement à l'instant T mais sur plusieurs années." },
      { h2: "Notre méthode chez Nettoyage Toiture 33", content: "Diagnostic préalable systématique. Puis méthode douce adaptée au matériau et à l'état. Traitement anti-mousse rémanent. Hydrofuge si pertinent. La haute pression abusive ne fait pas partie de notre offre standard." },
      { h2: "Ce qu'il faut retenir", content: "Une toiture propre n'est pas forcément une toiture saine. La méthode importe autant que le résultat visuel. Privilégiez une approche douce, durable, validée par diagnostic." },
    ],
    faq: [
      { q: "Le karcher est-il dangereux pour les tuiles ?", a: "Mal utilisé, oui : il peut emporter la couche de surface et créer des micro-fissures. Il faut une réelle maîtrise et privilégier la basse pression dans la majorité des cas." },
      { q: "Peut-on nettoyer une toiture sans aucune pression ?", a: "Oui, par brossage et traitement chimique adapté. C'est plus long mais plus doux." },
      { q: "Pourquoi mes tuiles sont devenues plus sombres après un nettoyage HP ?", a: "Souvent parce que la couche de surface a été altérée et que le matériau absorbe désormais plus d'eau." },
      { q: "Faut-il refaire la toiture après un nettoyage trop agressif ?", a: "Pas nécessairement. Un hydrofuge peut parfois rattraper le coup en imperméabilisant la surface, mais c'est un pansement à étudier au cas par cas." },
    ],
    relatedServices: ["nettoyage-toiture-bordeaux", "demoussage-toiture-bordeaux"],
    relatedCities: ["bordeaux", "merignac", "pessac"],
    relatedProblems: ["toiture-poreuse"],
    publishedAt: "2026-01-10",
    updatedAt: "2026-05-05",
  },
  {
    slug: "quand-demousser-sa-toiture",
    title: "Quand démousser sa toiture ? Saison idéale et fréquence",
    metaDescription: "Quand démousser sa toiture : meilleure saison, fréquence recommandée, signes à surveiller. Conseils pratiques pour Bordeaux et Gironde.",
    h1: "Quand démousser sa toiture ?",
    primaryKeyword: "quand démousser sa toiture",
    secondaryKeywords: ["fréquence démoussage toiture", "saison nettoyage toiture", "meilleure période toiture"],
    intro: "Le démoussage d'une toiture n'est pas une opération à faire au hasard. La saison, la fréquence et les signaux d'alerte ont leur importance. Voici un guide concret, particulièrement adapté au climat girondin.",
    sections: [
      { h2: "Les saisons idéales", content: "Le printemps (mars à mai) et l'automne (septembre à novembre) sont les périodes les plus favorables : températures douces, météo généralement stable, toiture qui sèche correctement entre les étapes. À Bordeaux, on évite l'été caniculaire et l'hiver pluvieux." },
      { h2: "Fréquence recommandée", content: "Pour une toiture en bon état avec environnement classique : un nettoyage complet tous les 5 à 10 ans. Avec un anti-mousse rémanent appliqué après, l'intervalle peut s'allonger. Sous arbres ou en environnement humide, prévoir plus souvent." },
      { h2: "Signes qui doivent vous alerter", content: "Mousse visible côté nord, lichens jaunes/orangés, traces noires qui s'étalent, gouttières qui se bouchent fréquemment, infiltrations naissantes. À ce stade, mieux vaut ne pas attendre." },
      { h2: "Le rôle du climat girondin", content: "Bordeaux et la Gironde présentent une humidité élevée toute l'année et des écarts de température marqués. Ces conditions favorisent l'apparition rapide de mousses et lichens. C'est encore plus marqué dans les zones boisées et sur le Bassin." },
      { h2: "Pourquoi ne pas attendre", content: "Une mousse ancienne est plus difficile à éliminer, retient l'humidité plus longtemps, favorise la pénétration de spores plus en profondeur. Plus on traite tôt, plus l'opération est légère et efficace." },
    ],
    faq: [
      { q: "Faut-il démousser tous les ans ?", a: "Non, c'est inutile. Une toiture saine traitée préventivement n'a besoin d'une intervention complète qu'à intervalles plus longs." },
      { q: "Démousser en hiver, est-ce possible ?", a: "Possible mais déconseillé : risque de gel, météo instable, séchage long. Mieux vaut attendre le printemps." },
      { q: "Quel est le bon moment dans la journée ?", a: "Le matin est souvent privilégié pour profiter d'une journée complète de séchage et bénéficier d'une meilleure adhérence des produits." },
      { q: "Mon toit est récent, dois-je démousser quand même ?", a: "Si vous voyez de la mousse, oui. Plus on traite tôt, mieux la toiture vieillira." },
    ],
    relatedServices: ["demoussage-toiture-bordeaux", "nettoyage-toiture-bordeaux"],
    relatedCities: ["merignac", "pessac", "gradignan", "cestas"],
    publishedAt: "2026-01-15",
  },
  {
    slug: "prix-demoussage-toiture-gironde",
    title: "Prix démoussage toiture Gironde : comprendre les tarifs",
    metaDescription: "Prix démoussage toiture Gironde : facteurs tarifaires, fourchettes indicatives, conseils pour comparer les devis sans se tromper.",
    h1: "Prix d'un démoussage de toiture en Gironde",
    primaryKeyword: "prix démoussage toiture Gironde",
    secondaryKeywords: ["tarif démoussage toiture", "prix nettoyage toiture 33", "coût toiture Gironde"],
    intro: "Comprendre comment se construit le prix d'un démoussage permet d'éviter à la fois les mauvaises surprises et les arnaques. Voici les facteurs clés, sans inventer de tarifs irréalistes.",
    sections: [
      { h2: "Les facteurs principaux", content: "Surface de toiture en m², pente, accessibilité, état d'encrassement, matériau, traitements choisis (anti-mousse seul, anti-mousse + hydrofuge), évacuation des déchets. Le simple 'prix au m²' annoncé sans contexte est rarement fiable." },
      { h2: "Pourquoi il n'y a pas de tarif unique", content: "Une toiture facile d'accès, peu encrassée, en bon état n'a pas le même coût qu'une toiture pentue, très encrassée, avec accès complexe. Les écarts peuvent aller du simple au triple sur des surfaces similaires." },
      { h2: "Fourchettes indicatives en Gironde", content: "À titre d'ordre de grandeur, un démoussage avec produit rémanent se situe couramment dans une plage large de plusieurs centaines à plusieurs milliers d'euros, selon la configuration. Ajouter un hydrofuge augmente sensiblement le coût. Seul un devis sur place donne le prix réel." },
      { h2: "Ce qui doit figurer dans un bon devis", content: "Surface estimée, méthode, produits employés, traitements inclus, conditions d'accès, planning, garanties éventuelles. Un devis trop court (une ligne et un prix global) est rarement bon signe." },
      { h2: "Comment comparer des devis", content: "Comparer prestation à prestation, pas seulement le total. Un devis moins cher peut omettre l'anti-mousse rémanent ou n'inclure qu'un nettoyage superficiel." },
      { h2: "Les pièges à éviter", content: "Démarchage agressif, signature en porte à porte, devis verbal, paiement en espèces non justifié, pression à signer 'aujourd'hui'. Pas de précipitation : un démoussage, c'est rarement urgent au point de signer sans réfléchir." },
    ],
    faq: [
      { q: "Pouvez-vous me donner un prix ferme par téléphone ?", a: "Pas de manière fiable sans diagnostic. Un prix indicatif large peut être donné, mais le devis ferme passe par une visite." },
      { q: "Le démoussage est-il moins cher en hiver ?", a: "Pas nécessairement, et l'intervention est de toute façon déconseillée en hiver pour des raisons techniques." },
      { q: "Y a-t-il des aides ?", a: "Pas pour un simple démoussage. Pour des travaux liés à l'isolation ou à la rénovation énergétique, oui, mais c'est un autre périmètre." },
      { q: "Faut-il payer un acompte ?", a: "Une partie peut être demandée à la commande pour les chantiers conséquents. C'est légal et encadré." },
    ],
    relatedServices: ["prix-nettoyage-toiture-bordeaux", "demoussage-toiture-bordeaux", "devis-nettoyage-toiture-bordeaux"],
    relatedCities: ["bordeaux", "libourne", "arcachon", "langon"],
    publishedAt: "2026-01-18",
  },
  {
    slug: "hydrofuge-toiture-incolore-ou-colore",
    title: "Hydrofuge toiture incolore ou coloré : que choisir ?",
    metaDescription: "Hydrofuge toiture incolore ou coloré : différences, avantages, durée de vie, esthétique. Comment choisir selon votre toiture.",
    h1: "Hydrofuge toiture : incolore ou coloré ?",
    primaryKeyword: "hydrofuge toiture incolore ou coloré",
    secondaryKeywords: ["hydrofuge tuiles couleur", "hydrofuge incolore toiture", "imperméabilisation tuile colorée"],
    intro: "Quand vient le moment d'appliquer un hydrofuge, une question revient : faut-il choisir une version incolore qui respecte la teinte d'origine, ou une version colorée qui ravive ou modifie la couleur ? Les deux protègent, le choix est principalement esthétique et patrimonial.",
    sections: [
      { h2: "Le rôle commun des deux", content: "Incolore ou coloré, l'hydrofuge a la même fonction : pénétrer dans la couche superficielle des tuiles, créer un effet perlant, limiter l'absorption d'eau et freiner la repousse des mousses. La protection est équivalente." },
      { h2: "Hydrofuge incolore", content: "Invisible une fois appliqué et sec. Il préserve l'aspect naturel de la tuile, ses nuances, son patine. Idéal pour le bâti ancien, les secteurs patrimoniaux, et tous les cas où l'on souhaite ne rien modifier visuellement." },
      { h2: "Hydrofuge coloré", content: "Disponible dans des teintes terre cuite, brun, rouge, ardoise. Il ravive une toiture délavée, uniformise des tuiles aux teintes hétérogènes (réparations passées par exemple), et donne un coup de neuf esthétique. À choisir avec discernement, l'effet est marqué." },
      { h2: "Quand préférer l'incolore", content: "Bâti ancien, tuiles aux teintes naturelles déjà belles, secteur patrimonial, copropriété avec règles strictes, recherche de discrétion." },
      { h2: "Quand préférer le coloré", content: "Tuiles décolorées, hétérogènes, vieillies visuellement, recherche d'un effet de rénovation visible, propriétés où l'esthétique compte autant que la protection." },
      { h2: "Précautions communes", content: "Application sur tuile propre, sèche, à température adaptée, sans risque de pluie dans les heures suivantes. Un hydrofuge mal appliqué donne un résultat décevant, qu'il soit incolore ou coloré." },
    ],
    faq: [
      { q: "L'hydrofuge coloré 'tient' aussi longtemps que l'incolore ?", a: "Oui, la durée de vie est comparable. La teinte peut se patiner légèrement avec le temps." },
      { q: "Peut-on changer de couleur en repassant un hydrofuge plus tard ?", a: "Pour modifier la teinte, il faut généralement un nouveau passage, sur tuile bien préparée." },
      { q: "L'incolore protège-t-il moins parce qu'il est plus 'léger' ?", a: "Non, la protection est identique. La différence est purement esthétique." },
      { q: "Y a-t-il un risque de teinte trop vive avec le coloré ?", a: "Oui, certains rouges peuvent paraître excessifs. Le choix de la teinte doit être réfléchi en amont." },
    ],
    relatedServices: ["traitement-hydrofuge-toiture-bordeaux"],
    relatedCities: ["bordeaux", "arcachon", "libourne"],
    publishedAt: "2026-01-22",
  },
  {
    slug: "toiture-poreuse-que-faire",
    title: "Toiture poreuse : que faire ? Diagnostic et solutions",
    metaDescription: "Toiture poreuse : comment la reconnaître, conséquences, solutions (nettoyage, hydrofuge, réfection). Conseils d'expert sans alarmisme.",
    h1: "Toiture poreuse : que faire ?",
    primaryKeyword: "toiture poreuse que faire",
    secondaryKeywords: ["tuiles poreuses solution", "toiture absorbe eau", "tuile poreuse nettoyage"],
    intro: "Une toiture devient poreuse avec le temps : la couche de surface des tuiles s'use, le matériau absorbe davantage d'eau, et la toiture perd progressivement son efficacité. Voici comment réagir intelligemment, sans paniquer.",
    sections: [
      { h2: "Comment reconnaître une toiture poreuse", content: "Tuiles qui restent humides longtemps après la pluie, taches sombres qui s'étalent, présence persistante de mousse malgré les traitements, sensation 'mate' de la tuile. Au toucher, une tuile très poreuse 'absorbe' l'eau au lieu de la faire ruisseler." },
      { h2: "Les causes", content: "Vieillissement naturel des matériaux, érosion par les pluies, microfissures dues au gel, nettoyages haute pression mal réalisés ayant éliminé la couche protectrice." },
      { h2: "Les conséquences", content: "Augmentation de l'humidité retenue, accélération du développement biologique (mousse, lichens), vieillissement accéléré, à terme risque accru d'infiltrations." },
      { h2: "Les solutions selon l'état", content: "Tuiles légèrement poreuses : nettoyage doux + traitement anti-mousse + hydrofuge. C'est la combinaison classique pour stabiliser et prolonger. Tuiles très altérées : envisager le remplacement partiel ou la réfection. Le diagnostic distingue les deux situations." },
      { h2: "L'apport de l'hydrofuge", content: "Sur une tuile encore exploitable, un hydrofuge restaure l'imperméabilité de surface. C'est une solution efficace tant que le matériau a encore de la matière, mais ce n'est pas miraculeux : il faut juger au cas par cas." },
      { h2: "Quand envisager une réfection", content: "Si la majorité des tuiles est en fin de vie, si les fissures sont multiples, si la sous-toiture est compromise, l'hydrofuge ne suffira pas. Une réfection de toiture devient pertinente." },
    ],
    faq: [
      { q: "L'hydrofuge sauve-t-il une toiture poreuse ?", a: "Oui sur tuile encore exploitable, non sur tuile en fin de vie. Le diagnostic est essentiel." },
      { q: "Peut-on nettoyer une toiture poreuse ?", a: "Oui, mais avec une méthode très douce. Pas de haute pression sur du poreux." },
      { q: "Combien de temps tient un hydrofuge sur tuile poreuse ?", a: "Souvent un peu moins longtemps que sur tuile saine, car la pénétration est différente. Un nouveau passage à 5-7 ans peut être pertinent." },
      { q: "Faut-il refaire toute la toiture ?", a: "Pas systématiquement. Le diagnostic guide la décision." },
    ],
    relatedServices: ["traitement-hydrofuge-toiture-bordeaux", "nettoyage-toiture-bordeaux"],
    relatedProblems: ["toiture-poreuse"],
    publishedAt: "2026-01-25",
  },
  {
    slug: "mousse-toiture-danger",
    title: "Mousse sur toiture : quels dangers réels ?",
    metaDescription: "Mousse sur toiture : pourquoi c'est un vrai problème, conséquences, solutions. Démêler les vrais risques des fausses peurs.",
    h1: "Mousse sur toiture : quels dangers ?",
    primaryKeyword: "mousse toiture danger",
    secondaryKeywords: ["mousse sur tuiles risque", "danger mousse toit", "toiture verte problème"],
    intro: "La mousse sur une toiture n'est pas qu'un souci esthétique. Elle pose des risques techniques concrets, mais elle ne signifie pas non plus la catastrophe immédiate. Faisons le point honnêtement.",
    sections: [
      { h2: "Pourquoi la mousse pose problème", content: "Elle retient l'eau contre la tuile, ralentit le séchage, génère des cycles gel/dégel destructeurs, se développe en racines microscopiques qui altèrent la couche superficielle, finit par boucher les évacuations." },
      { h2: "Les conséquences à moyen terme", content: "Tuiles plus poreuses, vieillissement accéléré, encrassement des gouttières, ruissellements parasites en façade, risque accru d'infiltration si la couverture est déjà fragile." },
      { h2: "Ce qu'on dit parfois et qui est exagéré", content: "Non, la mousse en quantité modérée ne va pas faire s'écrouler votre toiture demain. Mais ignorer pendant 10 ans une toiture envahie aboutit forcément à des problèmes." },
      { h2: "Les zones les plus exposées", content: "Pans nord, zones ombragées par les arbres, secteurs très humides (Bassin, marais, vallées), bâti ancien aux tuiles déjà poreuses. À l'inverse, un toit en plein sud s'encrasse plus lentement." },
      { h2: "Que faire concrètement", content: "Diagnostic, démoussage adapté, traitement préventif rémanent, et selon les cas hydrofuge. Le traitement curatif sans préventif est inutile à moyen terme : la mousse repousse." },
    ],
    faq: [
      { q: "La mousse rend-elle ma maison plus humide à l'intérieur ?", a: "Indirectement oui, si elle finit par compromettre l'étanchéité. À court terme, le lien est moins direct." },
      { q: "Faut-il agir dès la première mousse ?", a: "Pas urgent, mais ne pas attendre que ce soit envahi. Plus tôt c'est traité, plus c'est simple et durable." },
      { q: "Une toiture en pente raide a-t-elle moins de mousse ?", a: "Oui, l'eau s'évacue plus vite et la mousse s'installe moins facilement." },
      { q: "Les tuiles modernes sont-elles immunisées ?", a: "Non, elles sont juste un peu plus longues à coloniser." },
    ],
    relatedServices: ["demoussage-toiture-bordeaux", "nettoyage-toiture-bordeaux"],
    relatedProblems: ["mousse-sur-toiture"],
    publishedAt: "2026-01-28",
  },
  {
    slug: "nettoyage-toiture-tuiles-canal",
    title: "Nettoyage toiture en tuiles canal : méthode et précautions",
    metaDescription: "Nettoyage toiture tuiles canal : méthode douce, précautions, hydrofuge. Conseils spécialisés pour le bâti ancien girondin.",
    h1: "Nettoyage de toiture en tuiles canal",
    primaryKeyword: "nettoyage toiture tuiles canal",
    secondaryKeywords: ["nettoyage tuile canal Bordeaux", "tuile canal ancienne", "démoussage tuiles canal"],
    intro: "La tuile canal, emblématique du bâti girondin et méridional, demande une approche fine. Plus poreuse que les tuiles modernes, elle ne supporte pas certaines méthodes agressives. Voici comment l'entretenir intelligemment.",
    sections: [
      { h2: "Caractéristiques de la tuile canal", content: "Tuile en terre cuite, forme galbée, posée par paires (couvert/courant), souvent ancienne, parfois centenaire dans le bâti rural ou ancien. Sa porosité naturelle s'accentue avec le temps." },
      { h2: "Pourquoi elle est plus délicate", content: "L'épaisseur efficace est limitée, la couche protectrice s'use, la haute pression peut faire des dégâts irréversibles. À l'inverse, bien entretenue, elle peut durer un siècle ou plus." },
      { h2: "Méthode douce recommandée", content: "Brossage manuel ou basse pression légère, traitement biocide adapté, hydrofuge si pertinent. Pas de raclage agressif, pas de produit acide." },
      { h2: "L'apport de l'hydrofuge sur tuile canal", content: "Particulièrement pertinent : il restaure une imperméabilité de surface souvent altérée par l'âge. Un hydrofuge incolore préserve le caractère du bâti ancien." },
      { h2: "Quand remplacer plutôt que rénover", content: "Si la majorité des tuiles est cassée, manquante ou très altérée, un nettoyage seul ne suffit plus. La réfection devient pertinente, idéalement avec récupération de tuiles anciennes pour préserver l'esthétique." },
      { h2: "Spécificités à Bordeaux et en Gironde", content: "Beaucoup d'échoppes bordelaises et de maisons girondines en tuile canal. Le climat humide accélère l'encrassement biologique. Un entretien tous les 8 à 10 ans est généralement pertinent, avec préventif intermédiaire." },
    ],
    faq: [
      { q: "Peut-on nettoyer une tuile canal centenaire ?", a: "Oui, avec beaucoup de précaution et une méthode très douce." },
      { q: "L'hydrofuge marche-t-il sur tuile canal ancienne ?", a: "Oui, c'est même particulièrement adapté tant qu'il reste de la matière saine." },
      { q: "Y a-t-il des tuiles canal qu'il ne faut pas nettoyer ?", a: "Les tuiles très friables où le passage humain ou un brossage seraient destructeurs : c'est le diagnostic qui décide." },
      { q: "Combien de temps dure un nettoyage type sur tuile canal ?", a: "Souvent une journée pour une maison classique, parfois plus selon l'accessibilité et l'état." },
    ],
    relatedServices: ["nettoyage-toiture-bordeaux", "traitement-hydrofuge-toiture-bordeaux"],
    relatedCities: ["bordeaux", "begles", "libourne", "blaye"],
    publishedAt: "2026-02-01",
  },
  {
    slug: "nettoyage-toiture-apres-hiver",
    title: "Nettoyage toiture après l'hiver : pourquoi et comment",
    metaDescription: "Nettoyage toiture après l'hiver : repérer les dégâts, méthode, calendrier idéal au printemps en Gironde.",
    h1: "Nettoyage de toiture après l'hiver",
    primaryKeyword: "nettoyage toiture après hiver",
    secondaryKeywords: ["nettoyage toiture printemps", "entretien toiture mars", "toiture après gel"],
    intro: "L'hiver girondin met la toiture à l'épreuve : pluies répétées, épisodes de gel, vents. Au sortir de l'hiver, c'est le bon moment pour inspecter, nettoyer et prévenir.",
    sections: [
      { h2: "Pourquoi le printemps est un bon moment", content: "Météo plus stable, températures douces, séchage rapide, possibilité d'enchaîner nettoyage / traitement / hydrofuge dans de bonnes conditions. La toiture profite ensuite de l'été pour se stabiliser." },
      { h2: "Les dégâts à repérer après l'hiver", content: "Tuiles cassées ou déplacées par le vent, mousse qui a profité de l'humidité, petites fissures aggravées par le gel, gouttières encrassées par les feuilles d'automne tombées entretemps." },
      { h2: "L'inspection préalable", content: "Avant tout nettoyage, un tour d'inspection visuel est précieux : il dicte la méthode, repère les réparations préalables nécessaires (remplacement de tuile, scellement)." },
      { h2: "L'enchaînement classique", content: "Nettoyage doux, traitement anti-mousse rémanent, hydrofuge si pertinent, contrôle final. Tout dans une logique cohérente, sans étape précipitée." },
      { h2: "Cas particulier des hivers très pluvieux", content: "Quand l'hiver a été particulièrement humide (cas fréquent à Bordeaux), la mousse explose au printemps. Une intervention dès mars/avril limite les dégâts." },
    ],
    faq: [
      { q: "Mars est-il trop tôt pour démousser ?", a: "Pas en général à Bordeaux, sauf retours de gel tardif. Le diagnostic confirme." },
      { q: "Faut-il attendre l'été pour intervenir ?", a: "Pas nécessaire, le printemps est même souvent meilleur." },
      { q: "Que faire si je vois des tuiles cassées ?", a: "Les remplacer avant le nettoyage. Sinon le traitement risque d'être inefficace." },
      { q: "Pluies prévues, faut-il décaler ?", a: "Oui, pour permettre un séchage correct entre les étapes." },
    ],
    relatedServices: ["nettoyage-toiture-bordeaux", "demoussage-toiture-bordeaux"],
    relatedCities: ["bordeaux", "merignac", "pessac"],
    publishedAt: "2026-02-05",
  },
  {
    slug: "comment-savoir-si-toiture-a-besoin-nettoyage",
    title: "Comment savoir si une toiture a besoin d'un nettoyage ?",
    metaDescription: "Signes qu'une toiture doit être nettoyée : mousse, lichens, traces, gouttières. Diagnostic visuel simple pour propriétaires.",
    h1: "Comment savoir si votre toiture a besoin d'un nettoyage ?",
    primaryKeyword: "comment savoir si toiture a besoin nettoyage",
    secondaryKeywords: ["signes nettoyer toiture", "toiture sale que faire", "diagnostic toiture maison"],
    intro: "Pas toujours évident de savoir si une toiture demande une intervention. Voici les signes concrets à observer, sans monter sur le toit, et les seuils où il devient pertinent d'agir.",
    sections: [
      { h2: "Observation depuis le sol", content: "Reculez de quelques mètres, prenez de la hauteur si possible (étage voisin, jardin en pente). Regardez les pans nord et est en priorité, plus exposés à la mousse. Comparez avec l'état d'origine ou des photos plus anciennes." },
      { h2: "Les signes objectifs", content: "Mousse vert/noir visible sur les tuiles, lichens jaunes ou orangés, traces foncées qui s'étalent sur les versants, tuiles dont la couleur a viré, présence de végétation entre les tuiles, débris dans les gouttières." },
      { h2: "Les signes à surveiller dans la maison", content: "Auréoles au plafond, traces d'humidité sous les combles, peinture qui cloque sur des descentes intérieures. Ces signes peuvent indiquer une infiltration, qui souvent commence par une toiture encrassée." },
      { h2: "Les seuils où il faut agir", content: "Mousse présente sur plus de 20-30 % d'un versant, lichens nombreux, gouttières qui se bouchent fréquemment : il est temps de programmer une intervention. En dessous, un suivi visuel annuel suffit." },
      { h2: "Le diagnostic professionnel", content: "Un diagnostic gratuit sur place complète votre observation. Un pro mesure, photographie, identifie le matériau et l'état réel, et propose la méthode adaptée." },
    ],
    faq: [
      { q: "Je vois un peu de mousse, faut-il foncer ?", a: "Pas forcément. Surveillez l'évolution sur quelques mois. Si elle s'étend, programmez un diagnostic." },
      { q: "Comment voir si mon toit est poreux sans monter dessus ?", a: "L'observation à distance après une pluie : un toit qui reste sombre longtemps absorbe l'eau, signe possible de porosité." },
      { q: "Faut-il monter pour vérifier ?", a: "Pas obligatoire et souvent dangereux. Un pro le fait pour vous lors du diagnostic." },
      { q: "À quelle fréquence inspecter ?", a: "Une fois par an, idéalement après l'hiver." },
    ],
    relatedServices: ["nettoyage-toiture-bordeaux", "demoussage-toiture-bordeaux"],
    publishedAt: "2026-02-08",
  },
  {
    slug: "anti-mousse-toiture-combien-de-temps",
    title: "Anti-mousse toiture : combien de temps dure le traitement ?",
    metaDescription: "Anti-mousse toiture : durée d'efficacité réelle, facteurs influents, conseils pour prolonger. Sans promesses irréalistes.",
    h1: "Anti-mousse toiture : combien de temps ça dure ?",
    primaryKeyword: "anti-mousse toiture combien de temps",
    secondaryKeywords: ["durée anti mousse toiture", "rémanence traitement toiture", "efficacité démoussage"],
    intro: "Une question récurrente : combien d'années un traitement anti-mousse rémanent reste-t-il efficace ? Voici une réponse honnête, sans gonfler les durées comme certains font.",
    sections: [
      { h2: "Ce qu'on appelle 'rémanence'", content: "C'est la durée pendant laquelle un produit continue d'agir après application, en empêchant ou en ralentissant la repousse des mousses, lichens et algues. Elle dépend du produit, du dosage, et surtout des conditions d'usage." },
      { h2: "Les fourchettes réalistes", content: "Pour un produit pro bien appliqué : généralement 2 à 5 ans d'efficacité notable, selon le contexte. Au-delà, l'effet diminue progressivement, sans disparaître brutalement." },
      { h2: "Les facteurs qui réduisent la durée", content: "Pluies très abondantes, pans très ombragés, environnement boisé, climat humide en bord de mer ou de fleuve, exposition au nord. Tous ces facteurs accélèrent la repousse." },
      { h2: "Les facteurs qui prolongent", content: "Toiture en pente raide, exposition sud, environnement dégagé, hydrofuge complémentaire, tuiles peu poreuses. Ces conditions favorisent la durée d'efficacité." },
      { h2: "Comment savoir qu'il faut renouveler", content: "Apparition de nouvelles taches sombres, début de mousse côté nord, lichens qui repointent. C'est progressif. Un suivi visuel annuel permet d'anticiper." },
      { h2: "L'apport de l'hydrofuge", content: "Couplé au préventif, un hydrofuge ajoute une barrière physique qui prolonge sensiblement l'efficacité globale. C'est un investissement complémentaire pertinent." },
    ],
    faq: [
      { q: "10 ans, c'est crédible ?", a: "Rarement en pratique. Les promesses très longues sont souvent commerciales. 2 à 5 ans est une fourchette réaliste pour la rémanence." },
      { q: "Faut-il rincer le produit après application ?", a: "Cela dépend du produit. Beaucoup de rémanents modernes ne se rincent pas, ils continuent d'agir avec les pluies." },
      { q: "Peut-on appliquer plusieurs traitements à la suite ?", a: "Pas immédiatement. Un seul passage bien dosé suffit. Renouveler à 3-5 ans selon état." },
      { q: "Le traitement abîme-t-il les plantes du jardin ?", a: "Avec protections et dosage maîtrisé, l'impact est minimisé. C'est un point clé que nous gérons systématiquement." },
    ],
    relatedServices: ["demoussage-toiture-bordeaux"],
    publishedAt: "2026-02-12",
  },
];

export const guideBySlug = (slug: string) => guides.find((g) => g.slug === slug);
export const allGuideSlugs = guides.map((g) => g.slug);
