import { notFound } from "next/navigation";
import Link from "next/link";
import Breadcrumbs from "@/components/Breadcrumbs";
import FAQAccordion from "@/components/FAQAccordion";
import ProcessSteps from "@/components/ProcessSteps";
import CTAStrip from "@/components/CTAStrip";
import EmergencyIntentBlock from "@/components/EmergencyIntentBlock";
import InternalLinks from "@/components/InternalLinks";
import LocalProofSection from "@/components/LocalProofSection";
import TrustBadges from "@/components/TrustBadges";
import RealisationCard from "@/components/RealisationCard";
import JsonLd from "@/components/JsonLd";
import { buildMetadata } from "@/lib/metadata";
import {
  faqSchema,
  breadcrumbSchema,
  localBusinessSchema,
  serviceSchema,
} from "@/lib/schema";
import { cities, cityBySlug, cityPath, allCitySlugs } from "@/data/cities";
import { quartiers, quartierBySlug, allQuartierSlugs } from "@/data/quartiers";
import { realisations } from "@/data/realisations";
import { guides } from "@/data/guides";

export const dynamicParams = false;

const URL_PREFIX = "nettoyage-toiture-";
const QUARTIER_PREFIX = "bordeaux-";

export async function generateStaticParams() {
  const cityParams = allCitySlugs.map((slug) => ({ ville: `${URL_PREFIX}${slug}` }));
  const quartierParams = allQuartierSlugs.map((slug) => ({
    ville: `${URL_PREFIX}${QUARTIER_PREFIX}${slug}`,
  }));
  return [...cityParams, ...quartierParams];
}

function resolveSlug(param: string) {
  if (!param.startsWith(URL_PREFIX)) return null;
  const slug = param.slice(URL_PREFIX.length);
  if (slug.startsWith(QUARTIER_PREFIX)) {
    const qSlug = slug.slice(QUARTIER_PREFIX.length);
    const quartier = quartierBySlug(qSlug);
    if (quartier) return { kind: "quartier" as const, quartier };
  }
  const city = cityBySlug(slug);
  if (city) return { kind: "city" as const, city };
  return null;
}

export async function generateMetadata({ params }: { params: { ville: string } }) {
  const resolved = resolveSlug(params.ville);
  if (!resolved) {
    return buildMetadata({
      title: "Page non trouvée",
      description: "Page non trouvée",
      path: `/${params.ville}`,
    });
  }
  if (resolved.kind === "city") {
    const city = resolved.city;
    return buildMetadata({
      title: `Nettoyage toiture ${city.name} | Démoussage & devis gratuit`,
      description: `Nettoyage et démoussage de toiture à ${city.name}${city.postalCode ? ` (${city.postalCode})` : ""} : méthode douce, hydrofuge en option, devis gratuit. Intervention sur ${city.zone}.`,
      path: `/${params.ville}`,
    });
  }
  const q = resolved.quartier;
  return buildMetadata({
    title: `Nettoyage toiture Bordeaux ${q.name} | Démoussage & devis gratuit`,
    description: `Nettoyage et démoussage de toiture à Bordeaux ${q.name} (${q.postalCode}) : bâti ancien, méthode douce, hydrofuge en option. Devis gratuit.`,
    path: `/${params.ville}`,
  });
}

export default function VillePage({ params }: { params: { ville: string } }) {
  const resolved = resolveSlug(params.ville);
  if (!resolved) return notFound();

  if (resolved.kind === "quartier") {
    return <QuartierView slugParam={params.ville} />;
  }
  return <CityView slugParam={params.ville} />;
}

