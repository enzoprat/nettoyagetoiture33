// Générateurs de JSON-LD réutilisables.
// Pas de fausses données, pas de fausses notes/avis.

import { site } from "@/data/site";

const baseUrl = site.url;

export type FAQItem = { q: string; a: string };

export const organizationSchema = () => ({
  "@context": "https://schema.org",
  "@type": "Organization",
  name: site.name,
  url: baseUrl,
  email: site.email,
  telephone: site.phoneRaw,
  areaServed: site.areaServed,
});

export const websiteSchema = () => ({
  "@context": "https://schema.org",
  "@type": "WebSite",
  name: site.name,
  url: baseUrl,
});

export const localBusinessSchema = () => ({
  "@context": "https://schema.org",
  "@type": "RoofingContractor",
  name: site.name,
  description: site.description,
  url: baseUrl,
  telephone: site.phoneRaw,
  email: site.email,
  address: {
    "@type": "PostalAddress",
    streetAddress: site.address.street,
    addressLocality: site.address.city,
    postalCode: site.address.postalCode,
    addressRegion: site.address.region,
    addressCountry: site.address.country,
  },
  geo: site.geo
    ? {
        "@type": "GeoCoordinates",
        latitude: site.geo.latitude,
        longitude: site.geo.longitude,
      }
    : undefined,
  areaServed: site.areaServed.map((a) => ({ "@type": "City", name: a })),
  serviceType: [
    "Nettoyage de toiture",
    "Démoussage de toiture",
    "Traitement hydrofuge de toiture",
  ],
  openingHoursSpecification: site.hours
    .filter((h) => !h.closed)
    .map((h) => ({
      "@type": "OpeningHoursSpecification",
      dayOfWeek: h.day,
      opens: h.open,
      closes: h.close,
    })),
});

export const breadcrumbSchema = (
  items: { name: string; path: string }[],
) => ({
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: items.map((it, i) => ({
    "@type": "ListItem",
    position: i + 1,
    name: it.name,
    item: `${baseUrl}${it.path}`,
  })),
});

export const faqSchema = (items: FAQItem[]) => ({
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: items.map((it) => ({
    "@type": "Question",
    name: it.q,
    acceptedAnswer: {
      "@type": "Answer",
      text: it.a,
    },
  })),
});

export const serviceSchema = (params: {
  name: string;
  description: string;
  url: string;
  areaServed?: string[];
}) => ({
  "@context": "https://schema.org",
  "@type": "Service",
  name: params.name,
  description: params.description,
  url: `${baseUrl}${params.url}`,
  provider: {
    "@type": "RoofingContractor",
    name: site.name,
    url: baseUrl,
  },
  areaServed: (params.areaServed || site.areaServed).map((a) => ({
    "@type": "City",
    name: a,
  })),
});

// Schema Offer — utile pour les pages services (sans prix réel inventé)
export const offerSchema = (params: {
  serviceName: string;
  url: string;
  description: string;
}) => ({
  "@context": "https://schema.org",
  "@type": "Offer",
  name: params.serviceName,
  description: params.description,
  url: `${baseUrl}${params.url}`,
  priceCurrency: "EUR",
  // Pas de prix fixe : l'offre est sur devis
  availability: "https://schema.org/InStock",
  areaServed: site.areaServed.map((a) => ({ "@type": "City", name: a })),
  seller: {
    "@type": "Organization",
    name: site.name,
    url: baseUrl,
  },
  // Indique clairement que le prix est sur devis
  priceSpecification: {
    "@type": "PriceSpecification",
    description: "Sur devis gratuit après diagnostic",
  },
});

export const articleSchema = (params: {
  title: string;
  description: string;
  url: string;
  datePublished?: string;
  dateModified?: string;
}) => ({
  "@context": "https://schema.org",
  "@type": "Article",
  headline: params.title,
  description: params.description,
  url: `${baseUrl}${params.url}`,
  datePublished: params.datePublished,
  dateModified: params.dateModified || params.datePublished,
  author: { "@type": "Organization", name: site.name },
  publisher: {
    "@type": "Organization",
    name: site.name,
    url: baseUrl,
  },
});

// Helper to render JSON-LD in JSX
export const jsonLdToScript = (data: unknown) => ({
  __html: JSON.stringify(data),
});
