import './Histoire.css'

export default function Histoire() {
  return (
    <section className="section histoire" id="histoire">
      <div className="container histoire__grid">

        <div className="histoire__photos">
          {/* ── PHOTO SALLE ─────────────────────────────────────────────
              Photo de la salle principale du restaurant.
              Format recommandé : portrait 3:4, min 800×1067px.
              Déposer dans : public/photos/salle.jpg
          ─────────────────────────────────────────────────────────── */}
          <div className="histoire__photo histoire__photo--main photo-placeholder">
            <img src="/photos/salle.jpg" alt="La salle du Citrus" />
            <span className="photo-tag">La salle</span>
          </div>

          {/* ── PHOTO AMBIANCE ──────────────────────────────────────────
              Photo d'un détail ou de l'ambiance (table dressée, décor…).
              Format recommandé : carré 1:1, min 600×600px.
              Déposer dans : public/photos/ambiance.jpg
          ─────────────────────────────────────────────────────────── */}
          <div className="histoire__photo histoire__photo--accent photo-placeholder">
            <img src="/photos/ambiance.jpg" alt="Ambiance du Citrus" />
            <span className="photo-tag">L'ambiance</span>
          </div>

          <div className="histoire__badge">
            <span>Depuis<br />Dinard</span>
          </div>
        </div>

        <div className="histoire__text">
          <span className="eyebrow">Notre Histoire</span>
          <h2 className="section-title">
            Un sourire,<br />une passion
          </h2>
          <p className="histoire__lead">
            Audrey et Jérôme vous accueillent au Citrus, au cœur de Dinard,
            dans une atmosphère chaleureuse où la gastronomie devient un art de vivre.
          </p>
          <p>
            Chaque assiette reflète un engagement sincère : valoriser les produits
            de saison et de proximité, sublimer les saveurs avec créativité et précision.
            Une cuisine généreuse, toujours en mouvement, qui fait honneur à la mer
            et aux terres bretonnes.
          </p>

          <div className="histoire__stats">
            <div className="stat">
              <span className="stat__number">2</span>
              <span className="stat__label">Passionnés en cuisine</span>
            </div>
            <div className="stat">
              <span className="stat__number">100%</span>
              <span className="stat__label">Produits frais</span>
            </div>
            <div className="stat">
              <span className="stat__number">★★★★★</span>
              <span className="stat__label">Avis clients</span>
            </div>
          </div>

          <a href="#reservation" className="btn btn--dark">Réserver une table</a>
        </div>
      </div>
    </section>
  )
}
