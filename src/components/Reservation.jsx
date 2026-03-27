import { useState } from 'react'
import './Reservation.css'

export default function Reservation() {
  const [form, setForm] = useState({
    prenom: '', nom: '', email: '', telephone: '',
    date: '', heure: '', couverts: '', message: '', rgpd: false,
  })
  const [sent, setSent] = useState(false)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)

  const handle = e => {
    const { name, value, type, checked } = e.target
    setForm(f => ({ ...f, [name]: type === 'checkbox' ? checked : value }))
  }

  const submit = async e => {
    e.preventDefault()
    setLoading(true)
    setError(null)
    try {
      const res = await fetch('https://citrus-reservation.francecz35.workers.dev', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      })
      if (!res.ok) throw new Error('Erreur serveur')
      setSent(true)
    } catch {
      setError('Une erreur est survenue, veuillez réessayer ou nous contacter par téléphone.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <section className="reservation" id="reservation">
      {/* ── PHOTO FOND ──────────────────────────────────────────────────
          Photo d'ambiance pour le fond de la section réservation.
          Format recommandé : 1920×900px, paysage.
          Déposer dans : public/photos/reservation-bg.jpg
      ─────────────────────────────────────────────────────────────── */}
      <div className="reservation__bg photo-placeholder">
        <img src="/photos/reservation-bg.jpg" alt="" aria-hidden />
      </div>
      <div className="reservation__overlay" />

      <div className="reservation__inner container">

        {/* Infos */}
        <div className="reservation__info">
          <span className="eyebrow eyebrow--light">Réservation</span>
          <h2 className="section-title reservation__title">
            Réservez<br />votre table
          </h2>
          <p className="reservation__desc">
            Pour toute réservation de plus de 5 personnes,
            merci de nous contacter directement par téléphone.
          </p>

          <div className="reservation__contacts">
            <a href="tel:0290040354" className="contact-row">
              <span className="contact-row__icon">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                  <path d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07A19.5 19.5 0 013.07 10.8a19.79 19.79 0 01-3.07-8.68A2 2 0 012 2h3a2 2 0 012 1.72c.127.96.361 1.9.7 2.81a2 2 0 01-.45 2.11L6.09 9.91a16 16 0 006 6l1.27-1.27a2 2 0 012.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0122 16.92z"/>
                </svg>
              </span>
              02 90 04 03 54
            </a>
            <a href="mailto:citrusdinard@gmail.com" className="contact-row">
              <span className="contact-row__icon">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                  <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/>
                  <polyline points="22,6 12,13 2,6"/>
                </svg>
              </span>
              citrusdinard@gmail.com
            </a>
            <div className="contact-row">
              <span className="contact-row__icon">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                  <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0118 0z"/>
                  <circle cx="12" cy="10" r="3"/>
                </svg>
              </span>
              14 rue Yves Verney, 35800 Dinard
            </div>
          </div>
        </div>

        {/* Form */}
        <div className="reservation__form-wrap">
          {sent ? (
            <div className="form-success">
              <span className="form-success__icon">✓</span>
              <h3>Demande envoyée !</h3>
              <p>Nous vous confirmerons votre réservation dans les plus brefs délais.</p>
            </div>
          ) : (
            <form className="res-form" onSubmit={submit}>
              <div className="res-form__row">
                <div className="res-form__group">
                  <label htmlFor="prenom">Prénom</label>
                  <input id="prenom" name="prenom" type="text" placeholder="Jean" value={form.prenom} onChange={handle} required />
                </div>
                <div className="res-form__group">
                  <label htmlFor="nom">Nom</label>
                  <input id="nom" name="nom" type="text" placeholder="Dupont" value={form.nom} onChange={handle} required />
                </div>
              </div>
              <div className="res-form__row">
                <div className="res-form__group">
                  <label htmlFor="email">Email</label>
                  <input id="email" name="email" type="email" placeholder="jean@exemple.fr" value={form.email} onChange={handle} required />
                </div>
                <div className="res-form__group">
                  <label htmlFor="telephone">Téléphone</label>
                  <input id="telephone" name="telephone" type="tel" placeholder="06 12 34 56 78" value={form.telephone} onChange={handle} />
                </div>
              </div>
              <div className="res-form__row">
                <div className="res-form__group">
                  <label htmlFor="date">Date souhaitée</label>
                  <input id="date" name="date" type="date" value={form.date} onChange={handle} required />
                </div>
                <div className="res-form__group">
                  <label htmlFor="heure">Heure</label>
                  <select id="heure" name="heure" value={form.heure} onChange={handle} required>
                    <option value="">— Sélectionner —</option>
                    <optgroup label="Déjeuner">
                      {['12:00', '12:15', '12:30', '12:45', '13:00', '13:15', '13:30'].map(h => (
                        <option key={h} value={h}>{h}</option>
                      ))}
                    </optgroup>
                    <optgroup label="Dîner">
                      {['19:00', '19:15', '19:30', '19:45', '20:00', '20:15', '20:30', '20:45', '21:00'].map(h => (
                        <option key={h} value={h}>{h}</option>
                      ))}
                    </optgroup>
                  </select>
                </div>
              </div>
              <div className="res-form__row">
                <div className="res-form__group">
                  <label htmlFor="couverts">Couverts</label>
                  <select id="couverts" name="couverts" value={form.couverts} onChange={handle} required>
                    <option value="">— Sélectionner —</option>
                    {[1, 2, 3, 4, 5].map(n => (
                      <option key={n} value={n}>{n} {n === 1 ? 'personne' : 'personnes'}</option>
                    ))}
                  </select>
                </div>
              </div>
              <div className="res-form__group">
                <label htmlFor="message">Message (optionnel)</label>
                <textarea id="message" name="message" placeholder="Allergie, occasion spéciale…" rows={3} value={form.message} onChange={handle} />
              </div>
              <label className="res-form__checkbox">
                <input type="checkbox" name="rgpd" checked={form.rgpd} onChange={handle} required />
                <span>J'accepte que mes données soient utilisées pour traiter ma réservation.</span>
              </label>
              {error && <p className="res-form__error">{error}</p>}
              <button type="submit" className="btn btn--primary btn--full" disabled={loading}>
                {loading ? 'Envoi en cours…' : 'Envoyer ma demande'}
              </button>
              <p className="res-form__note">Votre réservation sera confirmée par nos soins.</p>
            </form>
          )}
        </div>
      </div>
    </section>
  )
}
