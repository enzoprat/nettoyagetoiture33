import { notFound } from "next/navigation";
import Link from "next/link";
import Breadcrumbs from "@/components/Breadcrumbs";
import PriceFactors from "@/components/PriceFactors";
import PriceEstimatorBlock from "@/components/PriceEstimatorBlock";
import FAQAccordion from "@/components/FAQAccordion";
import CTAStrip from "@/components/CTAStrip";
import InternalLinks from "@/components/InternalLinks";
import JsonLd from "@/components/JsonLd";
import { buildMetadata } from "@/lib/metadata";
import {
  faqSchema,
  breadcrumbSchema,
  localBusinessSchema,
  serviceSchema,
} from "@/lib/schema";
import { getService } from "@/data/services";

const SLUG = "prix-nettoyage-toiture-bordeaux";
const service = getService(SLUG)!;

export const metadata = buildMetadata({
  title: service.title,
  description: service.metaDescription,
  path: `/${SLUG}`,
});

export default function Page() {
  if (!service) return notFound();
  return (
    <>
      <div className="container">
        <Breadcrumbs
          items={[
            { name: "Accueil", path: "/" },
            { name: "Prix" },
          ]}
        />
      </div>

      <section className="section" style={{ paddingTop: 0 }}>
        <div className="container container--narrow">
          <h1>{service.h1}</h1>
          <p className="lead">{service.intro}</p>

          {service.sections.map((s, i) => (
            <article key={i}>
              <h2>{s.h2}</h2>
              <p>{s.content}</p>
            </article>
          ))}

          <h2>Les facteurs détaillés</h2>
          <PriceFactors />

          <p className="muted" style={{ marginTop: "1rem" }}>
            Aucun tarif fixe affiché : seul un devis sur place permet de chiffrer précisément.
            Les fourchettes données restent indicatives, sans engagement.
          </p>
        </div>
      </section>

      <section className="section section--alt">
        <div className="container">
          <PriceEstimatorBlock />
        </div>
      </section>

      <section className="section">
        <div className="container container--narrow">
          <h2>Questions fréquentes — prix</h2>
          <FAQAccordion items={service.faq} idPrefix={`faq-${SLUG}`} />
        </div>
      </section>

      <section className="section section--alt">
        <div className="container">
          <InternalLinks
            title="Aller plus loin"
            items={[
              { href: "/devis-nettoyage-toiture-bordeaux", label: "Demander un devis gratuit" },
              { href: "/nettoyage-toiture-bordeaux", label: "Service nettoyage toiture Bordeaux" },
              { href: "/demoussage-toiture-bordeaux", label: "Service démoussage toiture" },
              { href: "/traitement-hydrofuge-toiture-bordeaux", label: "Service hydrofuge" },
              { href: "/guide/prix-demoussage-toiture-gironde", label: "Guide prix démoussage Gironde" },
            ]}
          />
          <CTAStrip primaryHref="/devis-nettoyage-toiture-bordeaux" primaryLabel="Devis gratuit" />
        </div>
      </section>

      <JsonLd
        data={[
          localBusinessSchema(),
          serviceSchema({
            name: service.name,
            description: service.metaDescription,
            url: `/${SLUG}`,
          }),
          faqSchema(service.faq),
          breadcrumbSchema([
            { name: "Accueil", path: "/" },
            { name: "Prix", path: `/${SLUG}` },
          ]),
        ]}
      />
    </>
  );
}
