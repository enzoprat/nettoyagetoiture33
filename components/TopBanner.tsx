"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { site } from "@/data/site";

// Bandeau sticky qui apparaît au scroll : "Rappelé en 1h"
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
    <div className={`top-banner ${visible ? "is-visible" : ""}`} role="region" aria-label="Rappel rapide">
      <div className="container top-banner__inner">
        <span className="top-banner__pulse" aria-hidden />
        <span className="top-banner__text">
          <strong>Réponse rapide</strong> — diagnostic gratuit, devis sans engagement
        </span>
        <Link href="/devis-nettoyage-toiture-bordeaux" className="top-banner__cta">
          Être rappelé →
        </Link>
        <a href={`tel:${site.phoneRaw}`} className="top-banner__phone">
          ☎ {site.phone}
        </a>
      </div>
    </div>
  );
}
