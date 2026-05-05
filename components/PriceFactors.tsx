const factors = [
  { title: "Surface", text: "Plus la toiture est grande, plus le temps et les produits sont mobilisés." },
  { title: "Pente", text: "Une pente forte demande plus d'équipement de sécurité et ralentit l'intervention." },
  { title: "Accessibilité", text: "Échelle, échafaudage, nacelle : selon le contexte, les moyens d'accès varient." },
  { title: "État de la toiture", text: "Encrassement léger ou très épais : le travail change considérablement." },
  { title: "Matériau", text: "Tuile canal, mécanique, ardoise, fibrociment : la méthode et les produits diffèrent." },
  { title: "Traitement choisi", text: "Nettoyage seul, ajout d'un anti-mousse rémanent, ajout d'un hydrofuge." },
];

export default function PriceFactors() {
  return (
    <div className="price-factors">
      {factors.map((f) => (
        <div key={f.title}>
          <h4>{f.title}</h4>
          <p>{f.text}</p>
        </div>
      ))}
    </div>
  );
}
