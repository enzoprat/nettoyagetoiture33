// FAQ générale du site (page /faq dédiée).

export type FAQItem = { q: string; a: string };

export const generalFaq: FAQItem[] = [
  { q: "Vous intervenez où exactement ?", a: "Bordeaux, toute la métropole bordelaise et la Gironde. Au-delà sur étude, notamment Bassin d'Arcachon, Médoc, Libournais, Sud Gironde et Blayais." },
  { q: "Le devis est-il vraiment gratuit ?", a: "Oui, devis et diagnostic sur place sont totalement gratuits, sans engagement de votre part." },
  { q: "Quelle méthode de nettoyage utilisez-vous ?", a: "Une méthode douce adaptée au matériau, basée sur le brossage et la basse pression. Nous évitons la haute pression abusive qui peut abîmer les tuiles." },
  { q: "Combien de temps dure une intervention ?", a: "De quelques heures à plusieurs jours selon la surface, l'état et les traitements choisis. Une journée typique pour un pavillon classique." },
  { q: "Quelle est la meilleure saison pour faire nettoyer sa toiture ?", a: "Printemps et automne en général. À Bordeaux, on évite le gros de l'été caniculaire et l'hiver très pluvieux." },
  { q: "Le traitement anti-mousse dure combien de temps ?", a: "Selon le produit et l'environnement, généralement 2 à 5 ans d'efficacité notable." },
  { q: "Hydrofuge ou pas hydrofuge ?", a: "Cela dépend de l'état des tuiles. Sur tuile saine, pas urgent. Sur tuile devenue poreuse, c'est très pertinent. Le diagnostic guide le choix." },
  { q: "Vous travaillez avec des produits respectueux de l'environnement ?", a: "Nous utilisons des produits homologués pour le traitement de toiture, en respectant les dosages et en protégeant la végétation et les eaux pluviales." },
  { q: "Y a-t-il une garantie ?", a: "Les produits ont des durées d'efficacité indicatives. Nous vous expliquons clairement à quoi vous attendre, sans promesse irréaliste." },
  { q: "Comment vous contacter rapidement ?", a: "Par téléphone ou via le formulaire de devis sur le site. Réponse rapide en journée, sous quelques jours pour la visite diagnostic." },
];
