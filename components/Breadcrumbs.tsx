import Link from "next/link";

export type Crumb = { name: string; path?: string };

export default function Breadcrumbs({ items }: { items: Crumb[] }) {
  return (
    <nav className="breadcrumbs" aria-label="Fil d'Ariane">
      {items.map((c, i) => {
        const isLast = i === items.length - 1;
        return (
          <span key={i}>
            {i > 0 && <span className="sep" aria-hidden> / </span>}
            {isLast || !c.path ? (
              <span className="current">{c.name}</span>
            ) : (
              <Link href={c.path}>{c.name}</Link>
            )}
          </span>
        );
      })}
    </nav>
  );
}
