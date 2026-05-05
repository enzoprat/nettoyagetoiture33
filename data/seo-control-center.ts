// SEO CONTROL CENTER
// Source de vérité pour toutes les URLs publiées : mot-clé principal, intentions,
// priorités, type de page, schemas utilisés, statut, et recommandations de maillage.
//
// Objectif : centraliser la stratégie SEO pour piloter la roadmap, mesurer la couverture,
// et éviter le contenu pauvre en gardant un seul endroit où l'on voit tout.

import { services } from "./services";
import { cities, cityPath } from "./cities";
import { guides } from "./guides";
import { problems } from "./problems";
import { realisations } from "./realisations";

export type PageType =
  | "home"
  | "service"
  | "city"
  | "guide"
  | "problem"
  | "realisation"
  | "conversion"
  | "legal"
  | "support";

export type SeoStatus =
  | "to-publish"
  | "published"
  | "to-index"
  | "to-optimize";

export type SeoEntry = {
  url: string;
  pageType: PageType;
  priority: 1 | 2 | 3; // 1 = max, 3 = secondaire
  primaryKeyword: string;
  secondaryKeywords: string[];
  intent: "informationnelle" | "transactionnelle" | "navigationnelle" | "commerciale";
  title: string;
  metaDescription: string;
  h1: string;
  schemas: string[]; // ex: ["LocalBusiness", "FAQPage", "BreadcrumbList"]
  // Recommandations de maillage
  internalLinksIn: string[]; // pages qui doivent pointer vers celle-ci
  internalLinksOut: string[]; // pages que celle-ci doit linker
  status: SeoStatus;
  notes?: string;
};

// --- Pages fixes ---
const homeEntry: SeoEntry = {
  url: "/",
  pageType: "home",
  priority: 1,
  primaryKeyword: "nettoyage toiture Bordeaux",
  secondaryKeywords: [
    "démoussage toiture Bordeaux",
    "hydrofuge toiture Bordeaux",
    "nettoyage toiture Gironde",
    "entreprise nettoyage toiture Bordeaux",
  ],
  intent: "transactionnelle",
  title: "Nettoyage Toiture 33 | Démoussage & hydrofuge à Bordeaux et en Gironde",
  metaDescription:
    "Nettoyage de toiture, démoussage et traitement hydrofuge à Bordeaux et en Gironde. Devis gratuit, diagnostic offert, intervention rapide. Méthode douce et durable.",
  h1: "Nettoyage de toiture à Bordeaux et en Gironde",
  schemas: ["Organization", "LocalBusiness", "WebSite", "FAQPage"],
  internalLinksIn: [],
  internalLinksOut: [
    "/nettoyage-toiture-bordeaux",
    "/demoussage-toiture-bordeaux",
    "/traitement-hydrofuge-toiture-bordeaux",
    "/prix-nettoyage-toiture-bordeaux",
    "/devis-nettoyage-toiture-bordeaux",
    "/nettoyage-toiture-gironde",
    "/realisations",
    "/faq",
    "/contact",
  ],
  status: "to-publish",
  notes: "Page la plus stratégique. Doit refléter le ciblage local et concentrer la conversion.",
};

