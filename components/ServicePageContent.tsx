import Link from "next/link";
import type { Service } from "@/data/services";
import Breadcrumbs from "./Breadcrumbs";
import ProcessSteps from "./ProcessSteps";
import FAQAccordion from "./FAQAccordion";
import CTAStrip from "./CTAStrip";
import EmergencyIntentBlock from "./EmergencyIntentBlock";
import InternalLinks from "./InternalLinks";
import LocalProofSection from "./LocalProofSection";
import TrustBadges from "./TrustBadges";
import StickyDevisForm from "./StickyDevisForm";
import { cities, cityPath } from "@/data/cities";
import { services } from "@/data/services";
import { realisations, getRealisationsByService } from "@/data/realisations";

export default function ServicePageContent({ service }: { service: Service }) {
  const linkedCities = cities.filter((c) => c.zone === "Bordeaux Métropole").slice(0, 8);
  const otherServices = services.filter((s) => s.slug !== service.slug);
  const serviceRealisations = getRealisationsByService(service.slug);
  const proofRealisation = serviceRealisations[0] || realisations[0];

  return (
    <>
      <div className="container">
        <Breadcrumbs
          items={[
            { name: "Accueil", path: "/" },
            { name: "Services", path: "/" },
            { name: service.shortName },
          ]}
        />
      </div>

      <section className="section" style={{ paddingTop: 0 }}>
        <div className="container">
          <h1>{service.h1}</h1>
          <p className="lead">{service.intro}</p>
          <div style={{ marginBottom: "1.5rem" }}>
            <TrustBadges
              badges={["Devis gratuit", "Diagnostic offert", "Méthode douce", "Bordeaux & Gironde"]}
            />
          </div>
          <div style={{ display: "flex", flexWrap: "wrap", gap: "0.75rem" }}>
            <Link href="/devis-nettoyage-toiture-bordeaux" className="btn btn--accent btn--lg">
              Demander un devis gratuit
            </Link>
            <Link href="/contact" className="btn btn--ghost btn--lg">
              Être rappelé rapidement
            </Link>
          </div>
        </div>
      </section>

      <section className="section section--alt">
        <div className="container">
          <h2>Ce que vous obtenez</h2>
          <ul>
            {service.benefits.map((b) => (
              <li key={b}>{b}</li>
            ))}
          </ul>
        </div>
      </section>

      {service.steps && (
        <section className="section">
          <div className="container">
            <h2>Notre méthode</h2>
            <ProcessSteps steps={service.steps} />
          </div>
        </section>
      )}

      <section className="section section--alt">
        <div className="container">
          <div className="service-layout">
            <div>
              {service.sections.map((s, i) => (
                <article key={i}>
                  <h2>{s.h2}</h2>
                  <p>{s.content}</p>
                </article>
              ))}
              <EmergencyIntentBlock />
            </div>
            <StickyDevisForm
              title={`${service.shortName} : devis gratuit`}
              subtitle="Réponse rapide, sans engagement"
            />
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container container--narrow">
          <h2>Questions fréquentes</h2>
          <FAQAccordion items={service.faq} idPrefix={`faq-${service.slug}`} />
        </div>
      </section>

      <section className="section section--alt">
        <div className="container">
          <h2>Zones d'intervention principales</h2>
          <div className="cities-grid">
            {linkedCities.map((c) => (
              <Link key={c.slug} href={cityPath(c.slug)}>{c.name}</Link>
            ))}
          </div>
          <p style={{ marginTop: "1rem" }}>
            <Link href="/nettoyage-toiture-gironde">Voir toutes les zones en Gironde →</Link>
          </p>
        </div>
      </section>

      <section className="section">
        <div className="container container--narrow">
          <LocalProofSection
            zone={proofRealisation.zone}
            roofType="Tuile canal"
            problem={proofRealisation.problem}
            method={proofRealisation.method}
            pair={{
              before: proofRealisation.photoBefore,
              after: proofRealisation.photoAfter,
              alt: proofRealisation.photoAlt,
            }}
          />
        </div>
      </section>

      <section className="section section--alt">
        <div className="container">
          <InternalLinks
            title="Aller plus loin"
            items={[
              ...otherServices.map((o) => ({ href: `/${o.slug}`, label: o.name })),
              { href: "/realisations", label: "Voir nos réalisations" },
              { href: "/faq", label: "Questions fréquentes" },
            ]}
          />
          <CTAStrip />
        </div>
      </section>
    </>
  );
}
