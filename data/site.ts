// Configuration centrale du site
// TODO: Remplacer les placeholders (téléphone, email, adresse, SIRET) par les vraies valeurs.

export const site = {
  name: "Nettoyage Toiture 33",
  legalName: "Nettoyage Toiture 33",
  description:
    "Entreprise spécialisée dans le nettoyage, démoussage et traitement hydrofuge de toiture à Bordeaux et en Gironde. Devis gratuit, intervention rapide, traitement durable.",
  url: process.env.NEXT_PUBLIC_SITE_URL || "https://nettoyagetoiture33.fr",
  phone: process.env.NEXT_PUBLIC_PHONE || "05 00 00 00 00",
  phoneRaw: process.env.NEXT_PUBLIC_PHONE_RAW || "+33500000000",
  email: process.env.NEXT_PUBLIC_EMAIL || "contact@nettoyagetoiture33.fr",
  // TODO: remplir une vraie adresse pour Google Business Profile et le LocalBusiness schema
  address: {
    street: "À renseigner",
    city: "Bordeaux",
    postalCode: "33000",
    region: "Nouvelle-Aquitaine",
    country: "FR",
    countryName: "France",
  },
  // TODO: remplir si vous avez une fiche GBP active
  geo: {
    latitude: 44.837789,
    longitude: -0.57918,
  },
  // TODO: remplir SIRET réel pour mentions légales
  siret: "À renseigner",
  // Zones desservies
  areaServed: [
    "Bordeaux",
    "Bordeaux Métropole",
    "Gironde",
    "Bassin d'Arcachon",
    "Médoc",
    "Libournais",
    "Sud Gironde",
  ],
  // Réseaux sociaux (TODO si pertinent)
  social: {
    facebook: "",
    instagram: "",
    google: "", // URL de la fiche Google Business Profile une fois créée
    whatsapp: "", // ex: "33600000000" sans + (laisser vide pour cacher le bouton WhatsApp)
  },
  // Indicateurs de réassurance (à brancher quand disponibles)
  reviews: {
    // Source : "google" | "trustpilot" | null. null = on n'affiche rien (zéro fake).
    source: null as "google" | "trustpilot" | null,
    rating: 0,         // ex 4.9 — uniquement si vous avez des vrais avis
    count: 0,          // nombre d'avis réels
    url: "",           // lien vers la fiche d'avis
  },
  yearsActive: 0, // ex 5 — années d'activité (0 = on ne l'affiche pas)
  // Horaires (à adapter)
  hours: [
    { day: "Lundi", open: "08:00", close: "19:00" },
    { day: "Mardi", open: "08:00", close: "19:00" },
    { day: "Mercredi", open: "08:00", close: "19:00" },
    { day: "Jeudi", open: "08:00", close: "19:00" },
    { day: "Vendredi", open: "08:00", close: "19:00" },
    { day: "Samedi", open: "09:00", close: "17:00" },
    { day: "Dimanche", closed: true },
  ],
  // Badges de réassurance
  trustBadges: [
    "Devis gratuit",
    "Intervention Bordeaux & Gironde",
    "Diagnostic toiture offert",
    "Nettoyage adapté à votre toiture",
    "Traitement durable",
    "Sans engagement",
  ],
  defaultOgImage: "/og/default.jpg",
};

export type Site = typeof site;
