import { notFound } from "next/navigation";
import Breadcrumbs from "@/components/Breadcrumbs";
import BeforeAfter from "@/components/BeforeAfter";
import CTAStrip from "@/components/CTAStrip";
import InternalLinks from "@/components/InternalLinks";
import JsonLd from "@/components/JsonLd";
import { buildMetadata } from "@/lib/metadata";
import {
  breadcrumbSchema,
  articleSchema,
} from "@/lib/schema";
import { realisationBySlug, allRealisationSlugs } from "@/data/realisations";
import { cityBySlug, cityPath } from "@/data/cities";
import { getService } from "@/data/services";
import { site } from "@/data/site";

export const dynamicParams = false;

export async function generateStaticParams() {
  return allRealisationSlugs.map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: { params: { slug: string } }) {
  const r = realisationBySlug(params.slug);
  if (!r) {
    return buildMetadata({ title: "Réalisation", description: "Réalisation", path: `/realisations/${params.slug}` });
  }
  return buildMetadata({
    title: r.title,
    description: r.metaDescription,
    path: `/realisations/${r.slug}`,
    image: r.photoAfter,
  });
}

export default function RealisationPage({ params }: { params: { slug: string } }) {
  const r = realisationBySlug(params.slug);
  if (!r) return notFound();

  const city = cityBySlug(r.citySlug);
  const service = getService(r.serviceSlug);

  return (
    <>
      <div className="container">
        <Breadcrumbs
          items={[
            { name: "Accueil", path: "/" },
            { name: "Réalisations", path: "/realisations" },
            { name: r.h1 },
          ]}
        />
      </div>

      <section className="section" style={{ paddingTop: 0 }}>
        <div className="container container--narrow">
          <h1>{r.h1}</h1>

          <BeforeAfter
            pair={{ before: r.photoBefore, after: r.photoAfter, alt: r.photoAlt }}
            caption="Chantier réel — photos avant et après intervention."
            priority
          />

          <h2>Problème constaté</h2>
          <p>{r.problem}</p>

          <h2>Diagnostic</h2>
          <p>{r.diagnostic}</p>

          <h2>Méthode utilisée</h2>
          <p>{r.method}</p>

          <h2>Résultat</h2>
          <p>{r.result}</p>

          <ul>
            <li><strong>Délai d'intervention :</strong> {r.delay}</li>
            <li><strong>Zone :</strong> {r.zone}</li>
          </ul>

          {r.locationIndicative && (
            <p className="muted" style={{ fontSize: "0.85rem" }}>
              Photos issues d'un chantier réellement réalisé. Localisation
              indicative — précisée selon le client final.
            </p>
          )}
        </div>
      </section>

      <section className="section section--alt">
        <div className="container">
          <InternalLinks
            title="Aller plus loin"
            items={[
              ...(service ? [{ href: `/${service.slug}`, label: service.name }] : []),
              ...(city ? [{ href: cityPath(city.slug), label: `Nettoyage toiture ${city.name}` }] : []),
              { href: "/devis-nettoyage-toiture-bordeaux", label: "Demander un devis gratuit" },
              { href: "/realisations", label: "Voir toutes les réalisations" },
            ]}
          />
          <CTAStrip />
        </div>
      </section>

      <JsonLd
        data={[
          articleSchema({
            title: r.title,
            description: r.metaDescription,
            url: `/realisations/${r.slug}`,
          }),
          breadcrumbSchema([
            { name: "Accueil", path: "/" },
            { name: "Réalisations", path: "/realisations" },
            { name: r.h1, path: `/realisations/${r.slug}` },
          ]),
          // ImageObject pour l'after photo (signal SEO)
          {
            "@context": "https://schema.org",
            "@type": "ImageObject",
            contentUrl: `${site.url}${r.photoAfter}`,
            description: `Après — ${r.photoAlt}`,
            creator: { "@type": "Organization", name: site.name },
          },
        ]}
      />
    </>
  );
}
