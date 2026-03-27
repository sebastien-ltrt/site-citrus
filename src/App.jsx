import Header from './components/Header'
import Hero from './components/Hero'
import Histoire from './components/Histoire'
import Carte from './components/Carte'
import Galerie from './components/Galerie'
import Temoignages from './components/Temoignages'
import Reservation from './components/Reservation'
import Footer from './components/Footer'

export default function App() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <Histoire />
        <Carte />
        <Galerie />
        <Temoignages />
        <Reservation />
      </main>
      <Footer />
    </>
  )
}