// =========================================
// CITY VIEW
// =========================================
function CityView({ slugParam }: { slugParam: string }) {
  const slug = slugParam.slice(URL_PREFIX.length);
  const city = cityBySlug(slug)!;
  const nearby = city.nearby
    .map((s) => cities.find((c) => c.slug === s))
    .filter(Boolean) as typeof cities;
  const cityRealisations = realisations.filter((r) => r.citySlug === city.slug);
  const relevantGuide = guides.find((g) => g.relatedCities?.includes(city.slug));

  return (
    <>
      <div className="container">
        <Breadcrumbs
          items={[
            { name: "Accueil", path: "/" },
            { name: "Nettoyage toiture en Gironde", path: "/nettoyage-toiture-gironde" },
            { name: city.name },
          ]}
        />
      </div>

      <section className="section" style={{ paddingTop: 0 }}>
        <div className="container">
          <h1>Nettoyage de toiture à {city.name}</h1>
          <p className="lead">{city.intro}</p>
          <TrustBadges
            badges={[
              "Devis gratuit",
              "Diagnostic offert",
              `Intervention ${city.zone}`,
              "Méthode douce",
            ]}
          />
          <div style={{ display: "flex", flexWrap: "wrap", gap: "0.75rem", marginTop: "1rem" }}>
            <Link href="/devis-nettoyage-toiture-bordeaux" className="btn btn--accent btn--lg">
              {city.cta}
            </Link>
            <Link href="/contact" className="btn btn--ghost btn--lg">Être rappelé rapidement</Link>
          </div>
        </div>
      </section>

      <section className="section section--alt">
        <div className="container container--narrow">
          <h2>Le contexte local à {city.name}</h2>
          <p>{city.localContext}</p>
          <ul>
            <li><strong>Habitat dominant :</strong> {city.habitat}</li>
            <li><strong>Toitures fréquentes :</strong> {city.roofTypes.join(", ")}</li>
            {city.districts && city.districts.length > 0 && (
              <li><strong>Quartiers couverts :</strong> {city.districts.join(", ")}</li>
            )}
            <li><strong>Zone :</strong> {city.zone}{city.postalCode ? ` (${city.postalCode})` : ""}</li>
          </ul>
          <EmergencyIntentBlock />
        </div>
      </section>

      <section className="section">
        <div className="container">
          <h2>Services disponibles à {city.name}</h2>
          <div className="cards">
            <Link href="/nettoyage-toiture-bordeaux" className="card">
              <h3>Nettoyage toiture</h3>
              <p>Méthode douce adaptée aux toitures de {city.name}.</p>
            </Link>
            <Link href="/demoussage-toiture-bordeaux" className="card">
              <h3>Démoussage</h3>
              <p>Élimination des mousses et lichens, traitement biocide rémanent.</p>
            </Link>
            <Link href="/traitement-hydrofuge-toiture-bordeaux" className="card">
              <h3>Hydrofuge</h3>
              <p>Imperméabilisation longue durée, version incolore ou colorée.</p>
            </Link>
          </div>
        </div>
      </section>

      <section className="section section--alt">
        <div className="container">
          <h2>Notre méthode appliquée à {city.name}</h2>
          <ProcessSteps />
        </div>
      </section>

      <section className="section">
        <div className="container container--narrow">
          <h2>Pourquoi faire appel à une entreprise locale à {city.name}</h2>
          <p>{city.whyLocal}</p>
          <LocalProofSection
            zone={city.name}
            roofType={city.roofTypes[0]}
            problem={city.localContext}
            method="Diagnostic préalable, méthode douce, traitement biocide rémanent, hydrofuge en option."
            ctaLabel={city.cta}
            pair={
              cityRealisations[0]
                ? {
                    before: cityRealisations[0].photoBefore,
                    after: cityRealisations[0].photoAfter,
                    alt: cityRealisations[0].photoAlt,
                  }
                : undefined
            }
          />
        </div>
      </section>

      {cityRealisations.length > 0 && (
        <section className="section section--alt">
          <div className="container">
            <h2>Réalisations à {city.name} et alentours</h2>
            <div className="cards">
              {cityRealisations.map((r) => (
                <RealisationCard key={r.slug} r={r} />
              ))}
            </div>
          </div>
        </section>
      )}

      <section className="section">
        <div className="container container--narrow">
          <h2>Questions fréquentes — {city.name}</h2>
          <FAQAccordion items={city.faq} idPrefix={`faq-${city.slug}`} />
        </div>
      </section>

      <section className="section section--alt">
        <div className="container">
          <h2>Villes proches</h2>
          <div className="cities-grid">
            {nearby.map((c) => (
              <Link key={c.slug} href={cityPath(c.slug)}>{c.name}</Link>
            ))}
          </div>

          <InternalLinks
            title="Aller plus loin"
            items={[
              { href: "/nettoyage-toiture-bordeaux", label: "Service nettoyage toiture" },
              { href: "/demoussage-toiture-bordeaux", label: "Démoussage toiture" },
              { href: "/traitement-hydrofuge-toiture-bordeaux", label: "Hydrofuge toiture" },
              { href: "/prix-nettoyage-toiture-bordeaux", label: "Prix nettoyage" },
              { href: "/devis-nettoyage-toiture-bordeaux", label: "Demander un devis" },
              ...(relevantGuide
                ? [{ href: `/guide/${relevantGuide.slug}`, label: relevantGuide.title }]
                : []),
            ]}
          />

          <CTAStrip
            title={`Toiture à ${city.name} : passons à l'action`}
            text="Diagnostic gratuit sur place, devis détaillé sans engagement. Réponse rapide."
            primaryLabel={city.cta}
          />
        </div>
      </section>

      <JsonLd
        data={[
          localBusinessSchema(),
          serviceSchema({
            name: `Nettoyage de toiture à ${city.name}`,
            description: `Nettoyage, démoussage et hydrofuge de toiture à ${city.name}.`,
            url: cityPath(city.slug),
            areaServed: [city.name, city.zone],
          }),
          faqSchema(city.faq),
          breadcrumbSchema([
            { name: "Accueil", path: "/" },
            { name: "Gironde", path: "/nettoyage-toiture-gironde" },
            { name: city.name, path: cityPath(city.slug) },
          ]),
        ]}
      />
    </>
  );
}

