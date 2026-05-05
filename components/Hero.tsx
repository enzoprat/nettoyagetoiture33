import Link from "next/link";
import Image from "next/image";
import { site } from "@/data/site";

export default function Hero({
  title,
  subtitle,
  badges = site.trustBadges.slice(0, 4),
  heroImage = "/photos/realisations/after-2.jpg",
  heroImageAlt = "Toiture en tuile canal après nettoyage et démoussage — chantier Nettoyage Toiture 33",
}: {
  title: string;
  subtitle: string;
  badges?: string[];
  heroImage?: string;
  heroImageAlt?: string;
}) {
  return (
    <section className="hero">
      <div className="container hero__grid">
        <div>
          <h1 className="hero__title">{title}</h1>
          <p className="hero__subtitle">{subtitle}</p>
          <div className="hero__cta">
            <Link href="/devis-nettoyage-toiture-bordeaux" className="btn btn--accent btn--lg">
              Demander un devis gratuit
            </Link>
            <a href={`tel:${site.phoneRaw}`} className="btn btn--ghost btn--lg">
              ☎ Appeler maintenant
            </a>
          </div>
          <div className="hero__badges trust-row">
            {badges.map((b) => (
              <span key={b} className="badge">✓ {b}</span>
            ))}
          </div>
        </div>
        <div className="hero__visual hero__visual--photo">
          <Image
            src={heroImage}
            alt={heroImageAlt}
            fill
            sizes="(min-width: 980px) 540px, 100vw"
            priority
            quality={80}
            style={{ objectFit: "cover" }}
          />
          <div className="hero__visual-tag">Chantier réel — après nettoyage</div>
        </div>
      </div>
    </section>
  );
}
