import Breadcrumbs from "@/components/Breadcrumbs";
import ContactForm from "@/components/ContactForm";
import TrustBadges from "@/components/TrustBadges";
import JsonLd from "@/components/JsonLd";
import { buildMetadata } from "@/lib/metadata";
import {
  faqSchema,
  breadcrumbSchema,
  localBusinessSchema,
} from "@/lib/schema";
import { getService } from "@/data/services";
import { site } from "@/data/site";

const SLUG = "devis-nettoyage-toiture-bordeaux";
const service = getService(SLUG)!;

export const metadata = buildMetadata({
  title: service.title,
  description: service.metaDescription,
  path: `/${SLUG}`,
});

export default function Page() {
  return (
    <>
      <div className="container">
        <Breadcrumbs items={[{ name: "Accueil", path: "/" }, { name: "Devis gratuit" }]} />
      </div>

      <section className="section" style={{ paddingTop: 0 }}>
        <div className="container">
          <div style={{ display: "grid", gridTemplateColumns: "1fr", gap: "2rem" }}>
            <div>
              <h1>{service.h1}</h1>
              <p className="lead">{service.intro}</p>
              <TrustBadges
                badges={["Devis gratuit", "Diagnostic offert", "Sans engagement", "Réponse rapide"]}
              />
              <h2>Ce que vous obtenez</h2>
              <ul>
                {service.benefits.map((b) => (
                  <li key={b}>{b}</li>
                ))}
              </ul>

              {service.sections.map((s, i) => (
                <article key={i}>
                  <h2>{s.h2}</h2>
                  <p>{s.content}</p>
                </article>
              ))}

              <p>
                Vous préférez par téléphone ?{" "}
                <a href={`tel:${site.phoneRaw}`}>
                  <strong>☎ {site.phone}</strong>
                </a>
              </p>
            </div>

            <div id="formulaire">
              <h2 className="mt-0">Votre demande</h2>
              <p className="muted">
                Remplissez ce formulaire, nous revenons vers vous rapidement pour un échange et un rendez-vous.
              </p>
              <ContactForm defaultBesoin="nettoyage" />
            </div>
          </div>
        </div>
      </section>

      <section className="section section--alt">
        <div className="container container--narrow">
          <h2>Questions fréquentes — devis</h2>
          {service.faq.map((f, i) => (
            <details key={i} style={{ marginBottom: "0.75rem" }}>
              <summary><strong>{f.q}</strong></summary>
              <p>{f.a}</p>
            </details>
          ))}
        </div>
      </section>

      <JsonLd
        data={[
          localBusinessSchema(),
          faqSchema(service.faq),
          breadcrumbSchema([
            { name: "Accueil", path: "/" },
            { name: "Devis", path: `/${SLUG}` },
          ]),
        ]}
      />
    </>
  );
}
