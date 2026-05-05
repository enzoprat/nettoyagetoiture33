import Link from "next/link";
import Breadcrumbs from "@/components/Breadcrumbs";
import EmergencyIntentBlock from "@/components/EmergencyIntentBlock";
import TrustBadges from "@/components/TrustBadges";
import ContactForm from "@/components/ContactForm";
import FAQAccordion from "@/components/FAQAccordion";
import JsonLd from "@/components/JsonLd";
import { buildMetadata } from "@/lib/metadata";
import { breadcrumbSchema, localBusinessSchema, faqSchema } from "@/lib/schema";
import { site } from "@/data/site";

const SLUG = "nettoyage-toiture-urgent-bordeaux";

export const metadata = buildMetadata({
  title: "Nettoyage toiture urgent Bordeaux | Intervention rapide",
  description:
    "Nettoyage de toiture urgent à Bordeaux : risque d'infiltration, mousse épaisse, gouttières bouchées. Intervention rapide, diagnostic prioritaire.",
  path: `/${SLUG}`,
});

const faq = [
  { q: "C'est vraiment urgent dans mon cas ?", a: "Si vous voyez une auréole au plafond, des gouttières qui débordent ou une mousse très épaisse, oui. Plus on temporise, plus le coût et l'ampleur des travaux augmentent." },
  { q: "Quel est le délai d'intervention en urgence ?", a: "Variable selon météo et planning, mais un diagnostic prioritaire peut être organisé sous quelques jours, parfois plus vite." },
  { q: "Pouvez-vous intervenir en cas d'infiltration active ?", a: "Sur étude. La priorité est de stopper l'infiltration : bâchage, repérage du point d'entrée, réparation immédiate si possible. Le nettoyage complet vient ensuite." },
  { q: "Est-ce plus cher en urgence ?", a: "Pas systématiquement. Les coûts dépendent surtout de l'ampleur réelle du chantier. Une intervention rapide peut au contraire éviter des travaux beaucoup plus lourds." },
  { q: "Comment vous joindre rapidement ?", a: "Par téléphone direct, ou via le formulaire ci-dessous. Nous rappelons en priorité les demandes signalées comme urgentes." },
];

export default function Page() {
  return (
    <>
      <div className="container">
        <Breadcrumbs items={[{ name: "Accueil", path: "/" }, { name: "Urgence toiture" }]} />
      </div>

      <section className="section" style={{ paddingTop: 0 }}>
        <div className="container">
          <h1>Nettoyage de toiture urgent à Bordeaux</h1>
          <p className="lead">
            Mousse épaisse, gouttières bouchées, début d'infiltration ? N'attendez pas que les
            dégâts s'aggravent. Notre équipe priorise les diagnostics signalés comme urgents.
          </p>
          <TrustBadges
            badges={[
              "Réponse rapide",
              "Diagnostic prioritaire",
              "Bordeaux & Gironde",
              "Devis gratuit",
            ]}
          />
          <div style={{ display: "flex", flexWrap: "wrap", gap: "0.75rem", marginTop: "1rem" }}>
            <a href={`tel:${site.phoneRaw}`} className="btn btn--accent btn--lg">
              ☎ Appeler maintenant
            </a>
            <Link href="#formulaire" className="btn btn--ghost btn--lg">
              Demande prioritaire
            </Link>
          </div>
        </div>
      </section>

      <section className="section section--alt">
        <div className="container container--narrow">
          <h2>Quand parle-t-on d'urgence ?</h2>
          <ul>
            <li><strong>Signes d'infiltration :</strong> auréole au plafond, traces d'humidité sous combles, peinture qui cloque.</li>
            <li><strong>Mousse très épaisse :</strong> coussinets visibles à plusieurs centaines de mètres.</li>
            <li><strong>Gouttières débordantes :</strong> signe d'obstruction sévère qui peut endommager les façades.</li>
            <li><strong>Tuiles déplacées ou cassées :</strong> à traiter avant la prochaine pluie soutenue.</li>
            <li><strong>Vente imminente :</strong> vous devez livrer une toiture présentable.</li>
          </ul>
          <EmergencyIntentBlock />
        </div>
      </section>

      <section className="section">
        <div className="container container--narrow">
          <h2>Comment se passe une intervention urgente</h2>
          <ol>
            <li><strong>Premier contact rapide</strong> : appel ou formulaire prioritaire. Échange court pour qualifier la situation.</li>
            <li><strong>Diagnostic prioritaire</strong> sous quelques jours selon disponibilités.</li>
            <li><strong>Mesures conservatoires</strong> si nécessaire (bâchage, sécurisation).</li>
            <li><strong>Devis détaillé</strong> avec planning d'intervention.</li>
            <li><strong>Intervention complète</strong> dès que les conditions le permettent.</li>
          </ol>
        </div>
      </section>

      <section className="section section--alt" id="formulaire">
        <div className="container container--narrow">
          <h2>Demande prioritaire</h2>
          <p>Précisez clairement la nature de l'urgence dans le message. Réponse en priorité.</p>
          <ContactForm defaultBesoin="diagnostic" />
        </div>
      </section>

      <section className="section">
        <div className="container container--narrow">
          <h2>Questions fréquentes — urgence</h2>
          <FAQAccordion items={faq} idPrefix="faq-urgence" />
        </div>
      </section>

      <JsonLd
        data={[
          localBusinessSchema(),
          faqSchema(faq),
          breadcrumbSchema([
            { name: "Accueil", path: "/" },
            { name: "Urgence toiture", path: `/${SLUG}` },
          ]),
        ]}
      />
    </>
  );
}
