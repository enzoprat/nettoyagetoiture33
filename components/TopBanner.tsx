"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { site } from "@/data/site";

// Bandeau qui apparaît au scroll. Compact sur mobile, complet sur desktop.
export default function TopBanner() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setVisible(window.scrollY > 480);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <div
      className={`top-banner ${visible ? "is-visible" : ""}`}
      role="region"
      aria-label="Réponse rapide"
      aria-hidden={!visible}
    >
      <div className="container top-banner__inner">
        <span className="top-banner__pulse" aria-hidden />
        <span className="top-banner__text">
          <span className="top-banner__text--full">
            <strong>Réponse rapide</strong> — diagnostic gratuit, devis sans engagement
          </span>
          <span className="top-banner__text--short">
            <strong>Réponse rapide</strong> · devis gratuit
          </span>
        </span>
        <Link href="/devis-nettoyage-toiture-bordeaux" className="top-banner__cta">
          Devis →
        </Link>
        <a href={`tel:${site.phoneRaw}`} className="top-banner__phone">
          ☎ {site.phone}
        </a>
      </div>
    </div>
  );
}