const conversionPages: SeoEntry[] = [
  {
    url: "/contact",
    pageType: "conversion",
    priority: 1,
    primaryKeyword: "contact nettoyage toiture Bordeaux",
    secondaryKeywords: ["contacter entreprise toiture Bordeaux"],
    intent: "transactionnelle",
    title: "Contact – Nettoyage Toiture 33 | Devis gratuit Bordeaux & Gironde",
    metaDescription: "Contactez Nettoyage Toiture 33 pour un devis gratuit à Bordeaux ou en Gironde. Téléphone, formulaire, réponse rapide.",
    h1: "Contact",
    schemas: ["LocalBusiness", "BreadcrumbList"],
    internalLinksIn: ["/", "/nettoyage-toiture-bordeaux", "/demoussage-toiture-bordeaux", "/traitement-hydrofuge-toiture-bordeaux"],
    internalLinksOut: ["/devis-nettoyage-toiture-bordeaux"],
    status: "to-publish",
  },
  {
    url: "/faq",
    pageType: "support",
    priority: 2,
    primaryKeyword: "FAQ nettoyage toiture Bordeaux",
    secondaryKeywords: ["questions toiture", "questions démoussage"],
    intent: "informationnelle",
    title: "FAQ — Nettoyage de toiture | Nettoyage Toiture 33",
    metaDescription: "Questions fréquentes sur le nettoyage, le démoussage et l'hydrofuge de toiture à Bordeaux et en Gironde.",
    h1: "Questions fréquentes",
    schemas: ["FAQPage", "BreadcrumbList"],
    internalLinksIn: ["/", "/nettoyage-toiture-bordeaux"],
    internalLinksOut: ["/contact", "/devis-nettoyage-toiture-bordeaux"],
    status: "to-publish",
  },
  {
    url: "/realisations",
    pageType: "realisation",
    priority: 2,
    primaryKeyword: "réalisations nettoyage toiture Bordeaux",
    secondaryKeywords: ["chantiers nettoyage toiture", "exemples démoussage"],
    intent: "informationnelle",
    title: "Réalisations — Nettoyage de toiture | Nettoyage Toiture 33",
    metaDescription: "Chantiers de nettoyage, démoussage et hydrofuge de toiture réalisés à Bordeaux et en Gironde. Photos avant/après.",
    h1: "Nos réalisations",
    schemas: ["BreadcrumbList"],
    internalLinksIn: ["/"],
    internalLinksOut: realisations.map((r) => `/realisations/${r.slug}`),
    status: "to-publish",
  },
  {
    url: "/mentions-legales",
    pageType: "legal",
    priority: 3,
    primaryKeyword: "mentions légales Nettoyage Toiture 33",
    secondaryKeywords: [],
    intent: "navigationnelle",
    title: "Mentions légales | Nettoyage Toiture 33",
    metaDescription: "Mentions légales de Nettoyage Toiture 33.",
    h1: "Mentions légales",
    schemas: ["BreadcrumbList"],
    internalLinksIn: ["/"],
    internalLinksOut: [],
    status: "to-publish",
  },
  {
    url: "/politique-confidentialite",
    pageType: "legal",
    priority: 3,
    primaryKeyword: "politique de confidentialité Nettoyage Toiture 33",
    secondaryKeywords: [],
    intent: "navigationnelle",
    title: "Politique de confidentialité | Nettoyage Toiture 33",
    metaDescription: "Politique de confidentialité et traitement des données personnelles — Nettoyage Toiture 33.",
    h1: "Politique de confidentialité",
    schemas: ["BreadcrumbList"],
    internalLinksIn: ["/"],
    internalLinksOut: [],
    status: "to-publish",
  },
];

// --- Services ---
const serviceEntries: SeoEntry[] = services.map((s) => ({
  url: `/${s.slug}`,
  pageType: "service" as const,
  priority: s.slug === "nettoyage-toiture-bordeaux" ? 1 : 1,
  primaryKeyword: s.primaryKeyword,
  secondaryKeywords: s.secondaryKeywords,
  intent: s.slug.includes("devis") ? "transactionnelle" : "commerciale",
  title: s.title,
  metaDescription: s.metaDescription,
  h1: s.h1,
  schemas: ["Service", "FAQPage", "BreadcrumbList", "LocalBusiness"],
  internalLinksIn: ["/", ...services.filter((o) => o.slug !== s.slug).map((o) => `/${o.slug}`)],
  internalLinksOut: [
    "/devis-nettoyage-toiture-bordeaux",
    "/contact",
    "/realisations",
    ...cities.slice(0, 6).map((c) => cityPath(c.slug)),
  ],
  status: "to-publish",
  notes: s.slug === "nettoyage-toiture-bordeaux" ? "Page service la plus puissante : maximum de soin et de profondeur." : undefined,
}));