// =========================================
// QUARTIER VIEW
// =========================================
function QuartierView({ slugParam }: { slugParam: string }) {
  const slug = slugParam.slice(URL_PREFIX.length).slice(QUARTIER_PREFIX.length);
  const q = quartierBySlug(slug)!;
  const otherQuartiers = quartiers.filter((x) => x.slug !== q.slug).slice(0, 5);

  return (
    <>
      <div className="container">
        <Breadcrumbs
          items={[
            { name: "Accueil", path: "/" },
            { name: "Bordeaux", path: "/nettoyage-toiture-bordeaux" },
            { name: "Quartiers", path: "/quartiers-bordeaux" },
            { name: q.name },
          ]}
        />
      </div>

      <section className="section" style={{ paddingTop: 0 }}>
        <div className="container">
          <h1>Nettoyage de toiture à Bordeaux {q.name}</h1>
          <p className="lead">{q.intro}</p>
          <TrustBadges
            badges={[
              "Devis gratuit",
              "Diagnostic offert",
              "Bâti bordelais",
              "Méthode douce",
            ]}
          />
          <div style={{ display: "flex", flexWrap: "wrap", gap: "0.75rem", marginTop: "1rem" }}>
            <Link href="/devis-nettoyage-toiture-bordeaux" className="btn btn--accent btn--lg">
              Devis gratuit à {q.name}
            </Link>
            <Link href="/contact" className="btn btn--ghost btn--lg">Être rappelé rapidement</Link>
          </div>
        </div>
      </section>

      <section className="section section--alt">
        <div className="container container--narrow">
          <h2>Le contexte local à {q.name}</h2>
          <p>{q.localContext}</p>
          <ul>
            <li><strong>Habitat dominant :</strong> {q.habitat}</li>
            <li><strong>Toitures fréquentes :</strong> {q.roofTypes.join(", ")}</li>
            <li><strong>Repères :</strong> {q.landmarks.join(", ")}</li>
            <li><strong>Code postal :</strong> {q.postalCode}</li>
          </ul>
        </div>
      </section>

      <section className="section">
        <div className="container container--narrow">
          <h2>Pourquoi faire appel à un spécialiste à {q.name}</h2>
          <p>{q.whyHere}</p>
          <EmergencyIntentBlock />
        </div>
      </section>

      <section className="section section--alt">
        <div className="container">
          <h2>Méthode appliquée au bâti de {q.name}</h2>
          <ProcessSteps />
        </div>
      </section>

      <section className="section">
        <div className="container container--narrow">
          <h2>Questions fréquentes — Bordeaux {q.name}</h2>
          <FAQAccordion items={q.faq} idPrefix={`faq-q-${q.slug}`} />
        </div>
      </section>

      <section className="section section--alt">
        <div className="container">
          <h2>Autres quartiers de Bordeaux</h2>
          <div className="cities-grid">
            {otherQuartiers.map((x) => (
              <Link key={x.slug} href={`/nettoyage-toiture-bordeaux-${x.slug}`}>
                {x.name}
              </Link>
            ))}
            <Link href="/quartiers-bordeaux">Tous les quartiers →</Link>
          </div>

          <InternalLinks
            title="Aller plus loin"
            items={[
              { href: "/nettoyage-toiture-bordeaux", label: "Nettoyage toiture Bordeaux (vue d'ensemble)" },
              { href: "/demoussage-toiture-bordeaux", label: "Démoussage toiture" },
              { href: "/traitement-hydrofuge-toiture-bordeaux", label: "Hydrofuge toiture" },
              { href: "/prix-nettoyage-toiture-bordeaux", label: "Prix nettoyage" },
              { href: "/devis-nettoyage-toiture-bordeaux", label: "Demander un devis" },
            ]}
          />

          <CTAStrip
            title={`Toiture à Bordeaux ${q.name} : passons à l'action`}
            text="Diagnostic gratuit sur place, devis détaillé sans engagement."
            primaryLabel={`Devis gratuit à ${q.name}`}
          />
        </div>
      </section>

      <JsonLd
        data={[
          localBusinessSchema(),
          serviceSchema({
            name: `Nettoyage de toiture à Bordeaux ${q.name}`,
            description: `Nettoyage, démoussage et hydrofuge de toiture à Bordeaux ${q.name} (${q.postalCode}).`,
            url: `/nettoyage-toiture-bordeaux-${q.slug}`,
            areaServed: [`Bordeaux ${q.name}`, "Bordeaux"],
          }),
          faqSchema(q.faq),
          breadcrumbSchema([
            { name: "Accueil", path: "/" },
            { name: "Bordeaux", path: "/nettoyage-toiture-bordeaux" },
            { name: "Quartiers", path: "/quartiers-bordeaux" },
            { name: q.name, path: `/nettoyage-toiture-bordeaux-${q.slug}` },
          ]),
        ]}
      />
    </>
  );
}
