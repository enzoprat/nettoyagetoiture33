import { notFound } from "next/navigation";
import Link from "next/link";
import Breadcrumbs from "@/components/Breadcrumbs";
import FAQAccordion from "@/components/FAQAccordion";
import CTAStrip from "@/components/CTAStrip";
import InternalLinks from "@/components/InternalLinks";
import JsonLd from "@/components/JsonLd";
import { buildMetadata } from "@/lib/metadata";
import {
  faqSchema,
  breadcrumbSchema,
  articleSchema,
} from "@/lib/schema";
import { guides, guideBySlug, allGuideSlugs } from "@/data/guides";
import { services } from "@/data/services";
import { cities, cityPath } from "@/data/cities";

export const dynamicParams = false;

export async function generateStaticParams() {
  return allGuideSlugs.map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: { params: { slug: string } }) {
  const g = guideBySlug(params.slug);
  if (!g) {
    return buildMetadata({ title: "Guide", description: "Guide", path: `/guide/${params.slug}` });
  }
  return buildMetadata({
    title: g.title,
    description: g.metaDescription,
    path: `/guide/${g.slug}`,
  });
}

export default function GuidePage({ params }: { params: { slug: string } }) {
  const guide = guideBySlug(params.slug);
  if (!guide) return notFound();

  const linkedServices = (guide.relatedServices || [])
    .map((s) => services.find((x) => x.slug === s))
    .filter(Boolean) as typeof services;
  const linkedCities = (guide.relatedCities || [])
    .map((s) => cities.find((c) => c.slug === s))
    .filter(Boolean) as typeof cities;
  const otherGuides = guides.filter((g) => g.slug !== guide.slug).slice(0, 4);

  return (
    <>
      <div className="container">
        <Breadcrumbs
          items={[
            { name: "Accueil", path: "/" },
            { name: "Guides", path: "/" },
            { name: guide.h1 },
          ]}
        />
      </div>

      <section className="section" style={{ paddingTop: 0 }}>
        <div className="container container--narrow">
          <h1>{guide.h1}</h1>
          <p className="muted" style={{ fontSize: "0.85rem" }}>
            <time dateTime={guide.publishedAt}>
              Publié le {new Date(guide.publishedAt).toLocaleDateString("fr-FR")}
            </time>
            {guide.updatedAt && guide.updatedAt !== guide.publishedAt && (
              <>
                {" · "}
                <time dateTime={guide.updatedAt}>
                  Mis à jour le {new Date(guide.updatedAt).toLocaleDateString("fr-FR")}
                </time>
              </>
            )}
          </p>
          <p className="lead">{guide.intro}</p>

          {guide.sections.map((s, i) => (
            <article key={i}>
              <h2>{s.h2}</h2>
              <p>{s.content}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="section section--alt">
        <div className="container container--narrow">
          <h2>Questions fréquentes</h2>
          <FAQAccordion items={guide.faq} idPrefix={`faq-guide-${guide.slug}`} />
        </div>
      </section>

      <section className="section">
        <div className="container">
          {linkedServices.length > 0 && (
            <InternalLinks
              title="Services liés"
              items={linkedServices.map((s) => ({ href: `/${s.slug}`, label: s.name }))}
            />
          )}
          {linkedCities.length > 0 && (
            <InternalLinks
              title="Zones d'intervention concernées"
              items={linkedCities.map((c) => ({ href: cityPath(c.slug), label: `Nettoyage toiture ${c.name}` }))}
            />
          )}
          {otherGuides.length > 0 && (
            <InternalLinks
              title="Autres guides utiles"
              items={otherGuides.map((g) => ({ href: `/guide/${g.slug}`, label: g.title }))}
            />
          )}
          <CTAStrip />
        </div>
      </section>

      <JsonLd
        data={[
          articleSchema({
            title: guide.title,
            description: guide.metaDescription,
            url: `/guide/${guide.slug}`,
            datePublished: guide.publishedAt,
            dateModified: guide.updatedAt,
          }),
          faqSchema(guide.faq),
          breadcrumbSchema([
            { name: "Accueil", path: "/" },
            { name: "Guides", path: "/" },
            { name: guide.h1, path: `/guide/${guide.slug}` },
          ]),
        ]}
      />
    </>
  );
}