// --- Cities ---
const cityEntries: SeoEntry[] = cities.map((c) => ({
  url: cityPath(c.slug),
  pageType: "city" as const,
  priority: c.zone === "Bordeaux Métropole" ? 1 : 2,
  primaryKeyword: `nettoyage toiture ${c.name}`,
  secondaryKeywords: [
    `démoussage toiture ${c.name}`,
    `entreprise nettoyage toiture ${c.name}`,
    `hydrofuge toiture ${c.name}`,
  ],
  intent: "commerciale",
  title: `Nettoyage toiture ${c.name} | Démoussage & devis gratuit`,
  metaDescription: `Nettoyage et démoussage de toiture à ${c.name} (${c.postalCode || ""}) : méthode douce, hydrofuge en option, devis gratuit. Intervention en ${c.zone}.`,
  h1: `Nettoyage de toiture à ${c.name}`,
  schemas: ["LocalBusiness", "Service", "FAQPage", "BreadcrumbList"],
  internalLinksIn: [
    "/",
    "/nettoyage-toiture-bordeaux",
    "/nettoyage-toiture-gironde",
    ...c.nearby.map(cityPath),
  ],
  internalLinksOut: [
    "/nettoyage-toiture-bordeaux",
    "/demoussage-toiture-bordeaux",
    "/traitement-hydrofuge-toiture-bordeaux",
    "/prix-nettoyage-toiture-bordeaux",
    "/devis-nettoyage-toiture-bordeaux",
    ...c.nearby.slice(0, 5).map(cityPath),
  ],
  status: "to-publish",
}));

// --- Guides ---
const guideEntries: SeoEntry[] = guides.map((g) => ({
  url: `/guide/${g.slug}`,
  pageType: "guide" as const,
  priority: 2,
  primaryKeyword: g.primaryKeyword,
  secondaryKeywords: g.secondaryKeywords,
  intent: "informationnelle",
  title: g.title,
  metaDescription: g.metaDescription,
  h1: g.h1,
  schemas: ["Article", "FAQPage", "BreadcrumbList"],
  internalLinksIn: ["/", "/faq", ...(g.relatedServices || []).map((s) => `/${s}`)],
  internalLinksOut: [
    ...(g.relatedServices || []).map((s) => `/${s}`),
    ...(g.relatedCities || []).map(cityPath),
    ...(g.relatedProblems || []).map((p) => `/problemes/${p}`),
    "/devis-nettoyage-toiture-bordeaux",
  ],
  status: "to-publish",
}));

// --- Problems ---
const problemEntries: SeoEntry[] = problems.map((p) => ({
  url: `/problemes/${p.slug}`,
  pageType: "problem" as const,
  priority: 2,
  primaryKeyword: p.primaryKeyword,
  secondaryKeywords: p.secondaryKeywords,
  intent: "informationnelle",
  title: p.title,
  metaDescription: p.metaDescription,
  h1: p.h1,
  schemas: ["Article", "FAQPage", "BreadcrumbList"],
  internalLinksIn: ["/", "/faq"],
  internalLinksOut: [
    ...(p.relatedServices || []).map((s) => `/${s}`),
    ...(p.relatedGuides || []).map((g) => `/guide/${g}`),
    ...(p.relatedCities || []).map(cityPath),
    "/devis-nettoyage-toiture-bordeaux",
  ],
  status: "to-publish",
}));

// --- Realisations ---
const realisationEntries: SeoEntry[] = realisations.map((r) => ({
  url: `/realisations/${r.slug}`,
  pageType: "realisation" as const,
  priority: 3,
  primaryKeyword: `${r.serviceSlug.replace(/-/g, " ")} ${r.zone}`,
  secondaryKeywords: [`exemple ${r.serviceSlug.replace(/-/g, " ")}`],
  intent: "informationnelle",
  title: r.title,
  metaDescription: r.metaDescription,
  h1: r.h1,
  schemas: ["Article", "BreadcrumbList"],
  internalLinksIn: ["/realisations", `/${r.serviceSlug}`, cityPath(r.citySlug)],
  internalLinksOut: [`/${r.serviceSlug}`, cityPath(r.citySlug), "/devis-nettoyage-toiture-bordeaux"],
  status: "to-publish",
  notes: "Chantier réel — confirmer la ville exacte d'attribution avec le client final si besoin.",
}));

export const seoControlCenter: SeoEntry[] = [
  homeEntry,
  ...serviceEntries,
  ...cityEntries,
  ...guideEntries,
  ...problemEntries,
  ...realisationEntries,
  ...conversionPages,
];

// Helpers
export const getEntry = (url: string) =>
  seoControlCenter.find((e) => e.url === url);

export const filterByType = (type: PageType) =>
  seoControlCenter.filter((e) => e.pageType === type);

export const filterByPriority = (priority: 1 | 2 | 3) =>
  seoControlCenter.filter((e) => e.priority === priority);

export const allUrls = () => seoControlCenter.map((e) => e.url);
