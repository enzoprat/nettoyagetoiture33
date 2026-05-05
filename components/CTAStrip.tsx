import Link from "next/link";
import { site } from "@/data/site";

export default function CTAStrip({
  title = "Une toiture qui mérite mieux ?",
  text = "Diagnostic gratuit, devis détaillé sans engagement. Réponse rapide, intervention soignée.",
  primaryHref = "/devis-nettoyage-toiture-bordeaux",
  primaryLabel = "Demander un devis gratuit",
}: {
  title?: string;
  text?: string;
  primaryHref?: string;
  primaryLabel?: string;
}) {
  return (
    <div className="cta-strip">
      <h3>{title}</h3>
      <p>{text}</p>
      <div style={{ display: "inline-flex", gap: "0.75rem", flexWrap: "wrap", justifyContent: "center" }}>
        <Link href={primaryHref} className="btn btn--accent btn--lg">{primaryLabel}</Link>
        <a href={`tel:${site.phoneRaw}`} className="btn btn--lg">☎ {site.phone}</a>
      </div>
    </div>
  );
}
