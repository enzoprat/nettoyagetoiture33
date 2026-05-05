import Link from "next/link";
import { site } from "@/data/site";

export default function Header() {
  return (
    <header className="site-header">
      <div className="container site-header__inner">
        <Link href="/" className="site-header__logo" aria-label="Nettoyage Toiture 33 — Accueil">
          <span className="dot" /> Nettoyage Toiture 33
        </Link>
        <nav className="site-header__nav" aria-label="Navigation principale">
          <Link href="/nettoyage-toiture-bordeaux">Nettoyage</Link>
          <Link href="/demoussage-toiture-bordeaux">Démoussage</Link>
          <Link href="/traitement-hydrofuge-toiture-bordeaux">Hydrofuge</Link>
          <Link href="/quartiers-bordeaux">Quartiers</Link>
          <Link href="/comparatifs">Comparatifs</Link>
          <Link href="/realisations">Réalisations</Link>
          <Link href="/prix-nettoyage-toiture-bordeaux">Prix</Link>
        </nav>
        <div className="site-header__cta">
          <a href={`tel:${site.phoneRaw}`} className="site-header__phone" aria-label={`Appeler ${site.phone}`}>
            <span aria-hidden>☎</span> {site.phone}
          </a>
          <Link href="/devis-nettoyage-toiture-bordeaux" className="btn btn--primary">
            Devis gratuit
          </Link>
        </div>
      </div>
    </header>
  );
}
