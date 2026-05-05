import Link from "next/link";
import Breadcrumbs from "@/components/Breadcrumbs";
import { buildMetadata } from "@/lib/metadata";
import { comparatifs } from "@/data/comparatifs";

export const metadata = buildMetadata({
  title: "Comparatifs nettoyage de toiture",
  description:
    "Hydrofuge vs peinture, démoussage manuel vs chimique, tuile canal vs tuile mécanique. Comparatifs honnêtes pour faire les bons choix.",
  path: "/comparatifs",
});

export default function ComparatifsIndex() {
  return (
    <>
      <div className="container">
        <Breadcrumbs items={[{ name: "Accueil", path: "/" }, { name: "Comparatifs" }]} />
      </div>
      <section className="section" style={{ paddingTop: 0 }}>
        <div className="container">
          <h1>Comparatifs — Toiture & entretien</h1>
          <p className="lead">
            Des décisions concrètes décortiquées sans langue de bois. Pour vous aider à choisir
            la bonne méthode, le bon traitement, le bon matériau.
          </p>
          <div className="cards">
            {comparatifs.map((c) => (
              <Link key={c.slug} href={`/comparatifs/${c.slug}`} className="card">
                <h3>{c.h1}</h3>
                <p>{c.metaDescription}</p>
                <span style={{ color: "var(--color-primary)", fontWeight: 700 }}>Lire le comparatif →</span>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
