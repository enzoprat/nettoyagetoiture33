import Breadcrumbs from "@/components/Breadcrumbs";
import ContactForm from "@/components/ContactForm";
import JsonLd from "@/components/JsonLd";
import { buildMetadata } from "@/lib/metadata";
import { breadcrumbSchema, localBusinessSchema } from "@/lib/schema";
import { site } from "@/data/site";

export const metadata = buildMetadata({
  title: `Contact – ${site.name}`,
  description: `Contactez ${site.name} pour un devis gratuit à Bordeaux ou en Gironde. Téléphone, formulaire, réponse rapide.`,
  path: "/contact",
});

export default function Page() {
  return (
    <>
      <div className="container">
        <Breadcrumbs items={[{ name: "Accueil", path: "/" }, { name: "Contact" }]} />
      </div>
      <section className="section" style={{ paddingTop: 0 }}>
        <div className="container">
          <h1>Contact</h1>
          <p className="lead">
            Une question, un projet, une urgence toiture ? Nous vous répondons rapidement.
          </p>
          <div style={{ display: "grid", gridTemplateColumns: "1fr", gap: "2rem" }}>
            <div>
              <h2>Coordonnées</h2>
              <p>
                <strong>Téléphone :</strong>{" "}
                <a href={`tel:${site.phoneRaw}`}>{site.phone}</a>
              </p>
              <p>
                <strong>Email :</strong>{" "}
                <a href={`mailto:${site.email}`}>{site.email}</a>
              </p>
              <p>
                <strong>Zones d'intervention :</strong> {site.areaServed.join(", ")}.
              </p>
              <p className="muted">
                Adresse précise et horaires détaillés à compléter une fois la fiche
                Google Business Profile finalisée.
              </p>
            </div>
            <div>
              <h2>Formulaire de contact</h2>
              <ContactForm />
            </div>
          </div>
        </div>
      </section>

      <JsonLd
        data={[
          localBusinessSchema(),
          breadcrumbSchema([
            { name: "Accueil", path: "/" },
            { name: "Contact", path: "/contact" },
          ]),
        ]}
      />
    </>
  );
}
