import { notFound } from "next/navigation";
import Link from "next/link";
import Breadcrumbs from "@/components/Breadcrumbs";
import FAQAccordion from "@/components/FAQAccordion";
import CTAStrip from "@/components/CTAStrip";
import InternalLinks from "@/components/InternalLinks";
import EmergencyIntentBlock from "@/components/EmergencyIntentBlock";
import JsonLd from "@/components/JsonLd";
import { buildMetadata } from "@/lib/metadata";
import {
  faqSchema,
  breadcrumbSchema,
  articleSchema,
} from "@/lib/schema";
import { problemBySlug, allProblemSlugs } from "@/data/problems";
import { services } from "@/data/services";
import { guides } from "@/data/guides";
import { cities, cityPath } from "@/data/cities";

export const dynamicParams = false;

export async function generateStaticParams() {
  return allProblemSlugs.map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: { params: { slug: string } }) {
  const p = problemBySlug(params.slug);
  if (!p) {
    return buildMetadata({ title: "Problème toiture", description: "Problème toiture", path: `/problemes/${params.slug}` });
  }
  return buildMetadata({
    title: p.title,
    description: p.metaDescription,
    path: `/problemes/${p.slug}`,
  });
}

export default function ProblemPage({ params }: { params: { slug: string } }) {
  const problem = problemBySlug(params.slug);
  if (!problem) return notFound();

  const linkedServices = (problem.relatedServices || [])
    .map((s) => services.find((x) => x.slug === s))
    .filter(Boolean) as typeof services;
  const linkedGuides = (problem.relatedGuides || [])
    .map((s) => guides.find((g) => g.slug === s))
    .filter(Boolean) as typeof guides;
  const linkedCities = (problem.relatedCities || [])
    .map((s) => cities.find((c) => c.slug === s))
    .filter(Boolean) as typeof cities;

  return (
    <>
      <div className="container">
        <Breadcrumbs
          items={[
            { name: "Accueil", path: "/" },
            { name: "Problèmes toiture", path: "/" },
            { name: problem.h1 },
          ]}
        />
      </div>

      <section className="section" style={{ paddingTop: 0 }}>
        <div className="container container--narrow">
          <h1>{problem.h1}</h1>
          <p className="lead">{problem.intro}</p>

          <h2>Symptômes</h2>
          <ul>{problem.symptoms.map((s, i) => <li key={i}>{s}</li>)}</ul>

          <h2>Causes</h2>
          <ul>{problem.causes.map((s, i) => <li key={i}>{s}</li>)}</ul>

          <h2>Conséquences</h2>
          <ul>{problem.consequences.map((s, i) => <li key={i}>{s}</li>)}</ul>

          <h2>Solutions</h2>
          {problem.solutions.map((s, i) => (
            <article key={i}>
              <h3>{s.title}</h3>
              <p>{s.text}</p>
            </article>
          ))}

          <EmergencyIntentBlock />
        </div>
      </section>

      <section className="section section--alt">
        <div className="container container--narrow">
          <h2>Questions fréquentes</h2>
          <FAQAccordion items={problem.faq} idPrefix={`faq-problem-${problem.slug}`} />
        </div>
      </section>

      <section className="section">
        <div className="container">
          {linkedServices.length > 0 && (
            <InternalLinks
              title="Le bon service pour ce problème"
              items={linkedServices.map((s) => ({ href: `/${s.slug}`, label: s.name }))}
            />
          )}
          {linkedGuides.length > 0 && (
            <InternalLinks
              title="Guides associés"
              items={linkedGuides.map((g) => ({ href: `/guide/${g.slug}`, label: g.title }))}
            />
          )}
          {linkedCities.length > 0 && (
            <InternalLinks
              title="Villes concernées"
              items={linkedCities.map((c) => ({ href: cityPath(c.slug), label: `Nettoyage toiture ${c.name}` }))}
            />
          )}
          <CTAStrip />
        </div>
      </section>

      <JsonLd
        data={[
          articleSchema({
            title: problem.title,
            description: problem.metaDescription,
            url: `/problemes/${problem.slug}`,
          }),
          faqSchema(problem.faq),
          breadcrumbSchema([
            { name: "Accueil", path: "/" },
            { name: "Problèmes", path: "/" },
            { name: problem.h1, path: `/problemes/${problem.slug}` },
          ]),
        ]}
      />
    </>
  );
}
