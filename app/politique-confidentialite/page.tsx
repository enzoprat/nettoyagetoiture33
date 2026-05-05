import Breadcrumbs from "@/components/Breadcrumbs";
import { buildMetadata } from "@/lib/metadata";
import { site } from "@/data/site";

export const metadata = buildMetadata({
  title: "Politique de confidentialité",
  description: `Politique de confidentialité de ${site.name}.`,
  path: "/politique-confidentialite",
});

export default function Page() {
  return (
    <>
      <div className="container">
        <Breadcrumbs items={[{ name: "Accueil", path: "/" }, { name: "Politique de confidentialité" }]} />
      </div>
      <section className="section" style={{ paddingTop: 0 }}>
        <div className="container container--narrow">
          <h1>Politique de confidentialité</h1>
          <p>
            La présente politique précise comment {site.name} traite les données personnelles
            collectées via ce site, conformément au RGPD et à la loi Informatique et Libertés.
          </p>

          <h2>Données collectées</h2>
          <p>
            Via le formulaire de contact / devis : nom, téléphone, email, ville, type de besoin,
            surface (optionnelle), message libre.
          </p>

          <h2>Finalité</h2>
          <p>
            Vous recontacter pour répondre à votre demande de devis ou d'information.
            Aucune commercialisation de vos données.
          </p>

          <h2>Durée de conservation</h2>
          <p>
            Les données sont conservées le temps nécessaire au traitement de votre demande,
            puis archivées ou supprimées selon nos obligations légales.
          </p>

          <h2>Vos droits</h2>
          <p>
            Vous pouvez à tout moment demander l'accès, la rectification ou la suppression de vos
            données en nous contactant à <a href={`mailto:${site.email}`}>{site.email}</a>.
          </p>

          <h2>Cookies</h2>
          <p>
            Ce site utilise un nombre minimal de cookies, principalement pour son fonctionnement.
            Si des outils d'analyse (Plausible, Google Analytics) sont activés, ils sont mentionnés
            ici une fois en place.
          </p>

          <p className="muted">Document à compléter avec votre RCS, DPO éventuel et outils d'analytics activés.</p>
        </div>
      </section>
    </>
  );
}
