// Catalogue des services principaux. Chaque service a son slug, ses mots-clés,
// son contenu de page (sections), et sa FAQ pour générer une page riche et unique.

export type FAQItem = { q: string; a: string };

export type Service = {
  slug: string;
  name: string;
  shortName: string;
  city: "Bordeaux" | "Gironde";
  title: string;
  metaDescription: string;
  h1: string;
  intro: string;
  primaryKeyword: string;
  secondaryKeywords: string[];
  benefits: string[];
  steps?: { title: string; text: string }[];
  sections: { h2: string; content: string }[];
  faq: FAQItem[];
};

export const services: Service[] = [
  {
    slug: "nettoyage-toiture-bordeaux",
    name: "Nettoyage de toiture à Bordeaux",
    shortName: "Nettoyage toiture",
    city: "Bordeaux",
    title: "Nettoyage toiture Bordeaux | Devis gratuit – Nettoyage Toiture 33",
    metaDescription:
      "Nettoyage de toiture à Bordeaux : démoussage, traitement anti-mousse, hydrofuge. Devis gratuit, diagnostic offert, intervention rapide en Gironde.",
    h1: "Nettoyage de toiture à Bordeaux",
    primaryKeyword: "nettoyage toiture Bordeaux",
    secondaryKeywords: [
      "entreprise nettoyage toiture Bordeaux",
      "nettoyage tuiles Bordeaux",
      "nettoyage toiture maison Bordeaux",
      "nettoyage toiture ancienne Bordeaux",
      "devis nettoyage toiture Bordeaux",
    ],
    intro:
      "Le climat océanique de Bordeaux, l'humidité hivernale et la présence d'arbres dans de nombreux quartiers favorisent l'accumulation de mousses, lichens et traces noires sur les toitures. Nous intervenons sur l'ensemble de Bordeaux et de la métropole pour un nettoyage de toiture adapté à votre couverture, avec un diagnostic préalable et un devis gratuit.",
    benefits: [
      "Diagnostic gratuit avant intervention",
      "Méthode adaptée au matériau (tuiles, ardoises, fibrociment)",
      "Démoussage curatif et préventif",
      "Hydrofuge longue durée en option",
      "Protection des abords et descentes EP",
      "Intervention propre, ordonnée, respectueuse de votre habitation",
    ],
    steps: [
      { title: "Diagnostic", text: "Inspection visuelle de la toiture, identification du matériau, état des tuiles, présence de mousse, lichens, fissures." },
      { title: "Protection des abords", text: "Bâchage si besoin, sécurisation des descentes d'eau pluviale et de la végétation environnante." },
      { title: "Nettoyage doux", text: "Nettoyage adapté, basse pression ou brossage selon l'état et le matériau, sans agresser les tuiles." },
      { title: "Traitement anti-mousse", text: "Application d'un fongicide / algicide pour éliminer les spores et limiter la repousse." },
      { title: "Hydrofuge (optionnel)", text: "Application d'un hydrofuge incolore ou coloré pour imperméabiliser et protéger durablement la toiture." },
      { title: "Contrôle final", text: "Vérification du résultat, photos avant/après, conseils d'entretien." },
    ],
    sections: [
      {
        h2: "Pourquoi faire nettoyer sa toiture à Bordeaux",
        content:
          "À Bordeaux, l'humidité ambiante et les écarts de température favorisent le développement de mousses et de lichens sur les toitures. Une toiture encrassée perd progressivement sa capacité à évacuer l'eau, retient l'humidité, et accélère la dégradation des tuiles. Un nettoyage régulier permet de prolonger la durée de vie de la couverture, de prévenir les infiltrations et de retrouver l'aspect d'origine de la maison.",
      },
      {
        h2: "Signes qu'une toiture doit être nettoyée",
        content:
          "Mousses vertes ou noires sur les tuiles, lichens jaunes ou orangés, traces foncées qui s'étalent sur les versants, gouttières qui se bouchent fréquemment, tuiles qui semblent se déliter en surface. Si vous observez un ou plusieurs de ces signes, il est temps de programmer une intervention.",
      },
      {
        h2: "Méthode adaptée au type de couverture",
        content:
          "Tuiles canal, tuiles plates, tuiles mécaniques, ardoises naturelles, ardoises fibrociment : chaque matériau impose sa technique. Les tuiles canal poreuses du bâti ancien bordelais demandent une approche douce et un traitement hydrofuge bien dosé. Les ardoises ne supportent pas la haute pression. Notre méthode est définie après diagnostic, jamais avant.",
      },
      {
        h2: "Nettoyage basse pression vs haute pression",
        content:
          "La haute pression mal maîtrisée peut endommager les tuiles, retirer la couche de surface protectrice et créer des micro-fissures favorisant à terme les infiltrations. Nous privilégions un nettoyage basse pression couplé à un brossage et un traitement biocide, plus respectueux des matériaux et plus durable dans le temps.",
      },
      {
        h2: "Démoussage et traitement préventif",
        content:
          "Le nettoyage seul ne suffit pas : sans traitement, la mousse repousse en quelques mois. Un produit anti-mousse rémanent appliqué après le nettoyage continue d'agir pendant plusieurs années pour limiter la réapparition.",
      },
      {
        h2: "Hydrofuge après nettoyage",
        content:
          "L'hydrofuge est appliqué sur tuile saine, propre et sèche. Il imperméabilise la couche superficielle, fait perler l'eau, limite l'incrustation des salissures et prolonge la durée de vie de la toiture. Il existe en version incolore (effet invisible) ou colorée (ravive la teinte).",
      },
      {
        h2: "Zones couvertes à Bordeaux",
        content:
          "Caudéran, Chartrons, Bastide, Nansouty, Saint-Augustin, Bordeaux Maritime, Saint-Seurin, Bacalan, Belcier, Saint-Genès, Grand Parc, Saint-Pierre, Saint-Michel. Et l'ensemble de Bordeaux Métropole : Mérignac, Pessac, Talence, Bègles, Le Bouscat, Bruges, Cenon, Lormont, Floirac.",
      },
      {
        h2: "Prix et devis",
        content:
          "Le tarif d'un nettoyage de toiture dépend de la surface, de la pente, de l'accessibilité, du matériau, de l'état d'encrassement et du traitement choisi. Nous établissons un devis détaillé après diagnostic gratuit, sans engagement.",
      },
    ],
    faq: [
      { q: "Combien de temps dure un nettoyage de toiture à Bordeaux ?", a: "En moyenne entre une demi-journée et une journée complète selon la surface, l'accès et l'état de la toiture. Le traitement anti-mousse peut être appliqué le même jour, l'hydrofuge nécessite parfois un second passage sur tuile bien sèche." },
      { q: "Le nettoyage haute pression abîme-t-il les tuiles ?", a: "Mal employée, la haute pression peut effectivement endommager les tuiles, surtout les plus anciennes ou poreuses. Nous privilégions un nettoyage basse pression et un brossage adapté au matériau." },
      { q: "À quelle fréquence faut-il nettoyer sa toiture ?", a: "En moyenne tous les 5 à 10 ans, selon l'environnement (arbres à proximité, humidité, exposition). Un traitement préventif tous les 3 à 5 ans peut suffire à maintenir une toiture saine." },
      { q: "Le devis est-il vraiment gratuit ?", a: "Oui, le devis et le diagnostic préalable sont gratuits et sans engagement, à Bordeaux comme dans toute la métropole." },
      { q: "Faut-il faire un hydrofuge après chaque nettoyage ?", a: "Non, ce n'est pas systématique. L'hydrofuge est recommandé sur les tuiles devenues poreuses ou pour prolonger durablement les bénéfices du nettoyage. Notre diagnostic vous indique si c'est pertinent." },
      { q: "Quelle est la meilleure période pour nettoyer sa toiture ?", a: "Le printemps et l'automne sont idéals : températures douces, météo stable, et toiture qui sèche correctement entre les étapes. À Bordeaux, on évite les périodes de fortes pluies et les épisodes de gel." },
      { q: "Intervenez-vous sur les copropriétés et bâtiments collectifs ?", a: "Oui, sur étude. Nous adaptons le matériel et les protections aux contraintes du site (parties communes, accès, riverains)." },
      { q: "Travaillez-vous avec des produits respectueux de l'environnement ?", a: "Nous utilisons des produits homologués pour le traitement de toiture, en respectant les dosages et en protégeant la végétation et les eaux pluviales." },
    ],
  },
  {
    slug: "demoussage-toiture-bordeaux",
    name: "Démoussage de toiture à Bordeaux",
    shortName: "Démoussage toiture",
    city: "Bordeaux",
    title: "Démoussage toiture Bordeaux | Anti-mousse pro – Nettoyage Toiture 33",
    metaDescription:
      "Démoussage de toiture à Bordeaux : élimination des mousses, lichens, traitement anti-mousse rémanent. Devis gratuit, diagnostic offert, traitement durable.",
    h1: "Démoussage de toiture à Bordeaux",
    primaryKeyword: "démoussage toiture Bordeaux",
    secondaryKeywords: [
      "enlever mousse toiture Bordeaux",
      "anti mousse toiture Bordeaux",
      "traitement mousse tuiles Bordeaux",
      "démoussage tuiles Bordeaux",
    ],
    intro:
      "La mousse n'est pas qu'un problème esthétique : elle retient l'eau, accélère le vieillissement des tuiles et bouche les évacuations. Notre démoussage de toiture à Bordeaux combine élimination mécanique des mousses, traitement biocide rémanent et conseils d'entretien adaptés à votre couverture.",
    benefits: [
      "Élimination immédiate des mousses, lichens, algues",
      "Traitement préventif rémanent (plusieurs années)",
      "Méthode douce préservant les tuiles",
      "Diagnostic gratuit, devis sans engagement",
      "Intervention soignée, sans dégât collatéral",
    ],
    sections: [
      { h2: "Pourquoi la mousse est dangereuse pour une toiture", content: "La mousse retient l'humidité contre la tuile, génère des cycles gel-dégel destructeurs, fragilise la couche de surface et finit par boucher les chéneaux. À terme, c'est l'étanchéité de la toiture qui est compromise." },
      { h2: "Traitement curatif", content: "Le traitement curatif consiste à éliminer mécaniquement les mousses installées (brossage, basse pression, raclage doux selon le cas) puis à appliquer un produit qui détruit les spores restantes." },
      { h2: "Traitement préventif", content: "Une fois la toiture propre, l'application d'un anti-mousse rémanent évite la repousse rapide. Sa durée d'efficacité dépend du produit, de l'exposition et de l'environnement (3 à 5 ans en moyenne)." },
      { h2: "Saison idéale pour démousser à Bordeaux", content: "Privilégier le printemps ou l'automne, hors épisodes pluvieux soutenus et hors gel. À Bordeaux, le créneau de mars à mai et de septembre à novembre est généralement optimal." },
      { h2: "Erreurs à éviter", content: "Eau de Javel pure, haute pression abusive, démoussage sans rinçage, démoussage sans traitement préventif, intervention sans diagnostic préalable. Toutes ces approches abîment la toiture ou ne durent que quelques mois." },
    ],
    faq: [
      { q: "Quelle est la différence entre nettoyage et démoussage ?", a: "Le nettoyage retire les salissures de surface. Le démoussage cible spécifiquement les mousses, lichens et algues, avec traitement biocide adapté." },
      { q: "Le démoussage est-il efficace longtemps ?", a: "Avec un traitement préventif rémanent appliqué après le démoussage, l'efficacité s'étale sur plusieurs années (souvent 3 à 5 ans selon l'exposition)." },
      { q: "Peut-on démousser soi-même sa toiture ?", a: "Possible sur surfaces très accessibles, mais le travail en hauteur est risqué et l'usage de produits demande une connaissance des dosages et des règles environnementales. Une intervention pro est plus sûre et plus durable." },
      { q: "Le démoussage abîme-t-il les tuiles ?", a: "Pas si la méthode est adaptée : basse pression, brossage doux, produit homologué. C'est l'inverse qui est vrai : laisser la mousse abîme les tuiles." },
      { q: "Faut-il rincer après application de l'anti-mousse ?", a: "Cela dépend du produit. Les anti-mousses rémanents modernes ne se rincent généralement pas, ils continuent d'agir avec les pluies." },
      { q: "Combien coûte un démoussage à Bordeaux ?", a: "Le tarif dépend de la surface, de l'état et de l'accessibilité. Un devis gratuit est établi après diagnostic." },
    ],
  },
  {
    slug: "traitement-hydrofuge-toiture-bordeaux",
    name: "Traitement hydrofuge de toiture à Bordeaux",
    shortName: "Hydrofuge toiture",
    city: "Bordeaux",
    title: "Hydrofuge toiture Bordeaux | Imperméabilisation pro – Nettoyage Toiture 33",
    metaDescription:
      "Traitement hydrofuge de toiture à Bordeaux : imperméabilisation longue durée, effet perlant, version incolore ou colorée. Devis gratuit, diagnostic offert.",
    h1: "Traitement hydrofuge de toiture à Bordeaux",
    primaryKeyword: "hydrofuge toiture Bordeaux",
    secondaryKeywords: [
      "traitement toiture Bordeaux",
      "imperméabilisation toiture Bordeaux",
      "hydrofuge tuiles Bordeaux",
      "hydrofuge coloré Bordeaux",
    ],
    intro:
      "L'hydrofuge est un traitement qui s'applique sur une toiture propre et saine pour imperméabiliser la couche superficielle des tuiles. Il limite l'absorption d'eau, freine la repousse des mousses et prolonge la durée de vie de la couverture. Nous proposons des hydrofuges incolores ou colorés à Bordeaux et en Gironde.",
    benefits: [
      "Imperméabilisation longue durée (jusqu'à 10 ans selon produit)",
      "Effet perlant, l'eau ruisselle au lieu de s'infiltrer",
      "Limite l'incrustation des salissures et la repousse de la mousse",
      "Disponible en finition incolore ou colorée (ravive la teinte)",
      "Application après nettoyage et démoussage complets",
    ],
    sections: [
      { h2: "Le rôle de l'hydrofuge", content: "L'hydrofuge pénètre dans les premiers millimètres de la tuile et crée une barrière imperméable. L'eau de pluie ne s'infiltre plus dans le matériau, elle ruisselle et s'évacue vers les gouttières. Résultat : moins d'humidité retenue, moins de mousse, moins de risques de fissuration au gel." },
      { h2: "Quand appliquer un hydrofuge", content: "Sur tuile propre, sèche et saine, après un nettoyage et un traitement anti-mousse complets. Sur les tuiles devenues poreuses avec le temps, l'hydrofuge est particulièrement pertinent. À l'inverse, il ne corrige pas une tuile fissurée ou cassée." },
      { h2: "Hydrofuge incolore vs coloré", content: "L'incolore est invisible et conserve la teinte naturelle de la tuile. Le coloré ravive ou modifie la teinte (terre cuite, ardoise, brun) et apporte un effet visuel marqué. Les deux protègent identiquement, le choix est esthétique." },
      { h2: "Bénéfices à long terme", content: "Tuiles plus saines, moins d'entretien, durée de vie de la toiture allongée, esthétique préservée. C'est un investissement qui se rentabilise en évitant des interventions de réparation prématurées." },
      { h2: "Limites de l'hydrofuge", content: "L'hydrofuge n'est pas une étanchéité de toiture, ne remplace pas la pose d'un sous-toit, ne corrige pas une mauvaise pose ou des tuiles cassées. Il agit en surface et complète un travail de couverture sain." },
    ],
    faq: [
      { q: "Combien de temps dure un hydrofuge ?", a: "Selon le produit et l'exposition, entre 5 et 10 ans en moyenne. Un contrôle visuel tous les 2-3 ans permet de surveiller l'effet perlant." },
      { q: "Hydrofuge ou peinture toiture, que choisir ?", a: "Ce sont deux choses différentes. L'hydrofuge imperméabilise sans former de film épais. La peinture forme un film qui peut se décoller. L'hydrofuge est généralement plus pérenne et plus respectueux des tuiles." },
      { q: "Peut-on appliquer l'hydrofuge sur toiture humide ?", a: "Non, la tuile doit être propre et bien sèche pour permettre une bonne pénétration du produit." },
      { q: "L'hydrofuge évite-t-il la mousse à 100 % ?", a: "Il limite fortement l'incrustation et la repousse, mais ne remplace pas un traitement anti-mousse rémanent. Les deux sont complémentaires." },
      { q: "Combien coûte un hydrofuge de toiture à Bordeaux ?", a: "Le prix dépend de la surface, du type de produit (incolore/coloré) et de la couverture. Devis gratuit après diagnostic." },
    ],
  },
  {
    slug: "nettoyage-toiture-gironde",
    name: "Nettoyage de toiture en Gironde",
    shortName: "Nettoyage toiture Gironde",
    city: "Gironde",
    title: "Nettoyage toiture Gironde | Démoussage & hydrofuge – Nettoyage Toiture 33",
    metaDescription:
      "Nettoyage de toiture en Gironde : Bordeaux Métropole, Bassin d'Arcachon, Médoc, Libournais, Sud Gironde. Démoussage, hydrofuge, devis gratuit.",
    h1: "Nettoyage de toiture en Gironde",
    primaryKeyword: "nettoyage toiture Gironde",
    secondaryKeywords: [
      "entreprise nettoyage toiture Gironde",
      "démoussage toiture Gironde",
      "nettoyage toiture 33",
    ],
    intro:
      "La Gironde présente une grande diversité de bâtis : maisons girondines en pierre, constructions néo-aquitaines, pavillons modernes, propriétés viticoles, maisons de bord de bassin. Nous adaptons notre méthode à chaque contexte, de Bordeaux Métropole au littoral en passant par le Libournais et le Médoc.",
    benefits: [
      "Couverture complète : Métropole, Bassin, Médoc, Libournais, Sud Gironde",
      "Méthode adaptée à chaque type de toiture et chaque climat local",
      "Diagnostic gratuit sur place",
      "Devis détaillé sans engagement",
      "Intervention rapide selon disponibilités",
    ],
    sections: [
      { h2: "Spécificités du climat girondin", content: "Climat océanique tempéré, hygrométrie élevée toute l'année, pluies réparties, exposition aux vents d'ouest. Côté Bassin et littoral, ajoutez la salinité de l'air. Tous ces facteurs accélèrent l'encrassement biologique des toitures." },
      { h2: "Zones d'intervention", content: "Bordeaux et toute la métropole, Bassin d'Arcachon (Arcachon, La Teste, Gujan, Andernos, Lacanau côté océan), Libournais (Libourne, Saint-Émilion), Médoc, Sud Gironde (Langon, Bazas), Blayais." },
      { h2: "Types de toitures rencontrés en Gironde", content: "Tuiles canal en bâti ancien, tuiles mécaniques sur pavillons, ardoises sur certaines bâtisses bourgeoises, fibrociment sur dépendances et bâtiments agricoles, toitures plates en zones modernes. Chaque cas demande une méthode adaptée." },
      { h2: "Pourquoi faire appel à une entreprise locale", content: "Connaissance fine du bâti girondin, du climat, des problématiques récurrentes par zone. Réactivité, déplacement court, suivi possible dans le temps." },
    ],
    faq: [
      { q: "Intervenez-vous dans tout le département de la Gironde ?", a: "Oui, sur l'ensemble du 33. Les conditions de déplacement et délais peuvent varier selon la distance ; tout est précisé dans le devis." },
      { q: "Les toitures du Bassin demandent-elles un traitement spécifique ?", a: "L'air salin et l'humidité élevée du Bassin accélèrent le développement des mousses et lichens. Un traitement préventif et un hydrofuge sont souvent particulièrement pertinents." },
      { q: "Quels sont les délais d'intervention en Gironde ?", a: "Variables selon la saison et la zone. En général, premier rendez-vous diagnostic sous quelques jours, intervention selon météo et planning." },
      { q: "Travaillez-vous avec les particuliers et les professionnels ?", a: "Oui : maisons individuelles, copropriétés sur étude, propriétés viticoles, bâtiments agricoles, locaux professionnels." },
    ],
  },
  {
    slug: "prix-nettoyage-toiture-bordeaux",
    name: "Prix nettoyage toiture Bordeaux",
    shortName: "Prix",
    city: "Bordeaux",
    title: "Prix nettoyage toiture Bordeaux | Tarifs & devis – Nettoyage Toiture 33",
    metaDescription:
      "Prix nettoyage toiture Bordeaux : facteurs tarifaires, fourchettes indicatives, devis gratuit. Démoussage, hydrofuge, nettoyage complet.",
    h1: "Prix d'un nettoyage de toiture à Bordeaux",
    primaryKeyword: "prix nettoyage toiture Bordeaux",
    secondaryKeywords: [
      "tarif démoussage toiture Bordeaux",
      "combien coûte nettoyage toiture Bordeaux",
      "tarif nettoyage toiture",
    ],
    intro:
      "Le prix d'un nettoyage de toiture à Bordeaux dépend de plusieurs facteurs concrets. Nous expliquons ici les éléments qui font varier le tarif pour vous aider à comprendre votre devis. Seul un diagnostic sur place permet de chiffrer précisément.",
    benefits: [
      "Devis 100 % gratuit, sans engagement",
      "Tarification transparente, détaillée par poste",
      "Pas de frais cachés",
      "Diagnostic préalable inclus",
    ],
    sections: [
      { h2: "Facteurs qui influencent le prix", content: "La surface en m² au sol et en m² de pan, la pente de la toiture, l'accessibilité (échafaudage, nacelle, échelle de toit), le matériau de couverture, l'état général (tuiles abîmées, présence de mousse épaisse), les traitements choisis (anti-mousse, hydrofuge), l'évacuation des déchets végétaux." },
      { h2: "Pourquoi le prix varie autant", content: "Une toiture de 80 m² avec accès facile et peu de mousse n'a rien à voir, en termes de temps et de produits, avec une toiture de 200 m² très encrassée et difficile d'accès. C'est pour cela qu'aucune entreprise sérieuse ne donne un prix au m² fixe par téléphone sans diagnostic." },
      { h2: "Nettoyage simple vs traitement complet", content: "Nettoyage seul : suppression des salissures et mousses. Nettoyage + démoussage rémanent : ajoute un anti-mousse longue durée. Pack complet (nettoyage + démoussage + hydrofuge) : protège durablement et prolonge la durée de vie de la toiture. Le coût augmente, mais aussi la valeur sur la durée." },
      { h2: "Fourchettes indicatives", content: "À titre purement indicatif et sans engagement, un nettoyage avec démoussage rémanent se situe couramment dans une fourchette large de quelques centaines à quelques milliers d'euros selon les paramètres. L'ajout d'un hydrofuge augmente significativement le coût. Seul le devis sur place donne le prix exact." },
      { h2: "Comment obtenir un devis fiable", content: "Demandez un diagnostic gratuit sur place. Nous mesurons, photographions, identifions le matériau et l'état réel, puis nous établissons un devis détaillé poste par poste. Vous décidez ensuite, sans engagement." },
    ],
    faq: [
      { q: "Pouvez-vous me donner un prix au m² par téléphone ?", a: "Pas de manière fiable. Trop de paramètres entrent en jeu (pente, accès, état, matériau). Un diagnostic gratuit sur place vous donne un prix juste, sans surprise." },
      { q: "Le devis est-il payant ?", a: "Non, le devis et le diagnostic sont gratuits et sans engagement à Bordeaux et en Gironde." },
      { q: "Faut-il prévoir des frais en plus ?", a: "Tout est précisé dans le devis détaillé : main d'œuvre, produits, location éventuelle de matériel d'accès, évacuation des déchets. Pas de frais cachés." },
      { q: "Est-ce que je peux financer un nettoyage de toiture ?", a: "Pour des montants importants ou un pack complet, certaines solutions de paiement échelonné peuvent être étudiées. À voir au cas par cas." },
      { q: "Y a-t-il des aides pour le nettoyage de toiture ?", a: "Le nettoyage seul n'ouvre pas droit à des aides, contrairement à certains travaux d'isolation. Toutefois, un entretien régulier évite des travaux lourds plus coûteux." },
    ],
  },
  {
    slug: "devis-nettoyage-toiture-bordeaux",
    name: "Devis nettoyage toiture Bordeaux",
    shortName: "Devis",
    city: "Bordeaux",
    title: "Devis nettoyage toiture Bordeaux | Gratuit & rapide – Nettoyage Toiture 33",
    metaDescription:
      "Devis nettoyage toiture Bordeaux : gratuit, rapide, sans engagement. Diagnostic offert, intervention en Gironde, démoussage et hydrofuge.",
    h1: "Devis nettoyage toiture à Bordeaux",
    primaryKeyword: "devis nettoyage toiture Bordeaux",
    secondaryKeywords: [
      "devis démoussage toiture Bordeaux",
      "demande devis toiture Bordeaux",
      "estimation nettoyage toiture Bordeaux",
    ],
    intro:
      "Demandez votre devis gratuit en quelques minutes. Nous vous rappelons rapidement, fixons un rendez-vous diagnostic, puis vous remettons un devis détaillé sans engagement. Pas de pression commerciale, pas de frais cachés.",
    benefits: [
      "100 % gratuit, sans engagement",
      "Réponse rapide",
      "Diagnostic sur place inclus",
      "Devis détaillé poste par poste",
      "Conseil sur la méthode et les traitements adaptés",
    ],
    sections: [
      { h2: "Comment se passe la demande de devis", content: "Vous remplissez le formulaire ou nous appelez directement. Nous échangeons quelques minutes pour comprendre votre besoin. Nous fixons un rendez-vous sur place pour le diagnostic. Nous vous envoyons un devis écrit, détaillé, sous quelques jours." },
      { h2: "Ce que contient le devis", content: "Surface estimée, matériau, état constaté, méthode proposée, traitements inclus, planning prévisionnel, conditions, prix global et détails par poste. Un document clair, lisible, comparable." },
      { h2: "Pourquoi un diagnostic sur place", content: "Sans monter sur la toiture ou sans visualiser de près, impossible de mesurer précisément, d'identifier l'état réel des tuiles, de repérer une fissure ou un point d'eau. Le diagnostic est le seul moyen d'éviter les mauvaises surprises." },
      { h2: "Pas d'engagement", content: "Notre devis est valable sans aucune obligation de votre part. Vous comparez, vous réfléchissez, vous décidez. Nous restons disponibles pour toute question." },
    ],
    faq: [
      { q: "Le devis est-il vraiment gratuit ?", a: "Oui, le devis et le diagnostic sont entièrement gratuits, à Bordeaux et en Gironde." },
      { q: "Sous quel délai ai-je le devis ?", a: "Variable selon la saison et la zone. En général, sous quelques jours après le rendez-vous diagnostic." },
      { q: "Suis-je engagé en signant le devis ?", a: "Non, pas tant que vous ne nous donnez pas l'accord pour démarrer les travaux. Le devis seul ne vous engage pas." },
      { q: "Combien de devis devrais-je comparer ?", a: "Comparer 2 à 3 devis est sain. Vérifiez bien les prestations incluses, pas seulement le prix global." },
    ],
  },
];

export const servicePagesSlugs = services.map((s) => s.slug);

export const getService = (slug: string) =>
  services.find((s) => s.slug === slug);
