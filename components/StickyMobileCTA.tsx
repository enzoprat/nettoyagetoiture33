import Link from "next/link";
import { site } from "@/data/site";

export default function StickyMobileCTA() {
  const whatsapp = site.social.whatsapp;
  return (
    <div className="sticky-cta" role="region" aria-label="Actions rapides">
      <a href={`tel:${site.phoneRaw}`} className="btn btn--ghost" aria-label="Appeler maintenant">
        ☎ Appeler
      </a>
      {whatsapp && (
        <a
          href={`https://wa.me/${whatsapp.replace(/\D/g, "")}?text=${encodeURIComponent(
            "Bonjour, je souhaite un devis nettoyage toiture."
          )}`}
          className="btn btn--whatsapp"
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Contacter par WhatsApp"
        >
          WhatsApp
        </a>
      )}
      <Link
        href="/devis-nettoyage-toiture-bordeaux"
        className="btn btn--accent"
        aria-label="Demander un devis gratuit"
      >
        Devis gratuit
      </Link>
    </div>
  );
}
