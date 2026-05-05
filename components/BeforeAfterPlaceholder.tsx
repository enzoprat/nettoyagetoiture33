export default function BeforeAfterPlaceholder({
  beforeLabel = "Avant",
  afterLabel = "Après",
  caption = "Visuel à remplacer par une vraie photo de chantier.",
}: {
  beforeLabel?: string;
  afterLabel?: string;
  caption?: string;
}) {
  return (
    <div>
      <div className="beforeafter">
        <div className="beforeafter__item" aria-label="Photo avant intervention (placeholder)">
          {beforeLabel}
          <br />
          <small>(placeholder)</small>
        </div>
        <div className="beforeafter__item beforeafter__item--after" aria-label="Photo après intervention (placeholder)">
          {afterLabel}
          <br />
          <small>(placeholder)</small>
        </div>
      </div>
      <p className="muted" style={{ fontSize: "0.85rem", marginTop: "0.5rem" }}>{caption}</p>
    </div>
  );
}
