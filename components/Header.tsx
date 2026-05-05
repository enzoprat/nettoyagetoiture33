"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { site } from "@/data/site";

const navItems = [
  { href: "/nettoyage-toiture-bordeaux", label: "Nettoyage" },
  { href: "/demoussage-toiture-bordeaux", label: "Démoussage" },
  { href: "/traitement-hydrofuge-toiture-bordeaux", label: "Hydrofuge" },
  { href: "/quartiers-bordeaux", label: "Quartiers Bordeaux" },
  { href: "/comparatifs", label: "Comparatifs" },
  { href: "/realisations", label: "Réalisations" },
  { href: "/prix-nettoyage-toiture-bordeaux", label: "Prix" },
  { href: "/guide", label: "Guides" },
  { href: "/problemes", label: "Problèmes" },
  { href: "/faq", label: "FAQ" },
  { href: "/a-propos", label: "À propos" },
  { href: "/contact", label: "Contact" },
];

export default function Header() {
  const [open, setOpen] = useState(false);

  // Bloque le scroll du body quand le menu est ouvert
  useEffect(() => {
    if (open) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  // Ferme le menu au passage en desktop
  useEffect(() => {
    const onResize = () => {
      if (window.innerWidth >= 1024) setOpen(false);
    };
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, []);

  return (
    <>
      <header className="site-header">
        <div className="container site-header__inner">
          <Link
            href="/"
            className="site-header__logo"
            aria-label="Nettoyage Toiture 33 — Accueil"
            onClick={() => setOpen(false)}
          >
            <span className="dot" /> Nettoyage Toiture 33
          </Link>

          <nav className="site-header__nav" aria-label="Navigation principale">
            <Link href="/nettoyage-toiture-bordeaux">Nettoyage</Link>
            <Link href="/demoussage-toiture-bordeaux">Démoussage</Link>
            <Link href="/traitement-hydrofuge-toiture-bordeaux">Hydrofuge</Link>
            <Link href="/quartiers-bordeaux">Quartiers</Link>
            <Link href="/comparatifs">Comparatifs</Link>
            <Link href="/prix-nettoyage-toiture-bordeaux">Prix</Link>
          </nav>

          <div className="site-header__cta">
            <a
              href={`tel:${site.phoneRaw}`}
              className="site-header__phone"
              aria-label={`Appeler ${site.phone}`}
            >
              <span aria-hidden>☎</span> {site.phone}
            </a>
            <Link href="/devis-nettoyage-toiture-bordeaux" className="btn btn--primary site-header__cta-btn">
              Devis gratuit
            </Link>
            <button
              type="button"
              className="hamburger"
              aria-label={open ? "Fermer le menu" : "Ouvrir le menu"}
              aria-expanded={open}
              aria-controls="mobile-drawer"
              onClick={() => setOpen((v) => !v)}
            >
              <span className={`hamburger__lines ${open ? "is-open" : ""}`} aria-hidden>
                <span /><span /><span />
              </span>
            </button>
          </div>
        </div>
      </header>

      {/* Drawer mobile */}
      <div
        className={`mobile-drawer ${open ? "is-open" : ""}`}
        id="mobile-drawer"
        role="dialog"
        aria-modal="true"
        aria-label="Menu de navigation"
      >
        <div className="mobile-drawer__backdrop" onClick={() => setOpen(false)} aria-hidden />
        <nav className="mobile-drawer__panel" aria-label="Navigation mobile">
          <div className="mobile-drawer__head">
            <span className="site-header__logo">
              <span className="dot" /> Nettoyage Toiture 33
            </span>
            <button
              type="button"
              className="mobile-drawer__close"
              aria-label="Fermer le menu"
              onClick={() => setOpen(false)}
            >
              ×
            </button>
          </div>

          <ul className="mobile-drawer__list">
            {navItems.map((it) => (
              <li key={it.href}>
                <Link href={it.href} onClick={() => setOpen(false)}>
                  {it.label}
                </Link>
              </li>
            ))}
          </ul>

          <div className="mobile-drawer__cta">
            <Link
              href="/devis-nettoyage-toiture-bordeaux"
              className="btn btn--accent btn--block btn--lg"
              onClick={() => setOpen(false)}
            >
              Demander un devis gratuit
            </Link>
            <a
              href={`tel:${site.phoneRaw}`}
              className="btn btn--ghost btn--block"
              onClick={() => setOpen(false)}
              style={{ marginTop: 8 }}
            >
              ☎ {site.phone}
            </a>
          </div>
        </nav>
      </div>
    </>
  );
}
