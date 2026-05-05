import Link from "next/link";
import { site } from "@/data/site";

export default function EmergencyIntentBlock() {
  return (
    <aside className="emergency" aria-label="Situation urgente ou semi-urgente">
      <h3>Toiture très encrassée, mousse épaisse, gouttières bouchées ?</h3>
      <p>
        Si vous suspectez un risque d'infiltration ou si l'état est avancé,
        n'attendez pas que l'hiver arrive. Un diagnostic rapide permet de
        prioriser les bonnes actions.
      </p>
      <div style={{ display: "flex", flexWrap: "wrap", gap: "0.5rem" }}>
        <a href={`tel:${site.phoneRaw}`} className="btn btn--accent">☎ Appeler maintenant</a>
        <Link href="/devis-nettoyage-toiture-bordeaux" className="btn btn--ghost">Diagnostic gratuit</Link>
      </div>
    </aside>
  );
}
