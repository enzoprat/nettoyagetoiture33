import Link from "next/link";

const items = [
  { icon: "📐", title: "Surface", text: "Surface au sol et de couverture." },
  { icon: "📏", title: "Pente", text: "Plus la pente est forte, plus l'intervention est délicate." },
  { icon: "🪜", title: "Accessibilité", text: "Échelle, échafaudage, nacelle." },
  { icon: "🧱", title: "État de la toiture", text: "Léger encrassement ou mousse épaisse." },
  { icon: "🏠", title: "Matériau", text: "Tuile canal, mécanique, ardoise, fibrociment." },
  { icon: "🛠️", title: "Traitement", text: "Nettoyage seul, anti-mousse rémanent, hydrofuge." },
];

export default function PriceEstimatorBlock() {
  return (
    <section>
      <h2>Comment se calcule le prix de votre nettoyage de toiture</h2>
      <p className="lead">
        Pas de prix ferme par téléphone : trop de paramètres entrent en jeu.
        Voici les éléments concrets qui font varier votre devis.
      </p>
      <div className="cards">
        {items.map((it) => (
          <div key={it.title} className="card">
            <div className="card__icon" aria-hidden>{it.icon}</div>
            <h3>{it.title}</h3>
            <p>{it.text}</p>
          </div>
        ))}
      </div>
      <p style={{ marginTop: "1.5rem" }}>
        <Link href="/devis-nettoyage-toiture-bordeaux" className="btn btn--accent">
          Obtenir une estimation gratuite
        </Link>
      </p>
    </section>
  );
}
