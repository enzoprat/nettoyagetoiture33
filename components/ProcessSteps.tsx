type Step = { title: string; text: string };

const defaultSteps: Step[] = [
  { title: "Diagnostic", text: "Visite gratuite, analyse du matériau, de l'état et de l'accessibilité." },
  { title: "Protection des abords", text: "Bâchage, sécurisation des descentes EP et de la végétation." },
  { title: "Nettoyage doux", text: "Brossage et basse pression adaptés, sans agresser les tuiles." },
  { title: "Anti-mousse rémanent", text: "Application d'un biocide à effet prolongé pour limiter la repousse." },
  { title: "Hydrofuge (option)", text: "Imperméabilisation longue durée, incolore ou colorée." },
  { title: "Contrôle final", text: "Vérification, photos avant/après, conseils d'entretien." },
];

export default function ProcessSteps({ steps }: { steps?: Step[] }) {
  const list = steps || defaultSteps;
  return (
    <div className="steps">
      {list.map((s, i) => (
        <div key={i} className="step">
          <span className="step__num">{i + 1}</span>
          <h4>{s.title}</h4>
          <p>{s.text}</p>
        </div>
      ))}
    </div>
  );
}
