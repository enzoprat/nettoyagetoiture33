import Link from "next/link";
import Breadcrumbs from "@/components/Breadcrumbs";
import { buildMetadata } from "@/lib/metadata";
import { problems } from "@/data/problems";

export const metadata = buildMetadata({
  title: "Problèmes de toiture courants",
  description:
    "Mousse, lichens, tuiles noires, toiture poreuse, gouttières bouchées : reconnaître les problèmes et trouver la bonne solution.",
  path: "/problemes",
});

export default function ProblemsIndex() {
  return (
    <>
      <div className="container">
        <Breadcrumbs items={[{ name: "Accueil", path: "/" }, { name: "Problèmes" }]} />
      </div>
      <section className="section" style={{ paddingTop: 0 }}>
        <div className="container">
          <h1>Problèmes de toiture courants</h1>
          <p className="lead">
            Identifier le bon problème, comprendre la cause, choisir la bonne solution.
            Conseils d'expert pour Bordeaux et la Gironde.
          </p>
          <div className="cards">
            {problems.map((p) => (
              <Link key={p.slug} href={`/problemes/${p.slug}`} className="card">
                <h3>{p.h1}</h3>
                <p>{p.metaDescription}</p>
                <span style={{ color: "var(--color-primary)", fontWeight: 700 }}>Voir la solution →</span>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
