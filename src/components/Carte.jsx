import { useState, useRef } from 'react'
import './Carte.css'

/* ── Data (menu réel du Citrus) ───────────────────────────────────── */

const tabList = [
  { id: 'entrees',  label: 'Entrées'  },
  { id: 'plats',    label: 'Plats'    },
  { id: 'desserts', label: 'Desserts' },
  { id: 'boissons', label: 'Boissons' },
  { id: 'menus',    label: 'Menus'    },
]

const entrees = [
  { name: 'Mousse de chèvre',           desc: `Concombre, betteraves, basilic, dressing citronné` },
  { name: 'Couteaux au beurre',          desc: `Zestes d'orange, herbes fraîches` },
  { name: 'Tartare de crevettes roses',  desc: `Kaki, grenade, aneth, mousse au citron vert` },
  { name: `Foie gras de canard`,         desc: `Cognac, marmelade d'orange` },
  { name: `Rillettes de haddock`,        desc: `Pommes de terre, noix, oignons marinés` },
]

const plats = [
  { name: 'Rognons de veau',       desc: 'Sauce foie gras, pommes de terre grenailles' },
  { name: 'Bar rôti',              desc: `En croûte de sel, légumes de saison, beurre citron` },
  { name: `Souris d'agneau`,       desc: `Romarin, ail noir, purée de pommes de terre` },
  { name: `Gambas à la poulette`,  desc: `Thym, ratatouille, mousse de rouget, beurre citron` },
  { name: 'Tournedos de bœuf',     desc: `Légumes de saison, beurre maître d'hôtel` },
]

const desserts = [
  { name: 'Le chocolat et la noisette',       desc: 'Cheesecake chocolat-noisette',              price: '12 €' },
  { name: `Soufflé au fruit de la passion`,   desc: `Préparation 40 min`,                        price: '12 €' },
  { name: 'Coque au chocolat noir',           desc: `Mousse pralinée, poires à la vanille`,      price: '12 €' },
  { name: 'Le Camembert',                     desc: `Préparation 25 min`,                        price: '16 €' },
  { name: 'Fondant au citron',                desc: 'Spéculoos',                                 price: '12 €' },
  { name: `Crème brûlée à la pistache`,       desc: 'Zestes de citron',                          price: '10 €' },
]

const boissons = [
  {
    category: 'Cocktails signature',
    items: [
      { name: 'Le Citrus',          desc: `Gin, citron, sucre de canne, champagne` },
      { name: 'Le Blood Jasmine',   desc: `Gin, thé jasmin, liqueur de cerise, citron, tonic` },
      { name: 'Le Royal Tropical',  desc: `Ananas, passion, fleur de sureau, citron vert, Prosecco` },
      { name: 'Le Mojito',          desc: `Rhum blanc, menthe fraîche, citron vert, Perrier` },
      { name: 'Aperol Spritz',      desc: '',                                         price: '12 €' },
    ],
  },
  {
    category: `Apéritifs`,
    items: [
      { name: 'Kir',        desc: 'Vin blanc de Bourgogne',  price: '6 €'    },
      { name: 'Kir Breton', desc: 'Cidre',                   price: '7 €'    },
      { name: 'Kir Royal',  desc: 'Champagne',               price: '12 €'   },
      { name: 'Porto',      desc: 'Blanc ou rouge',          price: '7 €'    },
      { name: 'Ricard',     desc: '',                        price: '5,50 €' },
    ],
  },
  {
    category: 'Vins',
    items: [
      { name: 'Vins rouges', desc: `Sélection du moment`,  price: `dès 8 €`    },
      { name: 'Vins blancs', desc: `Sélection du moment`,  price: `dès 8 €`    },
      { name: `Vins rosés`,  desc: `Sélection du moment`,  price: `dès 8,50 €` },
    ],
  },
  {
    category: `Bières & Softs`,
    items: [
      { name: `Bière artisanale blonde`, desc: 'Morgane bio',                    price: '6,50 €' },
      { name: `Bière artisanale ambrée`, desc: 'Coreff',                         price: '4,50 €' },
      { name: 'Jus de fruits',           desc: `Orange, pamplemousse, ananas…`,  price: '4,50 €' },
      { name: `Eau minérale`,            desc: `Plancoët 50cl`,                  price: '3,50 €' },
    ],
  },
]

