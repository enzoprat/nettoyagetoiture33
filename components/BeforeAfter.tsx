import Image from "next/image";

export type BeforeAfterPair = {
  before: string;
  after: string;
  alt: string; // contexte commun aux deux images, ex : "Démoussage toiture tuile canal Mérignac"
};

export default function BeforeAfter({
  pair,
  caption,
  priority = false,
}: {
  pair: BeforeAfterPair;
  caption?: string;
  priority?: boolean;
}) {
  return (
    <figure className="ba-figure">
      <div className="ba-grid">
        <div className="ba-item">
          <div className="ba-tag ba-tag--before">Avant</div>
          <Image
            src={pair.before}
            alt={`Avant — ${pair.alt}`}
            width={1200}
            height={1600}
            sizes="(min-width: 768px) 50vw, 100vw"
            quality={75}
            priority={priority}
            placeholder="empty"
          />
        </div>
        <div className="ba-item">
          <div className="ba-tag ba-tag--after">Après</div>
          <Image
            src={pair.after}
            alt={`Après — ${pair.alt}`}
            width={1200}
            height={1600}
            sizes="(min-width: 768px) 50vw, 100vw"
            quality={78}
            priority={priority}
            placeholder="empty"
          />
        </div>
      </div>
      {caption && <figcaption className="ba-caption">{caption}</figcaption>}
    </figure>
  );
}
