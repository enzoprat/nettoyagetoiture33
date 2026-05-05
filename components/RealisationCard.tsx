import Link from "next/link";
import Image from "next/image";
import type { Realisation } from "@/data/realisations";

export default function RealisationCard({ r }: { r: Realisation }) {
  return (
    <Link href={`/realisations/${r.slug}`} className="card realisation-card" aria-label={r.title}>
      <div className="realisation-card__media">
        <Image
          src={r.photoAfter}
          alt={`Après — ${r.photoAlt}`}
          width={800}
          height={600}
          sizes="(min-width: 1000px) 33vw, (min-width: 640px) 50vw, 100vw"
          quality={70}
        />
        <span className="ba-tag ba-tag--after">Après</span>
      </div>
      <h3 style={{ marginTop: "0.5rem" }}>{r.h1}</h3>
      <p>{r.problem}</p>
      <span style={{ color: "var(--color-primary)", fontWeight: 700, marginTop: "auto" }}>
        Voir le détail →
      </span>
    </Link>
  );
}
