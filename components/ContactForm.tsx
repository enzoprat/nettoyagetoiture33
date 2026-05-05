"use client";

import { useState } from "react";

// TODO d'intégration : brancher ce formulaire à
//  - une route API Next.js (/api/contact) qui envoie un email via Resend, SendGrid, Mailjet
//  - ou Formspree, EmailJS, Web3Forms si vous voulez du sans-backend
//  - ou un webhook Make / Zapier
// Pour l'instant : log console + message de remerciement, à remplacer.

export default function ContactForm({ defaultBesoin }: { defaultBesoin?: string }) {
  const [submitted, setSubmitted] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setSubmitting(true);
    const formData = new FormData(e.currentTarget);
    const data = Object.fromEntries(formData.entries());
    // TODO : remplacer par fetch('/api/contact', { method: 'POST', body: JSON.stringify(data) })
    // eslint-disable-next-line no-console
    console.log("Demande de devis :", data);
    await new Promise((r) => setTimeout(r, 400));
    setSubmitting(false);
    setSubmitted(true);
  }

  if (submitted) {
    return (
      <div className="form" role="status">
        <h3 style={{ marginTop: 0 }}>Merci, votre demande est enregistrée.</h3>
        <p className="muted">
          Nous revenons vers vous rapidement. En cas d'urgence, n'hésitez pas à nous appeler directement.
        </p>
      </div>
    );
  }

  return (
    <form className="form" onSubmit={onSubmit}>
      <div className="form__row form__row--2">
        <div>
          <label htmlFor="name">Nom et prénom</label>
          <input id="name" name="name" type="text" required autoComplete="name" />
        </div>
        <div>
          <label htmlFor="phone">Téléphone</label>
          <input id="phone" name="phone" type="tel" required autoComplete="tel" />
        </div>
      </div>

      <div className="form__row form__row--2">
        <div>
          <label htmlFor="email">Email</label>
          <input id="email" name="email" type="email" required autoComplete="email" />
        </div>
        <div>
          <label htmlFor="city">Ville d'intervention</label>
          <input id="city" name="city" type="text" required placeholder="Bordeaux, Mérignac, Pessac…" />
        </div>
      </div>

      <div className="form__row form__row--2">
        <div>
          <label htmlFor="besoin">Type de besoin</label>
          <select id="besoin" name="besoin" defaultValue={defaultBesoin || "nettoyage"} required>
            <option value="nettoyage">Nettoyage de toiture</option>
            <option value="demoussage">Démoussage</option>
            <option value="hydrofuge">Traitement hydrofuge</option>
            <option value="diagnostic">Diagnostic toiture</option>
            <option value="autre">Autre / je ne sais pas</option>
          </select>
        </div>
        <div>
          <label htmlFor="surface">Surface approximative (m²)</label>
          <input id="surface" name="surface" type="text" placeholder="Optionnel — si vous savez" inputMode="numeric" />
        </div>
      </div>

      <div className="form__row">
        <div>
          <label htmlFor="message">Votre message</label>
          <textarea
            id="message"
            name="message"
            placeholder="Décrivez votre toiture (matériau, état, signes visibles), précisez vos contraintes éventuelles."
          />
        </div>
      </div>

      <button type="submit" className="btn btn--accent btn--lg btn--block" disabled={submitting}>
        {submitting ? "Envoi en cours…" : "Demander mon devis gratuit"}
      </button>
      <p className="form__note">
        Sans engagement. Vos données ne sont utilisées que pour vous recontacter.
      </p>
    </form>
  );
}
