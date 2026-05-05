import Link from "next/link";
import Breadcrumbs from "@/components/Breadcrumbs";
import CTAStrip from "@/components/CTAStrip";
import JsonLd from "@/components/JsonLd";
import { buildMetadata } from "@/lib/metadata";
import { breadcrumbSchema } from "@/lib/schema";
import { quartiers, quartierPath } from "@/data/quartiers";

export const metadata = buildMetadata({
  title: "Quartiers de Bordeaux — nettoyage de toiture",
  description:
    "Nettoyage et démoussage de toiture dans tous les quartiers de Bordeaux : Caudéran, Chartrons, Bastide, Nansouty, Saint-Augustin, Bordeaux Maritime, Saint-Seurin, Bacalan.",
  path: "/quartiers-bordeaux",
});

export default function QuartiersIndex() {
  return (
    <>
      <div className="container">
        <Breadcrumbs
          items={[
            { name: "Accueil", path: "/" },
            { name: "Bordeaux", path: "/nettoyage-toiture-bordeaux" },
            { name: "Quartiers" },
          ]}
        />
      </div>
      <section className="section" style={{ paddingTop: 0 }}>
        <div className="container">
          <h1>Nettoyage de toiture dans les quartiers de Bordeaux</h1>
          <p className="lead">
            Bordeaux n'est pas un seul bâti uniforme : Caudéran et Chartrons n'ont rien à voir avec
            Bacalan ou Bordeaux Maritime. Nous adaptons la méthode au caractère de chaque quartier.
          </p>
          <div className="cards">
            {quartiers.map((q) => (
              <Link key={q.slug} href={quartierPath(q.slug)} className="card">
                <h3>{q.name}</h3>
                <p>{q.habitat}</p>
                <span style={{ color: "var(--color-primary)", fontWeight: 700 }}>
                  Voir les interventions →
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="section section--alt">
        <div className="container container--narrow">
          <CTAStrip
            title="Votre quartier n'est pas listé ?"
            text="Nous intervenons sur tout Bordeaux et toute la Gironde. Demandez un devis gratuit."
          />
        </div>
      </section>

      <JsonLd
        data={breadcrumbSchema([
          { name: "Accueil", path: "/" },
          { name: "Bordeaux", path: "/nettoyage-toiture-bordeaux" },
          { name: "Quartiers", path: "/quartiers-bordeaux" },
        ])}
      />
    </>
  );
}
