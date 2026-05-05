import Link from "next/link";

const items = [
  {
    href: "/nettoyage-toiture-bordeaux",
    icon: "🧽",
    title: "Nettoyage toiture",
    text: "Nettoyage doux adapté à chaque matériau pour retrouver une toiture saine et esthétique.",
  },
  {
    href: "/demoussage-toiture-bordeaux",
    icon: "🌿",
    title: "Démoussage",
    text: "Élimination des mousses et lichens, traitement biocide rémanent à effet prolongé.",
  },
  {
    href: "/traitement-hydrofuge-toiture-bordeaux",
    icon: "💧",
    title: "Hydrofuge",
    text: "Imperméabilisation longue durée, effet perlant, version incolore ou colorée.",
  },
  {
    href: "/prix-nettoyage-toiture-bordeaux",
    icon: "💶",
    title: "Prix & devis",
    text: "Comprendre les facteurs de prix, obtenir un devis détaillé sans engagement.",
  },
  {
    href: "/realisations",
    icon: "📷",
    title: "Réalisations",
    text: "Exemples de chantiers menés à Bordeaux et en Gironde, modèles à personnaliser.",
  },
  {
    href: "/devis-nettoyage-toiture-bordeaux",
    icon: "✉️",
    title: "Diagnostic gratuit",
    text: "Diagnostic toiture sur place, gratuit, suivi d'un devis détaillé.",
  },
];

export default function ServiceCards() {
  return (
    <div className="cards">
      {items.map((it) => (
        <Link key={it.href} href={it.href} className="card" aria-label={it.title}>
          <div className="card__icon" aria-hidden>{it.icon}</div>
          <h3>{it.title}</h3>
          <p>{it.text}</p>
          <span style={{ color: "var(--color-primary)", fontWeight: 700, marginTop: "auto" }}>
            En savoir plus →
          </span>
        </Link>
      ))}
    </div>
  );
}
