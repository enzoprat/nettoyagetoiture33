import Link from "next/link";
import BeforeAfter, { type BeforeAfterPair } from "./BeforeAfter";
import BeforeAfterPlaceholder from "./BeforeAfterPlaceholder";

type Props = {
  zone: string;
  roofType?: string;
  problem?: string;
  method?: string;
  ctaHref?: string;
  ctaLabel?: string;
  pair?: BeforeAfterPair; // si fournie, affiche les vraies photos
};

export default function LocalProofSection({
  zone,
  roofType = "Tuile mécanique",
  problem = "Mousse importante côté nord, lichens en arêtes.",
  method = "Brossage doux, basse pression, anti-mousse rémanent. Hydrofuge en option.",
  ctaHref = "/devis-nettoyage-toiture-bordeaux",
  ctaLabel = "Devis gratuit pour ma toiture",
  pair,
}: Props) {
  return (
    <section className="local-proof" aria-label="Preuve locale">
      <div>
        {pair ? (
          <BeforeAfter pair={pair} caption="Chantier réel — avant et après." />
        ) : (
          <BeforeAfterPlaceholder caption="Photos d'illustration." />
        )}
      </div>
      <div>
        <h3>Exemple type d'intervention — {zone}</h3>
        <ul>
          <li><strong>Type de toiture :</strong> {roofType}</li>
          <li><strong>Problème constaté :</strong> {problem}</li>
          <li><strong>Méthode utilisée :</strong> {method}</li>
        </ul>
        <Link href={ctaHref} className="btn btn--primary">{ctaLabel}</Link>
      </div>
    </section>
  );
}
