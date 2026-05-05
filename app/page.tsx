import Link from "next/link";
import Hero from "@/components/Hero";
import TrustStrip from "@/components/TrustStrip";
import ServiceCards from "@/components/ServiceCards";
import ProcessSteps from "@/components/ProcessSteps";
import CityGrid from "@/components/CityGrid";
import BeforeAfter from "@/components/BeforeAfter";
import { realisations } from "@/data/realisations";
import FAQAccordion from "@/components/FAQAccordion";
import CTAStrip from "@/components/CTAStrip";
import EmergencyIntentBlock from "@/components/EmergencyIntentBlock";
import PriceFactors from "@/components/PriceFactors";
import JsonLd from "@/components/JsonLd";
import {
  localBusinessSchema,
  faqSchema,
  breadcrumbSchema,
} from "@/lib/schema";
import { buildMetadata } from "@/lib/metadata";
import { site } from "@/data/site";
import { generalFaq } from "@/data/faq";

export const metadata = buildMetadata({
  title: `${site.name} | Démoussage & hydrofuge à Bordeaux et en Gironde`,
  description:
    "Nettoyage de toiture, démoussage et traitement hydrofuge à Bordeaux et en Gironde. Devis gratuit, diagnostic offert, intervention rapide. Méthode douce et durable.",
  path: "/",
});

export default function HomePage() {
  return (
    <>
      <Hero
        title="Nettoyage de toiture à Bordeaux et en Gironde"
        subtitle="Démoussage, nettoyage doux, traitement hydrofuge. Devis gratuit, diagnostic offert, intervention rapide partout en Bordeaux Métropole et Gironde."
        badges={["Devis gratuit", "Diagnostic toiture", "Méthode douce", "Bordeaux & Gironde"]}
      />
      <TrustStrip />

      {/* Bloc problème */}
      <section className="section">
        <div className="container container--narrow">
          <h2>Mousse, lichens, traces noires : agir avant les dégâts</h2>
          <p className="lead">
            À Bordeaux et en Gironde, l'humidité, les écarts de température et la
            végétation environnante favorisent l'encrassement biologique des toitures.
            Une couverture qui retient l'eau s'use plus vite, ses tuiles deviennent
            poreuses, et les risques d'infiltration augmentent.
          </p>
          <ul>
            <li>Mousse épaisse côté nord et lichens jaunes/orangés sur les arêtes</li>
            <li>Traces noires qui s'étalent sur les versants</li>
            <li>Tuiles poreuses qui restent humides longtemps après la pluie</li>
            <li>Risque de gouttières bouchées et d'écoulement parasite en façade</li>
          </ul>
          <EmergencyIntentBlock />
        </div>
      </section>

      {/* Services */}
      <section className="section section--alt">
        <div className="container">
          <h2>Nos services principaux</h2>
          <p className="lead">
            Une approche complète et adaptée à chaque type de toiture, du diagnostic au traitement durable.
          </p>
          <ServiceCards />
        </div>
      </section>

      {/* Méthode */}
      <section className="section">
        <div className="container">
          <h2>Notre méthode d'intervention, étape par étape</h2>
          <p className="lead">
            Une démarche rigoureuse, douce, transparente. Pas de précipitation, pas de promesses irréalistes.
          </p>
          <ProcessSteps />
        </div>
      </section>

      {/* Zones */}
      <section className="section section--alt">
        <div className="container">
          <h2>Zones d'intervention en Gironde</h2>
          <p className="lead">
            Bordeaux, Bordeaux Métropole, Bassin d'Arcachon, Médoc, Libournais, Sud Gironde, Blayais.
          </p>
          <CityGrid />
          <p style={{ marginTop: "1.5rem" }}>
            <Link href="/nettoyage-toiture-gironde" className="btn btn--ghost">
              Voir toutes les zones d'intervention →
            </Link>
          </p>
        </div>
      </section>

      {/* Avant / Après */}
      <section className="section">
        <div className="container">
          <h2 className="center">Avant / Après — l'effet d'un vrai nettoyage</h2>
          <p className="lead center">
            Une toiture nettoyée correctement retrouve son aspect d'origine, et surtout sa capacité à durer.
          </p>
          <div style={{ display: "grid", gridTemplateColumns: "1fr", gap: "2rem", marginTop: "1.5rem" }}>
            {realisations.slice(0, 2).map((r) => (
              <div key={r.slug}>
                <BeforeAfter
                  pair={{ before: r.photoBefore, after: r.photoAfter, alt: r.photoAlt }}
                  caption={`Chantier ${r.zone} — ${r.serviceSlug.includes("hydrofuge") ? "traitement hydrofuge" : r.serviceSlug.includes("demoussage") ? "démoussage" : "nettoyage"}`}
                />
              </div>
            ))}
          </div>
          <p className="center" style={{ marginTop: "1.5rem" }}>
            <Link href="/realisations" className="btn btn--ghost">
              Voir toutes nos réalisations →
            </Link>
          </p>
        </div>
      </section>

      {/* Prix */}
      <section className="section section--alt">
        <div className="container">
          <h2>Comprendre le prix d'un nettoyage de toiture</h2>
          <p className="lead">
            Pas de tarif fixe au m² annoncé sans diagnostic : trop de paramètres entrent en jeu.
            Voici les principaux facteurs à considérer.
          </p>
          <PriceFactors />
          <p className="muted" style={{ marginTop: "1rem", fontSize: "0.9rem" }}>
            Les tarifs varient selon les paramètres ci-dessus. Indications fiables uniquement après diagnostic
            sur place. Pas de promesse tarifaire sans visite.
          </p>
          <p style={{ marginTop: "1.5rem" }}>
            <Link href="/prix-nettoyage-toiture-bordeaux" className="btn btn--ghost">
              En savoir plus sur les prix
            </Link>
            {" "}
            <Link href="/devis-nettoyage-toiture-bordeaux" className="btn btn--accent">
              Demander un devis gratuit
            </Link>
          </p>
        </div>
      </section>

      {/* FAQ */}
      <section className="section">
        <div className="container container--narrow">
          <h2>Questions fréquentes</h2>
          <FAQAccordion items={generalFaq.slice(0, 8)} idPrefix="home-faq" />
          <p style={{ marginTop: "1rem" }}>
            <Link href="/faq">Voir toutes les questions →</Link>
          </p>
        </div>
      </section>

      {/* CTA final */}
      <section className="section section--alt">
        <div className="container container--narrow">
          <CTAStrip />
        </div>
      </section>

      <JsonLd
        data={[
          localBusinessSchema(),
          faqSchema(generalFaq.slice(0, 8)),
          breadcrumbSchema([{ name: "Accueil", path: "/" }]),
        ]}
      />
    </>
  );
}
