import Link from "next/link";
import Breadcrumbs from "@/components/Breadcrumbs";
import TrustBadges from "@/components/TrustBadges";
import CTAStrip from "@/components/CTAStrip";
import JsonLd from "@/components/JsonLd";
import { buildMetadata } from "@/lib/metadata";
import { breadcrumbSchema, organizationSchema, localBusinessSchema } from "@/lib/schema";
import { site } from "@/data/site";

export const metadata = buildMetadata({
  title: "À propos — Nettoyage Toiture 33",
  description:
    "Qui sommes-nous ? Nettoyage Toiture 33 : entreprise spécialisée dans le nettoyage, démoussage et hydrofuge de toiture à Bordeaux et en Gironde.",
  path: "/a-propos",
});

export default function Page() {
  return (
    <>
      <div className="container">
        <Breadcrumbs items={[{ name: "Accueil", path: "/" }, { name: "À propos" }]} />
      </div>

      <section className="section" style={{ paddingTop: 0 }}>
        <div className="container container--narrow">
          <h1>À propos de Nettoyage Toiture 33</h1>
          <p className="lead">
            Une entreprise locale dédiée au nettoyage, démoussage et traitement hydrofuge de
            toiture à Bordeaux, dans la métropole bordelaise et partout en Gironde.
          </p>

          <h2>Notre approche</h2>
          <p>
            Nous croyons en une seule règle simple : <strong>une toiture propre n'est pas forcément
            une toiture saine</strong>. Beaucoup d'interventions ratées restaurent l'esthétique
            d'un coup, mais détériorent la couverture sur 5 ans. Notre méthode est l'inverse :
            préserver le matériau, traiter en profondeur, expliquer chaque étape.
          </p>

          <h2>Nos engagements</h2>
          <ul>
            <li><strong>Diagnostic gratuit avant tout</strong> : nous ne donnons jamais un prix au m² sans avoir vu la toiture.</li>
            <li><strong>Méthode douce</strong> : pas de haute pression abusive, pas de produits agressifs non maîtrisés.</li>
            <li><strong>Transparence des prix</strong> : devis détaillé, poste par poste, sans frais cachés.</li>
            <li><strong>Pas de pression commerciale</strong> : pas de signature en porte-à-porte, pas de "promo aujourd'hui seulement".</li>
            <li><strong>Pas de fausses promesses</strong> : pas de "garanti 30 ans", pas d'estimations farfelues.</li>
          </ul>

          <h2>Zones d'intervention</h2>
          <p>
            Nous intervenons sur Bordeaux et l'ensemble de Bordeaux Métropole, le Bassin
            d'Arcachon, le Médoc, le Libournais, le Sud Gironde et le Blayais. Une zone
            adaptée à un service rapide et à un suivi possible dans le temps.
          </p>

          <h2>Notre périmètre de services</h2>
          <ul>
            <li><Link href="/nettoyage-toiture-bordeaux">Nettoyage de toiture</Link></li>
            <li><Link href="/demoussage-toiture-bordeaux">Démoussage rémanent</Link></li>
            <li><Link href="/traitement-hydrofuge-toiture-bordeaux">Traitement hydrofuge incolore ou coloré</Link></li>
            <li>Diagnostic toiture</li>
            <li>Nettoyage de gouttières (en complément)</li>
          </ul>

          <h2>Pourquoi nous choisir</h2>
          <p>
            Une expertise locale du bâti girondin (tuile canal ancienne, échoppes, propriétés
            viticoles, villas du Bassin), une méthode validée chantier après chantier, et un
            engagement clair de transparence. Pas plus, pas moins.
          </p>

          <TrustBadges />

          <h2>Coordonnées</h2>
          <p>
            <strong>Téléphone :</strong> <a href={`tel:${site.phoneRaw}`}>{site.phone}</a>
            <br />
            <strong>Email :</strong> <a href={`mailto:${site.email}`}>{site.email}</a>
            <br />
            <strong>Zones :</strong> {site.areaServed.join(", ")}
          </p>
          <p className="muted">Adresse complète et horaires précisés sur la fiche Google Business Profile.</p>
        </div>
      </section>

      <section className="section section--alt">
        <div className="container container--narrow">
          <CTAStrip />
        </div>
      </section>

      <JsonLd
        data={[
          organizationSchema(),
          localBusinessSchema(),
          breadcrumbSchema([
            { name: "Accueil", path: "/" },
            { name: "À propos", path: "/a-propos" },
          ]),
        ]}
      />
    </>
  );
}
