import Link from "next/link";
import { site } from "@/data/site";
import { cities, cityPath } from "@/data/cities";
import { quartiers, quartierPath } from "@/data/quartiers";

export default function Footer() {
  const topCities = cities.filter((c) => c.zone === "Bordeaux Métropole").slice(0, 6);
  const topQuartiers = quartiers.slice(0, 4);

  return (
    <footer className="site-footer">
      <div className="container">
        <div className="site-footer__grid">
          <div>
            <h4>{site.name}</h4>
            <p style={{ color: "#cdd6da", fontSize: "0.9rem", marginTop: 0 }}>
              Nettoyage, démoussage et traitement hydrofuge de toiture à Bordeaux et en Gironde.
              Méthode douce, devis gratuit, intervention rapide.
            </p>
            <p style={{ marginTop: "1rem" }}>
              <a href={`tel:${site.phoneRaw}`}><strong>☎ {site.phone}</strong></a>
              <br />
              <a href={`mailto:${site.email}`}>{site.email}</a>
            </p>
          </div>

          <div>
            <h4>Services</h4>
            <Link href="/nettoyage-toiture-bordeaux">Nettoyage toiture</Link>
            <Link href="/demoussage-toiture-bordeaux">Démoussage toiture</Link>
            <Link href="/traitement-hydrofuge-toiture-bordeaux">Hydrofuge toiture</Link>
            <Link href="/prix-nettoyage-toiture-bordeaux">Prix</Link>
            <Link href="/devis-nettoyage-toiture-bordeaux">Devis gratuit</Link>
            <Link href="/nettoyage-toiture-urgent-bordeaux">Urgence toiture</Link>
            <Link href="/nettoyage-toiture-gironde">Nettoyage en Gironde</Link>
          </div>

          <div>
            <h4>Zones</h4>
            {topCities.map((c) => (
              <Link key={c.slug} href={cityPath(c.slug)}>{c.name}</Link>
            ))}
            <Link href="/quartiers-bordeaux"><em>Quartiers de Bordeaux →</em></Link>
            {topQuartiers.map((q) => (
              <Link key={q.slug} href={quartierPath(q.slug)} style={{ paddingLeft: "0.75rem" }}>
                Bordeaux {q.name}
              </Link>
            ))}
            <Link href="/nettoyage-toiture-gironde"><em>Toutes les zones →</em></Link>
          </div>

          <div>
            <h4>Ressources</h4>
            <Link href="/guide">Guides</Link>
            <Link href="/problemes">Problèmes courants</Link>
            <Link href="/comparatifs">Comparatifs</Link>
            <Link href="/realisations">Réalisations</Link>
            <Link href="/faq">FAQ</Link>
            <Link href="/a-propos">À propos</Link>
            <Link href="/equipe">Notre équipe</Link>
            <Link href="/certifications-assurances">Certifications & assurances</Link>
            <Link href="/contact">Contact</Link>
          </div>
        </div>
        <div className="site-footer__bottom">
          <span>
            © {new Date().getFullYear()} {site.name}. Tous droits réservés.
            {" · "}
            <Link href="/mentions-legales">Mentions légales</Link>
            {" · "}
            <Link href="/politique-confidentialite">Confidentialité</Link>
          </span>
          <span>Site optimisé pour Bordeaux et la Gironde.</span>
        </div>
      </div>
    </footer>
  );
}
