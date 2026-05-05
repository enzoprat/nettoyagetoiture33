import Breadcrumbs from "@/components/Breadcrumbs";
import { buildMetadata } from "@/lib/metadata";
import { site } from "@/data/site";

export const metadata = buildMetadata({
  title: "Mentions légales",
  description: `Mentions légales du site ${site.name}.`,
  path: "/mentions-legales",
});

export default function Page() {
  return (
    <>
      <div className="container">
        <Breadcrumbs items={[{ name: "Accueil", path: "/" }, { name: "Mentions légales" }]} />
      </div>
      <section className="section" style={{ paddingTop: 0 }}>
        <div className="container container--narrow">
          <h1>Mentions légales</h1>

          <h2>Éditeur du site</h2>
          <p>
            <strong>{site.name}</strong>
            <br />
            Adresse : <em>(à compléter)</em>
            <br />
            SIRET : <em>{site.siret}</em>
            <br />
            Téléphone : <a href={`tel:${site.phoneRaw}`}>{site.phone}</a>
            <br />
            Email : <a href={`mailto:${site.email}`}>{site.email}</a>
          </p>

          <h2>Directeur de la publication</h2>
          <p><em>(à compléter)</em></p>

          <h2>Hébergeur</h2>
          <p>
            Vercel Inc.
            <br />
            440 N Barranca Ave #4133, Covina, CA 91723, USA
            <br />
            <a href="https://vercel.com" rel="noopener noreferrer">vercel.com</a>
          </p>

          <h2>Propriété intellectuelle</h2>
          <p>
            L'ensemble des contenus de ce site (textes, images, logos, structure) est protégé par
            les lois en vigueur sur la propriété intellectuelle. Toute reproduction, totale ou
            partielle, est soumise à autorisation préalable.
          </p>

          <h2>Données personnelles</h2>
          <p>
            Voir la <a href="/politique-confidentialite">politique de confidentialité</a>.
          </p>

          <p className="muted">Document à finaliser avec les coordonnées exactes une fois disponibles.</p>
        </div>
      </section>
    </>
  );
}
