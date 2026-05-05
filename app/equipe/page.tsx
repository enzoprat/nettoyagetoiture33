import Breadcrumbs from "@/components/Breadcrumbs";
import CTAStrip from "@/components/CTAStrip";
import JsonLd from "@/components/JsonLd";
import { buildMetadata } from "@/lib/metadata";
import { breadcrumbSchema } from "@/lib/schema";

export const metadata = buildMetadata({
  title: "Notre équipe — Nettoyage Toiture 33",
  description:
    "L'équipe Nettoyage Toiture 33 : artisans qualifiés, méthode douce, expertise du bâti girondin. Bordeaux et Gironde.",
  path: "/equipe",
});

export default function Page() {
  return (
    <>
      <div className="container">
        <Breadcrumbs items={[{ name: "Accueil", path: "/" }, { name: "Notre équipe" }]} />
      </div>
      <section className="section" style={{ paddingTop: 0 }}>
        <div className="container container--narrow">
          <h1>Notre équipe</h1>
          <p className="lead">
            Une équipe d'artisans qualifiés, formés à la méthode douce et au respect du bâti
            girondin. Notre objectif : préserver vos toitures, pas les abîmer pour aller plus vite.
          </p>

          <h2>Notre savoir-faire</h2>
          <p>
            Tuile canal ancienne, tuile mécanique, ardoise, fibrociment : chaque matériau a ses
            règles. Un membre d'équipe expérimenté ne traite pas une échoppe centenaire de Bègles
            comme un pavillon récent de Bruges. Cette nuance fait la différence à long terme.
          </p>

          <h2>Sécurité d'abord</h2>
          <ul>
            <li>Équipements de protection individuelle systématiques (harnais, lignes de vie, casques)</li>
            <li>Échelles de toit, échafaudages ou nacelles selon la configuration</li>
            <li>Sécurisation des descentes EP et de la végétation autour</li>
            <li>Formation continue aux gestes de sécurité en hauteur</li>
          </ul>

          <h2>Une équipe à taille humaine</h2>
          <p>
            Nous restons une structure locale, à taille humaine, ce qui nous permet une vraie
            réactivité, un suivi personnel des chantiers et une qualité d'exécution que les très
            grosses structures peinent à maintenir.
          </p>

          <p className="muted">
            <em>Cette page sera enrichie avec les prénoms, photos et parcours des membres
            de l'équipe une fois les autorisations recueillies.</em>
          </p>
        </div>
      </section>

      <section className="section section--alt">
        <div className="container container--narrow">
          <CTAStrip />
        </div>
      </section>

      <JsonLd
        data={breadcrumbSchema([
          { name: "Accueil", path: "/" },
          { name: "Notre équipe", path: "/equipe" },
        ])}
      />
    </>
  );
}
