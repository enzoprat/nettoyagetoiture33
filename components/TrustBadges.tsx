import { site } from "@/data/site";

export default function TrustBadges({ badges }: { badges?: string[] }) {
  const list = badges || site.trustBadges;
  return (
    <div className="trust-row" role="list">
      {list.map((b) => (
        <span className="badge" key={b} role="listitem">✓ {b}</span>
      ))}
    </div>
  );
}
