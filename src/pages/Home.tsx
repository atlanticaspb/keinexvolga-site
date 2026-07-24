import HeroCarousel from '../sections/HeroCarousel'
import WhyMatters from '../sections/WhyMatters'
import Services from '../sections/Services'
import Capabilities from '../sections/Capabilities'
import About from '../sections/About'
import Contacts from '../sections/Contacts'

export default function Home() {
  return (
    <main>
      <HeroCarousel />
      <WhyMatters />
      <Services />
      <Capabilities />
      <About />
      <Contacts />
    </main>
  )
}
