import './Temoignages.css'

const avis = [
  {
    stars: 5,
    text: `Un sourire, une passion, c'est ce que nous offrent Audrey et Jérôme au Citrus. Une expérience gastronomique inoubliable à Dinard.`,
    author: 'Marie-Claire L.',
  },
  {
    stars: 5,
    text: `Des saveurs surprenantes, des produits d'une fraîcheur exceptionnelle. Le menu Citrus vaut chaque euro. Nous reviendrons !`,
    author: 'Thomas & Sophie B.',
  },
  {
    stars: 5,
    text: 'Cadre élégant, service attentionné, cuisine créative. Un vrai coup de cœur lors de notre séjour en Bretagne.',
    author: 'Éric R.',
  },
]

export default function Temoignages() {
  return (
    <section className="section temoignages">
      <div className="container">
        <div className="section-header">
          <span className="eyebrow eyebrow--center">Avis clients</span>
          <h2 className="section-title section-title--center temoignages__title">Ce qu'ils en disent</h2>
        </div>

        <div className="temoignages__grid">
          {avis.map((a, i) => (
            <blockquote key={i} className="temoignage">
              <div className="temoignage__stars">
                {'★'.repeat(a.stars)}
              </div>
              <p className="temoignage__text">« {a.text} »</p>
              <footer className="temoignage__author">— {a.author}</footer>
            </blockquote>
          ))}
        </div>
      </div>
    </section>
  )
}
