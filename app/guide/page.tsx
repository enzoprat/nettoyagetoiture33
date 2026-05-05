import Link from "next/link";
import Breadcrumbs from "@/components/Breadcrumbs";
import { buildMetadata } from "@/lib/metadata";
import { guides } from "@/data/guides";

export const metadata = buildMetadata({
  title: "Guides nettoyage de toiture",
  description:
    "Guides experts sur le nettoyage, le démoussage et l'hydrofuge de toiture : méthodes, prix, prévention. Conseils pratiques pour Bordeaux et Gironde.",
  path: "/guide",
});

export default function GuidesIndex() {
  return (
    <>
      <div className="container">
        <Breadcrumbs items={[{ name: "Accueil", path: "/" }, { name: "Guides" }]} />
      </div>
      <section className="section" style={{ paddingTop: 0 }}>
        <div className="container">
          <h1>Guides — Nettoyage de toiture</h1>
          <p className="lead">
            Des contenus utiles, sans bla-bla, pour comprendre l'entretien de votre toiture
            et faire les bons choix.
          </p>
          <div className="cards">
            {guides.map((g) => (
              <Link key={g.slug} href={`/guide/${g.slug}`} className="card">
                <h3>{g.h1}</h3>
                <p>{g.metaDescription}</p>
                <span style={{ color: "var(--color-primary)", fontWeight: 700 }}>Lire le guide →</span>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
