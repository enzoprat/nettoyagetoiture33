import { site } from "@/data/site";

// Badge avis : ne s'affiche que si vous avez de VRAIS avis branchés (zéro fake).
export default function ReviewsBadge({ inline = false }: { inline?: boolean }) {
  const r = site.reviews;
  if (!r.source || r.count === 0 || r.rating === 0) return null;

  const stars = "★".repeat(Math.round(r.rating)) + "☆".repeat(5 - Math.round(r.rating));
  const sourceLabel = r.source === "google" ? "Google" : "Trustpilot";

  const content = (
    <>
      <span className="reviews-badge__stars" aria-hidden>{stars}</span>
      <span>
        <strong>{r.rating}/5</strong> sur {r.count} avis {sourceLabel}
      </span>
    </>
  );

  if (r.url) {
    return (
      <a href={r.url} target="_blank" rel="noopener noreferrer" className={`reviews-badge ${inline ? "reviews-badge--inline" : ""}`}>
        {content}
      </a>
    );
  }
  return <span className={`reviews-badge ${inline ? "reviews-badge--inline" : ""}`}>{content}</span>;
}
