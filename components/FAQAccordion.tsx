type Item = { q: string; a: string };

export default function FAQAccordion({ items, idPrefix = "faq" }: { items: Item[]; idPrefix?: string }) {
  return (
    <div className="faq">
      {items.map((it, idx) => (
        <details key={idx} id={`${idPrefix}-${idx}`}>
          <summary>{it.q}</summary>
          <div>{it.a}</div>
        </details>
      ))}
    </div>
  );
}