const menus = [
  {
    badge: 'Saveurs',
    title: `Entrée + Plat`,
    price: '35',
    items: [`Entrée au choix`, `Plat au choix`],
    featured: false,
  },
  {
    badge: 'Signature',
    title: 'Menu Complet',
    price: '45',
    items: [`Entrée au choix`, `Plat au choix`, `Dessert au choix`],
    featured: true,
  },
]

/* ── Sub-components ───────────────────────────────────────────────── */

function MenuItem({ item }) {
  return (
    <div className="menu-row">
      <div className="menu-row__left">
        <span className="menu-row__name">{item.name}</span>
        {item.desc && <span className="menu-row__desc">{item.desc}</span>}
      </div>
      {item.price && (
        <>
          <span className="menu-row__dots" aria-hidden="true" />
          <span className="menu-row__price">{item.price}</span>
        </>
      )}
    </div>
  )
}

function DishSection({ items }) {
  return (
    <div className="menu-list">
      {items.map(item => <MenuItem key={item.name} item={item} />)}
    </div>
  )
}

function BoissonsSection() {
  return (
    <div className="menu-list">
      {boissons.map(section => (
        <div key={section.category} className="menu-category">
          <h3 className="menu-category__title">{section.category}</h3>
          {section.items.map(item => <MenuItem key={item.name} item={item} />)}
        </div>
      ))}
    </div>
  )
}

function MenusGrid() {
  return (
    <div className="menus__grid">
      {menus.map(m => (
        <div key={m.title} className={`menu-card${m.featured ? ' menu-card--featured' : ''}`}>
          <span className="menu-card__badge">{m.badge}</span>
          <h3 className="menu-card__title">{m.title}</h3>
          <p className="menu-card__price">{m.price} <span>€</span></p>
          <ul className="menu-card__items">
            {m.items.map(i => <li key={i}>{i}</li>)}
          </ul>
          <a href="#reservation" className={`btn ${m.featured ? 'btn--primary' : 'btn--outline'}`}>
            Réserver
          </a>
        </div>
      ))}
    </div>
  )
}

function renderPage(idx) {
  switch (idx) {
    case 0: return <DishSection items={entrees} />
    case 1: return <DishSection items={plats} />
    case 2: return <DishSection items={desserts} />
    case 3: return <BoissonsSection />
    case 4: return <MenusGrid />
    default: return null
  }
}

/* ── Main component ───────────────────────────────────────────────── */

export default function Carte() {
  const [activeIdx,  setActiveIdx]  = useState(0)
  const [visibleIdx, setVisibleIdx] = useState(0)
  const [anim,       setAnim]       = useState('idle') // 'idle' | 'out' | 'in'
  const [dir,        setDir]        = useState('fwd')  // 'fwd'  | 'bwd'
  const nextIdx = useRef(0)

  const handleTab = (idx) => {
    if (idx === activeIdx || anim !== 'idle') return
    nextIdx.current = idx
    setDir(idx > activeIdx ? 'fwd' : 'bwd')
    setAnim('out')
  }

  const handleAnimEnd = (e) => {
    if (e.target !== e.currentTarget) return
    if (anim === 'out') {
      setVisibleIdx(nextIdx.current)
      setActiveIdx(nextIdx.current)
      setAnim('in')
    } else {
      setAnim('idle')
    }
  }

  const pageClass = `carte__page${anim !== 'idle' ? ` carte__page--${anim}-${dir}` : ''}`

  return (
    <section className="section carte" id="carte">
      <div className="container">

        <div className="section-header">
          <span className="eyebrow eyebrow--center">La Carte</span>
          <h2 className="section-title section-title--center">Nos créations</h2>
          <p className="section-desc">
            Des plats élaborés au fil des saisons, avec les meilleurs producteurs locaux.
          </p>
        </div>

        <div className="carte__tabs">
          {tabList.map((t, i) => (
            <button
              key={t.id}
              className={`carte__tab${activeIdx === i ? ' carte__tab--active' : ''}`}
              onClick={() => handleTab(i)}
            >
              {t.label}
            </button>
          ))}
        </div>

        <div className={pageClass} onAnimationEnd={handleAnimEnd}>
          {renderPage(visibleIdx)}
        </div>

        <p className="carte__note">
          * Carte indicative — les plats varient selon les saisons et les arrivages.
        </p>

      </div>
    </section>
  )
}
