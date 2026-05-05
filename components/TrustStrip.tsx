import { site } from "@/data/site";

// Trust strip sous le hero : éléments visuels de réassurance.
// Affichage conditionnel : on ne montre que ce qui est vrai.
export default function TrustStrip() {
  const items: { value: string; label: string }[] = [
    { value: site.areaServed.length.toString(), label: "zones d'intervention" },
    { value: "100%", label: "devis gratuit" },
    { value: "0€", label: "sans engagement" },
  ];

  if (site.yearsActive > 0) {
    items.unshift({ value: `${site.yearsActive}+`, label: "ans d'activité" });
  }
  if (site.reviews.count > 0) {
    items.push({
      value: `${site.reviews.rating}/5`,
      label: `sur ${site.reviews.count} avis ${site.reviews.source === "google" ? "Google" : ""}`,
    });
  }

  return (
    <section className="trust-strip" aria-label="Indicateurs de confiance">
      <div className="container">
        <div className="trust-strip__row">
          {items.map((it) => (
            <div className="trust-strip__cell" key={it.label}>
              <strong className="trust-strip__value">{it.value}</strong>
              <span className="trust-strip__label">{it.label}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
