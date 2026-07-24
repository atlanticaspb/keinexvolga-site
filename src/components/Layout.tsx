import { useEffect, useState } from 'react'
import { Outlet, useLocation } from 'react-router'
import Header from '../sections/Header'
import Footer from '../sections/Footer'
import SiteModal from './SiteModal'
import { PRIVACY_TEXT, OFERTA_TEXT } from '../data/legal'

// Прокрутка к якорю при переходах вида /#раздел; без хэша — наверх страницы
function HashScroller() {
  const location = useLocation()
  useEffect(() => {
    if (location.hash) {
      const id = decodeURIComponent(location.hash.slice(1))
      // небольшая задержка — дождаться рендера страницы
      const t = window.setTimeout(() => {
        document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })
      }, 60)
      return () => window.clearTimeout(t)
    }
    window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior })
  }, [location.pathname, location.hash])
  return null
}

export default function Layout() {
  const [legal, setLegal] = useState<'privacy' | 'oferta' | null>(null)

  return (
    <div className="min-h-screen">
      <HashScroller />
      <Header />
      <Outlet />
      <Footer
        onOpenPrivacy={() => setLegal('privacy')}
        onOpenOferta={() => setLegal('oferta')}
      />
      {legal === 'privacy' && (
        <SiteModal
          title={PRIVACY_TEXT.title}
          paragraphs={PRIVACY_TEXT.body}
          onClose={() => setLegal(null)}
        />
      )}
      {legal === 'oferta' && (
        <SiteModal
          title={OFERTA_TEXT.title}
          paragraphs={OFERTA_TEXT.body}
          onClose={() => setLegal(null)}
        />
      )}
    </div>
  )
}
