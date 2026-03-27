import { useState } from 'react'
import './Galerie.css'

/*
  ── PHOTOS GALERIE ──────────────────────────────────────────────────────
  Déposer vos photos dans public/photos/ avec les noms ci-dessous.
  Vous pouvez modifier les entrées du tableau pour ajouter / retirer des photos.
  Format recommandé : JPEG, min 800px côté court.
  ────────────────────────────────────────────────────────────────────────
*/
const photos = [
  { src: '/photos/galerie-1.jpg', alt: 'Notre cuisine', span: 'large' },
  { src: '/photos/galerie-2.jpg', alt: 'La salle' },
  { src: '/photos/galerie-3.jpg', alt: 'Un détail de plat' },
  { src: '/photos/galerie-4.jpg', alt: 'En cuisine' },
  { src: '/photos/galerie-5.jpg', alt: 'La terrasse', span: 'wide' },
  { src: '/photos/galerie-6.jpg', alt: 'Nos desserts' },
]

export default function Galerie() {
  const [lightbox, setLightbox] = useState(null)

  return (
    <section className="section galerie" id="galerie">
      <div className="container">
        <div className="section-header section-header--light">
          <span className="eyebrow eyebrow--center eyebrow--light">Galerie</span>
          <h2 className="section-title section-title--center">En images</h2>
        </div>

        <div className="galerie__grid">
          {photos.map((p, i) => (
            <button
              key={i}
              className={`galerie__item photo-placeholder ${p.span ? `galerie__item--${p.span}` : ''}`}
              onClick={() => setLightbox(p)}
              aria-label={`Voir : ${p.alt}`}
            >
              <img src={p.src} alt={p.alt} />
              <div className="galerie__hover">
                <span>{p.alt}</span>
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                  <path d="M15 3h6v6M9 21H3v-6M21 3l-7 7M3 21l7-7" />
                </svg>
              </div>
            </button>
          ))}
        </div>
      </div>

      {lightbox && (
        <div className="lightbox" onClick={() => setLightbox(null)}>
          <button className="lightbox__close" aria-label="Fermer">✕</button>
          <img
            src={lightbox.src}
            alt={lightbox.alt}
            className="lightbox__img photo-placeholder"
            onClick={e => e.stopPropagation()}
          />
          <p className="lightbox__caption">{lightbox.alt}</p>
        </div>
      )}
    </section>
  )
}
