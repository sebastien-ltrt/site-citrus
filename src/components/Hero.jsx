import './Hero.css'

export default function Hero() {
  return (
    <section className="hero" id="accueil">
      {/* ── PHOTO HERO ─────────────────────────────────────────────────
          Remplacer par votre photo principale du restaurant ou d'un plat.
          Format recommandé : 1920×1080px minimum, format paysage.
          Déposer le fichier dans : public/photos/hero.jpg
      ─────────────────────────────────────────────────────────────── */}
      <div className="hero__bg photo-placeholder">
        <img src="/photos/hero.jpg" alt="Le Citrus — Dinard" className="hero__bg-img" />
      </div>
      <div className="hero__overlay" />

      <div className="hero__content container">
        <p className="hero__eyebrow">Restaurant · Dinard</p>
        <h1 className="hero__title">
          Une cuisine<br />
          <em>d'exception</em>
        </h1>
        <p className="hero__quote">
          « Je vais, dans mon ardeur poétique et divine,<br />
          mettre au rang des beaux arts celui de la cuisine. »
        </p>
        <div className="hero__actions">
          <a href="#reservation" className="btn btn--primary">Réserver une table</a>
          <a href="#carte" className="btn btn--ghost">Découvrir la carte</a>
        </div>
      </div>

      <a href="#histoire" className="hero__scroll" aria-label="Défiler">
        <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
          <path d="M12 5v14M5 12l7 7 7-7" />
        </svg>
      </a>
    </section>
  )
}
