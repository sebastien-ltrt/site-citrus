import './Footer.css'

export default function Footer() {
  const year = new Date().getFullYear()

  return (
    <footer className="footer">
      <div className="container footer__grid">
        <div className="footer__brand">
          <p className="footer__logo">Le <em>Citrus</em></p>
          <p className="footer__tagline">
            Restaurant gastronomique au cœur de Dinard,<br />
            par Audrey & Jérôme.
          </p>
        </div>

        <div className="footer__col">
          <h4>Navigation</h4>
          <ul>
            {[
              ['Accueil', '#accueil'],
              ['Notre Histoire', '#histoire'],
              ['La Carte', '#carte'],
              ['Galerie', '#galerie'],
              ['Réserver', '#reservation'],
            ].map(([label, href]) => (
              <li key={href}><a href={href}>{label}</a></li>
            ))}
          </ul>
        </div>

        <div className="footer__col">
          <h4>Nous trouver</h4>
          <address>
            14, rue Yves Verney<br />
            35800 Dinard
          </address>
          <a href="tel:0290040354">02 90 04 03 54</a>
          <a href="mailto:citrusdinard@gmail.com">citrusdinard@gmail.com</a>
        </div>

        <div className="footer__col">
          <h4>Horaires</h4>
          <p>Mardi – Dimanche</p>
          <p>Midi &amp; Soir</p>
          <p className="footer__closed">Fermé le lundi</p>
        </div>
      </div>

      <div className="footer__bottom">
        <div className="container footer__bottom-inner">
          <p>© {year} Le Citrus — Dinard. Tous droits réservés.</p>
        </div>
      </div>
    </footer>
  )
}
