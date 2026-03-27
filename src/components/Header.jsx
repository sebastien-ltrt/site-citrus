import { useState, useEffect } from 'react'
import './Header.css'

const links = [
  { label: 'Accueil', href: '#accueil' },
  { label: 'Notre Histoire', href: '#histoire' },
  { label: 'La Carte', href: '#carte' },
  { label: 'Galerie', href: '#galerie' },
]

export default function Header() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const close = () => setOpen(false)

  return (
    <header className={`header ${scrolled ? 'header--scrolled' : ''}`}>
      <div className="header__inner container">
        <a href="#accueil" className="header__logo" onClick={close}>
          Le <em>Citrus</em>
        </a>

        <nav className={`header__nav ${open ? 'header__nav--open' : ''}`}>
          {links.map(l => (
            <a key={l.href} href={l.href} className="header__link" onClick={close}>
              {l.label}
            </a>
          ))}
          <a href="#reservation" className="header__cta" onClick={close}>
            Réserver
          </a>
        </nav>

        <button
          className={`header__burger ${open ? 'header__burger--open' : ''}`}
          onClick={() => setOpen(v => !v)}
          aria-label="Menu"
        >
          <span /><span /><span />
        </button>
      </div>
    </header>
  )
}
