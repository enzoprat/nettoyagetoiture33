import Breadcrumbs from "@/components/Breadcrumbs";
import RealisationCard from "@/components/RealisationCard";
import CTAStrip from "@/components/CTAStrip";
import { buildMetadata } from "@/lib/metadata";
import { realisations } from "@/data/realisations";

export const metadata = buildMetadata({
  title: "Réalisations — Nettoyage de toiture",
  description:
    "Exemples de chantiers de nettoyage et démoussage de toiture à Bordeaux et en Gironde. Modèles à personnaliser.",
  path: "/realisations",
});

export default function RealisationsIndex() {
  return (
    <>
      <div className="container">
        <Breadcrumbs items={[{ name: "Accueil", path: "/" }, { name: "Réalisations" }]} />
      </div>
      <section className="section" style={{ paddingTop: 0 }}>
        <div className="container">
          <h1>Nos réalisations</h1>
          <p className="lead">
            Aperçu de chantiers de nettoyage, démoussage et hydrofuge réalisés à Bordeaux et en Gironde.
            Photos avant et après prises sur site.
          </p>
          <div className="cards">
            {realisations.map((r) => (
              <RealisationCard key={r.slug} r={r} />
            ))}
          </div>
        </div>
      </section>
      <section className="section section--alt">
        <div className="container container--narrow">
          <CTAStrip />
        </div>
      </section>
    </>
  );
}
