import type { MetadataRoute } from "next";
import { site } from "@/data/site";
import { services } from "@/data/services";
import { cities, cityPath } from "@/data/cities";
import { quartiers, quartierPath } from "@/data/quartiers";
import { guides } from "@/data/guides";
import { problems } from "@/data/problems";
import { realisations } from "@/data/realisations";
import { comparatifs } from "@/data/comparatifs";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = site.url;
  const now = new Date();

  const fixed: MetadataRoute.Sitemap = [
    { url: `${base}/`, lastModified: now, changeFrequency: "weekly", priority: 1 },
    { url: `${base}/contact`, lastModified: now, changeFrequency: "monthly", priority: 0.7 },
    { url: `${base}/faq`, lastModified: now, changeFrequency: "monthly", priority: 0.7 },
    { url: `${base}/realisations`, lastModified: now, changeFrequency: "weekly", priority: 0.7 },
    { url: `${base}/guide`, lastModified: now, changeFrequency: "weekly", priority: 0.7 },
    { url: `${base}/problemes`, lastModified: now, changeFrequency: "weekly", priority: 0.7 },
    { url: `${base}/comparatifs`, lastModified: now, changeFrequency: "monthly", priority: 0.6 },
    { url: `${base}/quartiers-bordeaux`, lastModified: now, changeFrequency: "monthly", priority: 0.85 },
    { url: `${base}/nettoyage-toiture-urgent-bordeaux`, lastModified: now, changeFrequency: "monthly", priority: 0.85 },
    { url: `${base}/nettoyage-toiture-printemps-2026`, lastModified: now, changeFrequency: "monthly", priority: 0.7 },
    { url: `${base}/a-propos`, lastModified: now, changeFrequency: "yearly", priority: 0.5 },
    { url: `${base}/equipe`, lastModified: now, changeFrequency: "yearly", priority: 0.5 },
    { url: `${base}/certifications-assurances`, lastModified: now, changeFrequency: "yearly", priority: 0.5 },
    { url: `${base}/mentions-legales`, lastModified: now, changeFrequency: "yearly", priority: 0.2 },
    { url: `${base}/politique-confidentialite`, lastModified: now, changeFrequency: "yearly", priority: 0.2 },
  ];

  const serviceUrls: MetadataRoute.Sitemap = services.map((s) => ({
    url: `${base}/${s.slug}`,
    lastModified: now,
    changeFrequency: "monthly",
    priority: 0.95,
  }));

  const cityUrls: MetadataRoute.Sitemap = cities.map((c) => ({
    url: `${base}${cityPath(c.slug)}`,
    lastModified: now,
    changeFrequency: "monthly",
    priority: c.zone === "Bordeaux Métropole" ? 0.9 : 0.8,
  }));

  const quartierUrls: MetadataRoute.Sitemap = quartiers.map((q) => ({
    url: `${base}${quartierPath(q.slug)}`,
    lastModified: now,
    changeFrequency: "monthly",
    priority: 0.9,
  }));

  const guideUrls: MetadataRoute.Sitemap = guides.map((g) => ({
    url: `${base}/guide/${g.slug}`,
    lastModified: g.updatedAt ? new Date(g.updatedAt) : g.publishedAt ? new Date(g.publishedAt) : now,
    changeFrequency: "monthly",
    priority: 0.7,
  }));

  const problemUrls: MetadataRoute.Sitemap = problems.map((p) => ({
    url: `${base}/problemes/${p.slug}`,
    lastModified: now,
    changeFrequency: "monthly",
    priority: 0.7,
  }));

  const realisationUrls: MetadataRoute.Sitemap = realisations.map((r) => ({
    url: `${base}/realisations/${r.slug}`,
    lastModified: now,
    changeFrequency: "monthly",
    priority: 0.6,
  }));

  const comparatifUrls: MetadataRoute.Sitemap = comparatifs.map((c) => ({
    url: `${base}/comparatifs/${c.slug}`,
    lastModified: c.updatedAt ? new Date(c.updatedAt) : new Date(c.publishedAt),
    changeFrequency: "monthly",
    priority: 0.7,
  }));

  return [
    ...fixed,
    ...serviceUrls,
    ...cityUrls,
    ...quartierUrls,
    ...guideUrls,
    ...problemUrls,
    ...realisationUrls,
    ...comparatifUrls,
  ];
}
