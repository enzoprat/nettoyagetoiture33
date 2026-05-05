import Link from "next/link";
import { buildMetadata } from "@/lib/metadata";

export const metadata = buildMetadata({
  title: "Page non trouvée",
  description: "Cette page n'existe pas. Retournez à l'accueil ou explorez nos services.",
  path: "/404",
});

export default function NotFound() {
  return (
    <section className="section">
      <div className="container container--narrow center">
        <h1>Page non trouvée</h1>
        <p className="lead">
          Cette page n'existe pas ou a été déplacée. Pas de panique : l'essentiel est juste à côté.
        </p>
        <p style={{ display: "flex", gap: "0.75rem", justifyContent: "center", flexWrap: "wrap" }}>
          <Link href="/" className="btn btn--primary">Retour à l'accueil</Link>
          <Link href="/devis-nettoyage-toiture-bordeaux" className="btn btn--accent">Demander un devis</Link>
          <Link href="/contact" className="btn btn--ghost">Nous contacter</Link>
        </p>
      </div>
    </section>
  );
}
