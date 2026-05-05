import Breadcrumbs from "@/components/Breadcrumbs";
import CTAStrip from "@/components/CTAStrip";
import JsonLd from "@/components/JsonLd";
import { buildMetadata } from "@/lib/metadata";
import { breadcrumbSchema } from "@/lib/schema";

export const metadata = buildMetadata({
  title: "Certifications & assurances — Nettoyage Toiture 33",
  description:
    "Nos garanties : assurance responsabilité civile professionnelle, décennale, protection des chantiers. Transparence et sérénité pour vos travaux.",
  path: "/certifications-assurances",
});

export default function Page() {
  return (
    <>
      <div className="container">
        <Breadcrumbs items={[{ name: "Accueil", path: "/" }, { name: "Certifications & assurances" }]} />
      </div>
      <section className="section" style={{ paddingTop: 0 }}>
        <div className="container container--narrow">
          <h1>Certifications, assurances & garanties</h1>
          <p className="lead">
            Faire intervenir une entreprise sur sa toiture demande de la confiance. Voici les
            documents et garanties qui sécurisent votre intervention.
          </p>

          <h2>Assurance responsabilité civile professionnelle</h2>
          <p>
            Nous sommes couverts en responsabilité civile professionnelle pour l'ensemble de nos
            interventions. Cette assurance couvre les éventuels dommages matériels ou corporels
            causés à des tiers dans le cadre de nos chantiers.
          </p>
          <p className="muted"><em>Attestation disponible sur simple demande.</em></p>

          <h2>Garantie décennale (selon prestations)</h2>
          <p>
            Pour les prestations qui le justifient, nous travaillons sous garantie décennale.
            Cette garantie sécurise les travaux qui touchent à la pérennité ou à l'étanchéité
            de l'ouvrage.
          </p>

          <h2>Produits homologués</h2>
          <p>
            Les produits que nous utilisons (anti-mousse rémanent, hydrofuge) sont issus de gammes
            professionnelles homologuées, conformes aux exigences environnementales en vigueur.
          </p>

          <h2>Engagement environnemental</h2>
          <ul>
            <li>Dosage maîtrisé pour limiter l'impact sur la végétation environnante</li>
            <li>Protection systématique des descentes d'eau pluviale</li>
            <li>Gestion des déchets de chantier selon les filières adaptées</li>
            <li>Pas d'usage d'eau de Javel ou de produits agressifs non maîtrisés</li>
          </ul>

          <h2>Pour aller plus loin</h2>
          <p>
            N'hésitez pas à nous demander les attestations à jour avant la signature du devis.
            C'est un réflexe sain et nous y sommes parfaitement disposés.
          </p>

          <p className="muted">
            <em>Cette page sera complétée avec les numéros et organismes assureurs précis
            une fois validés.</em>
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
          { name: "Certifications & assurances", path: "/certifications-assurances" },
        ])}
      />
    </>
  );
}
