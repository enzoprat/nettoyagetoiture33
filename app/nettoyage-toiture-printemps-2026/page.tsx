import Link from "next/link";
import Breadcrumbs from "@/components/Breadcrumbs";
import TrustBadges from "@/components/TrustBadges";
import ContactForm from "@/components/ContactForm";
import CTAStrip from "@/components/CTAStrip";
import JsonLd from "@/components/JsonLd";
import { buildMetadata } from "@/lib/metadata";
import { breadcrumbSchema, localBusinessSchema } from "@/lib/schema";

const SLUG = "nettoyage-toiture-printemps-2026";

export const metadata = buildMetadata({
  title: "Nettoyage toiture printemps 2026 — Bordeaux & Gironde",
  description:
    "Le printemps est la saison idéale pour faire nettoyer sa toiture à Bordeaux. Démoussage, hydrofuge, devis gratuit. Réservez votre créneau 2026.",
  path: `/${SLUG}`,
});

export default function Page() {
  return (
    <>
      <div className="container">
        <Breadcrumbs
          items={[
            { name: "Accueil", path: "/" },
            { name: "Printemps 2026" },
          ]}
        />
      </div>

      <section className="section" style={{ paddingTop: 0 }}>
        <div className="container">
          <h1>Nettoyage de toiture — Printemps 2026 à Bordeaux et en Gironde</h1>
          <p className="lead">
            L'hiver girondin a été humide. C'est maintenant que les mousses, lichens et tuiles
            poreuses font le plus de dégâts. Le printemps est la fenêtre idéale pour intervenir
            avant l'été.
          </p>
          <TrustBadges
            badges={[
              "Saison idéale",
              "Météo stable",
              "Devis gratuit",
              "Diagnostic offert",
            ]}
          />
          <div style={{ display: "flex", flexWrap: "wrap", gap: "0.75rem", marginTop: "1rem" }}>
            <Link href="#reserver" className="btn btn--accent btn--lg">
              Réserver mon créneau printemps
            </Link>
            <Link href="/devis-nettoyage-toiture-bordeaux" className="btn btn--ghost btn--lg">
              Devis gratuit
            </Link>
          </div>
        </div>
      </section>

      <section className="section section--alt">
        <div className="container container--narrow">
          <h2>Pourquoi le printemps est la bonne saison à Bordeaux</h2>
          <ul>
            <li><strong>Météo stable</strong> : températures douces, peu de pluies soutenues, séchage rapide entre les étapes.</li>
            <li><strong>Effet visible avant l'été</strong> : votre toiture redevient saine avant les mois où vous y êtes le plus attentif.</li>
            <li><strong>Période idéale pour l'hydrofuge</strong> : conditions parfaites pour que le produit pénètre et fasse son effet.</li>
            <li><strong>Bilan post-hiver</strong> : on repère les tuiles cassées, déplacées, fissurées au passage.</li>
            <li><strong>Carnet pas encore saturé</strong> : en mars-avril, les délais sont plus courts qu'en juin-juillet.</li>
          </ul>
        </div>
      </section>

      <section className="section">
        <div className="container container--narrow">
          <h2>Ce que comprend une intervention de printemps complète</h2>
          <ol>
            <li>Diagnostic gratuit et inspection post-hiver</li>
            <li>Repérage et signalement des tuiles à remplacer si besoin</li>
            <li>Nettoyage doux adapté à votre couverture</li>
            <li>Démoussage curatif + traitement biocide rémanent</li>
            <li>Hydrofuge en option (incolore ou coloré)</li>
            <li>Photos avant/après et conseils d'entretien</li>
          </ol>
        </div>
      </section>

      <section className="section section--alt" id="reserver">
        <div className="container container--narrow">
          <h2>Réservez votre créneau printemps 2026</h2>
          <p>
            Les créneaux du printemps partent vite. Réservez maintenant pour intervenir avant l'été.
          </p>
          <ContactForm defaultBesoin="nettoyage" />
        </div>
      </section>

      <section className="section">
        <div className="container container--narrow">
          <CTAStrip
            title="Une question avant de réserver ?"
            text="Nous échangeons par téléphone, sans pression commerciale, pour qualifier votre besoin."
          />
        </div>
      </section>

      <JsonLd
        data={[
          localBusinessSchema(),
          breadcrumbSchema([
            { name: "Accueil", path: "/" },
            { name: "Printemps 2026", path: `/${SLUG}` },
          ]),
        ]}
      />
    </>
  );
}
