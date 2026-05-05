import { notFound } from "next/navigation";
import Breadcrumbs from "@/components/Breadcrumbs";
import FAQAccordion from "@/components/FAQAccordion";
import CTAStrip from "@/components/CTAStrip";
import InternalLinks from "@/components/InternalLinks";
import JsonLd from "@/components/JsonLd";
import { buildMetadata } from "@/lib/metadata";
import { faqSchema, breadcrumbSchema, articleSchema } from "@/lib/schema";
import { comparatifs, comparatifBySlug, allComparatifSlugs } from "@/data/comparatifs";
import { services } from "@/data/services";

export const dynamicParams = false;

export async function generateStaticParams() {
  return allComparatifSlugs.map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: { params: { slug: string } }) {
  const c = comparatifBySlug(params.slug);
  if (!c) return buildMetadata({ title: "Comparatif", description: "Comparatif", path: `/comparatifs/${params.slug}` });
  return buildMetadata({
    title: c.title,
    description: c.metaDescription,
    path: `/comparatifs/${c.slug}`,
  });
}

export default function ComparatifPage({ params }: { params: { slug: string } }) {
  const c = comparatifBySlug(params.slug);
  if (!c) return notFound();

  const linkedServices = (c.relatedServices || [])
    .map((s) => services.find((x) => x.slug === s))
    .filter(Boolean) as typeof services;
  const others = comparatifs.filter((x) => x.slug !== c.slug);

  return (
    <>
      <div className="container">
        <Breadcrumbs
          items={[
            { name: "Accueil", path: "/" },
            { name: "Comparatifs", path: "/comparatifs" },
            { name: c.h1 },
          ]}
        />
      </div>

      <section className="section" style={{ paddingTop: 0 }}>
        <div className="container container--narrow">
          <h1>{c.h1}</h1>
          <p className="muted" style={{ fontSize: "0.85rem" }}>
            Publié le {new Date(c.publishedAt).toLocaleDateString("fr-FR")}
            {c.updatedAt && c.updatedAt !== c.publishedAt && (
              <> · Mis à jour le {new Date(c.updatedAt).toLocaleDateString("fr-FR")}</>
            )}
          </p>
          <p className="lead">{c.intro}</p>

          <div className="comparatif-grid">
            <div className="comparatif-card comparatif-card--a">
              <h2 style={{ marginTop: 0 }}>{c.optionA.name}</h2>
              <h3>Avantages</h3>
              <ul>{c.optionA.pros.map((p, i) => <li key={i}>{p}</li>)}</ul>
              <h3>Limites</h3>
              <ul>{c.optionA.cons.map((p, i) => <li key={i}>{p}</li>)}</ul>
              <p><strong>Idéal pour :</strong> {c.optionA.idealFor}</p>
            </div>
            <div className="comparatif-card comparatif-card--b">
              <h2 style={{ marginTop: 0 }}>{c.optionB.name}</h2>
              <h3>Avantages</h3>
              <ul>{c.optionB.pros.map((p, i) => <li key={i}>{p}</li>)}</ul>
              <h3>Limites</h3>
              <ul>{c.optionB.cons.map((p, i) => <li key={i}>{p}</li>)}</ul>
              <p><strong>Idéal pour :</strong> {c.optionB.idealFor}</p>
            </div>
          </div>

          <h2>Tableau comparatif</h2>
          <div className="comparatif-table-wrap">
            <table className="comparatif-table">
              <thead>
                <tr>
                  <th>Critère</th>
                  <th>{c.optionA.name}</th>
                  <th>{c.optionB.name}</th>
                </tr>
              </thead>
              <tbody>
                {c.comparisonTable.map((row, i) => (
                  <tr key={i}>
                    <td><strong>{row.criterion}</strong></td>
                    <td>{row.a}</td>
                    <td>{row.b}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <h2>Verdict</h2>
          <p>{c.verdict}</p>
        </div>
      </section>

      <section className="section section--alt">
        <div className="container container--narrow">
          <h2>Questions fréquentes</h2>
          <FAQAccordion items={c.faq} idPrefix={`faq-comp-${c.slug}`} />
        </div>
      </section>

      <section className="section">
        <div className="container">
          {linkedServices.length > 0 && (
            <InternalLinks
              title="Services concernés"
              items={linkedServices.map((s) => ({ href: `/${s.slug}`, label: s.name }))}
            />
          )}
          {others.length > 0 && (
            <InternalLinks
              title="Autres comparatifs"
              items={others.map((o) => ({ href: `/comparatifs/${o.slug}`, label: o.title }))}
            />
          )}
          <CTAStrip />
        </div>
      </section>

      <JsonLd
        data={[
          articleSchema({
            title: c.title,
            description: c.metaDescription,
            url: `/comparatifs/${c.slug}`,
            datePublished: c.publishedAt,
          }),
          faqSchema(c.faq),
          breadcrumbSchema([
            { name: "Accueil", path: "/" },
            { name: "Comparatifs", path: "/comparatifs" },
            { name: c.h1, path: `/comparatifs/${c.slug}` },
          ]),
        ]}
      />
    </>
  );
}
