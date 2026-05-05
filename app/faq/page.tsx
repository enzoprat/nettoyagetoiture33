import Breadcrumbs from "@/components/Breadcrumbs";
import FAQAccordion from "@/components/FAQAccordion";
import CTAStrip from "@/components/CTAStrip";
import InternalLinks from "@/components/InternalLinks";
import JsonLd from "@/components/JsonLd";
import { buildMetadata } from "@/lib/metadata";
import { faqSchema, breadcrumbSchema } from "@/lib/schema";
import { generalFaq } from "@/data/faq";

export const metadata = buildMetadata({
  title: "FAQ — Nettoyage de toiture",
  description:
    "Questions fréquentes sur le nettoyage, le démoussage et l'hydrofuge de toiture à Bordeaux et en Gironde.",
  path: "/faq",
});

export default function Page() {
  return (
    <>
      <div className="container">
        <Breadcrumbs items={[{ name: "Accueil", path: "/" }, { name: "FAQ" }]} />
      </div>
      <section className="section" style={{ paddingTop: 0 }}>
        <div className="container container--narrow">
          <h1>Questions fréquentes</h1>
          <p className="lead">
            Tout ce que les propriétaires de Bordeaux et de Gironde nous demandent en pratique.
          </p>
          <FAQAccordion items={generalFaq} />
        </div>
      </section>

      <section className="section section--alt">
        <div className="container container--narrow">
          <InternalLinks
            title="Pour aller plus loin"
            items={[
              { href: "/nettoyage-toiture-bordeaux", label: "Nettoyage toiture Bordeaux" },
              { href: "/demoussage-toiture-bordeaux", label: "Démoussage toiture" },
              { href: "/traitement-hydrofuge-toiture-bordeaux", label: "Hydrofuge toiture" },
              { href: "/prix-nettoyage-toiture-bordeaux", label: "Prix nettoyage toiture" },
              { href: "/devis-nettoyage-toiture-bordeaux", label: "Devis gratuit" },
            ]}
          />
          <CTAStrip />
        </div>
      </section>

      <JsonLd
        data={[
          faqSchema(generalFaq),
          breadcrumbSchema([
            { name: "Accueil", path: "/" },
            { name: "FAQ", path: "/faq" },
          ]),
        ]}
      />
    </>
  );
}
