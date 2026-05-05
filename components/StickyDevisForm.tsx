// Mini-formulaire en colonne droite sticky (desktop uniquement) sur les pages services.
// Conversion-driven : forme courte, accroche directe.
import Link from "next/link";
import { site } from "@/data/site";
import ReviewsBadge from "./ReviewsBadge";

export default function StickyDevisForm({
  title = "Devis gratuit",
  subtitle = "Réponse rapide, sans engagement",
}: {
  title?: string;
  subtitle?: string;
}) {
  return (
    <aside className="sticky-form" aria-label="Demande de devis rapide">
      <div className="sticky-form__inner">
        <h3>{title}</h3>
        <p className="muted" style={{ marginBottom: "1rem" }}>{subtitle}</p>
        <ul className="sticky-form__benefits">
          <li>✓ Diagnostic offert</li>
          <li>✓ Devis détaillé poste par poste</li>
          <li>✓ Bordeaux & Gironde</li>
          <li>✓ Sans engagement</li>
        </ul>
        <Link href="/devis-nettoyage-toiture-bordeaux" className="btn btn--accent btn--block btn--lg">
          Demander mon devis
        </Link>
        <a
          href={`tel:${site.phoneRaw}`}
          className="btn btn--ghost btn--block"
          style={{ marginTop: "0.5rem" }}
        >
          ☎ {site.phone}
        </a>
        <div style={{ marginTop: "1rem" }}>
          <ReviewsBadge inline />
        </div>
      </div>
    </aside>
  );
}
