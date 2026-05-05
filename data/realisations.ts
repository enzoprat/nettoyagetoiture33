// Réalisations — vraies photos de chantiers réalisés.
// Les attributions ville/photo sont indicatives : à confirmer/ajuster avec le client final.
// Les photos sont stockées dans /public/photos/realisations/

export type Realisation = {
  slug: string;
  title: string;
  metaDescription: string;
  h1: string;
  citySlug: string;
  serviceSlug: string;
  problem: string;
  diagnostic: string;
  method: string;
  result: string;
  delay: string;
  zone: string;
  photoBefore: string;
  photoAfter: string;
  photoAlt: string;
  // Si la localisation exacte de la photo n'est pas confirmée
  locationIndicative?: boolean;
};

export const realisations: Realisation[] = [
  {
    slug: "nettoyage-toiture-bordeaux-cauderan",
    title: "Nettoyage toiture Bordeaux Caudéran — chantier réalisé",
    metaDescription:
      "Chantier réel à Bordeaux Caudéran : nettoyage et démoussage d'une toiture en tuile canal. Méthode douce, traitement rémanent. Photos avant / après.",
    h1: "Nettoyage de toiture à Bordeaux Caudéran",
    citySlug: "bordeaux",
    serviceSlug: "nettoyage-toiture-bordeaux",
    problem:
      "Toiture en tuile canal terre cuite fortement encrassée par les mousses et lichens. Versants noircis, accumulation visible sur les arêtes et autour de la souche de cheminée.",
    diagnostic:
      "Tuiles canal en bon état général malgré l'encrassement biologique avancé. Pas de tuile cassée majeure, présence de lichens jaunes en arêtes. Bon support pour un nettoyage doux suivi d'un traitement rémanent.",
    method:
      "Brossage manuel et basse pression adaptés à la tuile canal, application d'un anti-mousse rémanent à effet prolongé sur l'ensemble de la toiture, contrôle des points sensibles autour de la souche.",
    result:
      "Toiture éclaircie de manière uniforme, retour de la teinte naturelle terre cuite des tuiles, élimination des mousses et lichens. Effet visuel marqué et durable.",
    delay: "1 journée",
    zone: "Bordeaux Caudéran",
    photoBefore: "/photos/realisations/before-1.jpg",
    photoAfter: "/photos/realisations/after-1.jpg",
    photoAlt: "Nettoyage toiture tuile canal — Bordeaux Caudéran",
    locationIndicative: true,
  },
  {
    slug: "demoussage-toiture-merignac",
    title: "Démoussage toiture Mérignac — chantier réalisé",
    metaDescription:
      "Chantier réel à Mérignac : démoussage d'une toiture en tuile canal. Pavillon résidentiel, traitement rémanent. Photos avant / après.",
    h1: "Démoussage de toiture à Mérignac",
    citySlug: "merignac",
    serviceSlug: "demoussage-toiture-bordeaux",
    problem:
      "Toiture en tuile canal d'une propriété pavillonnaire mérignacaise, présence importante de mousses et lichens, versants noircis sur les pans peu exposés au soleil.",
    diagnostic:
      "Tuiles canal en place, encrassement biologique avancé typique des secteurs arborés de Mérignac. Pas de défaut structurel observé.",
    method:
      "Brossage doux, basse pression ciblée, application d'un anti-mousse rémanent à effet prolongé. Conseils d'entretien transmis pour limiter la repousse.",
    result:
      "Toiture nettoyée, pans visiblement éclaircis, traitement rémanent en place pour limiter le retour. Aucun dégât collatéral sur les tuiles ou la végétation environnante.",
    delay: "1 journée",
    zone: "Mérignac",
    photoBefore: "/photos/realisations/before-2.jpg",
    photoAfter: "/photos/realisations/after-2.jpg",
    photoAlt: "Démoussage toiture tuile canal — Mérignac",
    locationIndicative: true,
  },
  {
    slug: "traitement-hydrofuge-pessac",
    title: "Traitement hydrofuge toiture Pessac — chantier réalisé",
    metaDescription:
      "Chantier réel à Pessac : nettoyage et traitement hydrofuge sur toiture pavillonnaire. Effet perlant, protection longue durée. Photos avant / après.",
    h1: "Hydrofuge de toiture à Pessac",
    citySlug: "pessac",
    serviceSlug: "traitement-hydrofuge-toiture-bordeaux",
    problem:
      "Toiture en tuile canal devenue légèrement poreuse avec le temps. Mousse récurrente malgré des nettoyages précédents, tuiles assombries.",
    diagnostic:
      "Tuiles encore exploitables mais surface usée. Bonne candidate pour un nettoyage complet suivi d'un hydrofuge incolore visant à imperméabiliser et stabiliser durablement.",
    method:
      "Nettoyage doux préalable, séchage complet, application d'un hydrofuge incolore en deux passes, contrôle final de l'effet perlant.",
    result:
      "Effet perlant immédiat, toiture protégée pour plusieurs années, esthétique préservée grâce à la version incolore. Mousse éliminée durablement.",
    delay: "2 jours (incluant temps de séchage)",
    zone: "Pessac",
    photoBefore: "/photos/realisations/before-3.jpg",
    photoAfter: "/photos/realisations/after-3.jpg",
    photoAlt: "Traitement hydrofuge toiture — Pessac",
    locationIndicative: true,
  },
  {
    slug: "nettoyage-toiture-talence",
    title: "Nettoyage toiture Talence — chantier réalisé",
    metaDescription:
      "Chantier réel à Talence : nettoyage d'une toiture en tuile canal sur maison de ville. Méthode douce, gestion mitoyenneté. Photos avant / après.",
    h1: "Nettoyage de toiture à Talence",
    citySlug: "talence",
    serviceSlug: "nettoyage-toiture-bordeaux",
    problem:
      "Toiture en tuile canal d'une maison talencéenne, mousses et lichens présents, accès limité par mitoyenneté.",
    diagnostic:
      "Tuiles canal en bon état, encrassement modéré à fort sur les versants ombragés. Travail à organiser avec sécurisation et protections voisines.",
    method:
      "Sécurisation préalable, protections façades voisines, brossage manuel, basse pression, traitement biocide rémanent.",
    result:
      "Toiture propre, esthétique du bâti restaurée, intervention sans incident sur les voisins immédiats.",
    delay: "1/2 journée",
    zone: "Talence",
    photoBefore: "/photos/realisations/before-4.jpg",
    photoAfter: "/photos/realisations/after-4.jpg",
    photoAlt: "Nettoyage toiture tuile canal — Talence",
    locationIndicative: true,
  },
  {
    slug: "demoussage-toiture-begles",
    title: "Démoussage toiture Bègles — chantier réalisé",
    metaDescription:
      "Chantier réel à Bègles : démoussage d'une échoppe en tuile canal ancienne. Méthode douce respectueuse du bâti. Photos avant / après.",
    h1: "Démoussage de toiture à Bègles",
    citySlug: "begles",
    serviceSlug: "demoussage-toiture-bordeaux",
    problem:
      "Échoppe ancienne en tuile canal, mousses et lichens marqués côté nord, contexte humide en proximité Garonne.",
    diagnostic:
      "Tuiles canal anciennes, fragiles à manipuler. Bon état général mais sensibilité à toute méthode trop agressive. Hydrofuge envisageable en suite éventuelle.",
    method:
      "Méthode très douce sans haute pression, brossage manuel, anti-mousse rémanent adapté au bâti ancien.",
    result:
      "Toiture nettoyée, caractère du bâti respecté, traitement rémanent en place. Devis hydrofuge incolore proposé pour une intervention complémentaire.",
    delay: "1/2 à 1 journée",
    zone: "Bègles",
    photoBefore: "/photos/realisations/before-5.jpg",
    photoAfter: "/photos/realisations/after-5.jpg",
    photoAlt: "Démoussage tuile canal échoppe ancienne — Bègles",
    locationIndicative: true,
  },
  {
    slug: "nettoyage-toiture-le-bouscat",
    title: "Nettoyage toiture Le Bouscat — chantier réalisé",
    metaDescription:
      "Chantier réel au Bouscat : nettoyage de toiture sur maison bourgeoise en tuile canal. Bâti ancien, méthode soignée. Photos avant / après.",
    h1: "Nettoyage de toiture au Bouscat",
    citySlug: "le-bouscat",
    serviceSlug: "nettoyage-toiture-bordeaux",
    problem:
      "Maison bourgeoise du Bouscat avec toiture en tuile canal patinée par le temps, présence de mousses et de salissures urbaines.",
    diagnostic:
      "Tuiles anciennes en bon état général, encrassement biologique et minéral combinés (pollution urbaine). Méthode douce impérative.",
    method:
      "Brossage manuel précis, basse pression, traitement biocide rémanent. Protections renforcées des façades et abords.",
    result:
      "Toiture nettoyée uniformément, retour de la teinte d'origine, patrimoine préservé.",
    delay: "1 journée",
    zone: "Le Bouscat",
    photoBefore: "/photos/realisations/before-6.jpg",
    photoAfter: "/photos/realisations/after-6.jpg",
    photoAlt: "Nettoyage toiture maison bourgeoise — Le Bouscat",
    locationIndicative: true,
  },
  {
    slug: "demoussage-toiture-gradignan",
    title: "Démoussage toiture Gradignan — chantier réalisé",
    metaDescription:
      "Chantier réel à Gradignan : démoussage d'une toiture pavillonnaire en environnement arboré. Traitement rémanent. Photos avant / après.",
    h1: "Démoussage de toiture à Gradignan",
    citySlug: "gradignan",
    serviceSlug: "demoussage-toiture-bordeaux",
    problem:
      "Pavillon gradignanais entouré d'arbres matures, mousse épaisse côté nord, début de lichens sur les arêtes.",
    diagnostic:
      "Tuiles en état correct, encrassement biologique typique des environnements ombragés et humides. Préventif rémanent fortement recommandé.",
    method:
      "Brossage doux, basse pression, anti-mousse rémanent puissant. Recommandation d'élagage transmise pour réduire l'ombre permanente.",
    result:
      "Mousse éliminée, toiture éclaircie, traitement préventif en place pour limiter durablement la repousse.",
    delay: "1 journée",
    zone: "Gradignan",
    photoBefore: "/photos/realisations/before-7.jpg",
    photoAfter: "/photos/realisations/after-7.jpg",
    photoAlt: "Démoussage toiture pavillon arboré — Gradignan",
    locationIndicative: true,
  },
  {
    slug: "nettoyage-toiture-villenave-dornon",
    title: "Nettoyage toiture Villenave-d'Ornon — chantier réalisé",
    metaDescription:
      "Chantier réel à Villenave-d'Ornon : nettoyage et démoussage de toiture pavillonnaire. Méthode douce, traitement durable. Photos avant / après.",
    h1: "Nettoyage de toiture à Villenave-d'Ornon",
    citySlug: "villenave-dornon",
    serviceSlug: "nettoyage-toiture-bordeaux",
    problem:
      "Pavillon familial à Villenave-d'Ornon avec toiture marquée par les mousses et un encrassement diffus sur l'ensemble des versants.",
    diagnostic:
      "Tuiles en état correct, encrassement classique de pavillon de deuxième couronne. Bon support pour un nettoyage complet et un traitement préventif rémanent.",
    method:
      "Nettoyage basse pression, brossage doux, application d'un anti-mousse rémanent sur l'ensemble de la toiture, conseils d'entretien.",
    result:
      "Toiture éclaircie, traitement rémanent en place, esthétique nettement améliorée et résultat stable dans le temps.",
    delay: "1 journée",
    zone: "Villenave-d'Ornon",
    photoBefore: "/photos/realisations/before-8.jpg",
    photoAfter: "/photos/realisations/after-8.jpg",
    photoAlt: "Nettoyage toiture pavillon — Villenave-d'Ornon",
    locationIndicative: true,
  },
];

export const realisationBySlug = (slug: string) =>
  realisations.find((r) => r.slug === slug);
export const allRealisationSlugs = realisations.map((r) => r.slug);

// Helpers utiles ailleurs
export const getRealisationsByCity = (citySlug: string) =>
  realisations.filter((r) => r.citySlug === citySlug);
export const getRealisationsByService = (serviceSlug: string) =>
  realisations.filter((r) => r.serviceSlug === serviceSlug);
