import Link from "next/link";

export type LinkItem = { href: string; label: string };

export default function InternalLinks({
  title,
  items,
}: {
  title?: string;
  items: LinkItem[];
}) {
  if (!items.length) return null;
  return (
    <section>
      {title && <h3 style={{ marginBottom: "0.5rem" }}>{title}</h3>}
      <div className="internal-links">
        {items.map((l) => (
          <Link key={l.href} href={l.href}>{l.label} →</Link>
        ))}
      </div>
    </section>
  );
}
