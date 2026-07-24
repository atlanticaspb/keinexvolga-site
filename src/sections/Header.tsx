import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router'
import { CONTACTS, SERVICE_CATEGORIES } from '../data/content'

const NAV = [
  { label: 'Главное', to: '/#главное' },
  { label: 'О нас', to: '/#о-нас' },
]

const NAV_AFTER = [
  { label: 'Блог', to: '/блог' },
  { label: 'Контакты', to: '/#контакты' },
]

export function IconTelegram({ className = 'w-4 h-4' }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden>
      <path d="M21.94 4.6a1.6 1.6 0 0 0-1.62-1.2c-.3 0-.61.06-.9.17L3.7 9.1c-1.02.4-1.55 1.5-1.2 2.5.2.6.7 1.1 1.3 1.3l3.9 1.3 1.5 4.7c.3.9 1.2 1.5 2.1 1.4.5 0 1-.2 1.3-.6l2.2-2.5 4 2.9c.8.6 1.9.5 2.6-.2.4-.4.6-.9.7-1.4l2-13.4c.03-.2.03-.35-.16-.5zM8.9 13.2l8.5-6.1c.2-.15.45.05.3.25l-7 6.9-.3 3.1-1.5-4.15z" />
    </svg>
  )
}

export function IconVK({ className = 'w-4 h-4' }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden>
      <path d="M12.7 18.1c-5.8 0-9.1-4-9.25-10.6h2.9c.1 4.85 2.24 6.9 3.94 7.33V7.5h2.73v4.19c1.68-.18 3.44-2.1 4.03-4.19h2.73a8.4 8.4 0 0 1-3.88 5.49 8.7 8.7 0 0 1 4.55 5.11h-3a6.3 6.3 0 0 0-5.15-4.16v4.16h-.6z" />
    </svg>
  )
}

export function IconMax({ className = 'w-4 h-4' }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden>
      <text
        x="12"
        y="16.5"
        textAnchor="middle"
        fontSize="7.5"
        fontWeight="800"
        fontFamily="Manrope, sans-serif"
        fill="currentColor"
      >
        MAX
      </text>
    </svg>
  )
}

export default function Header() {
  const [open, setOpen] = useState(false)
  const [mobile, setMobile] = useState(false)
  const dropRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const close = (e: MouseEvent) => {
      if (dropRef.current && !dropRef.current.contains(e.target as Node)) setOpen(false)
    }
    document.addEventListener('click', close)
    return () => document.removeEventListener('click', close)
  }, [])

  const linkCls =
    'link-underline text-sm font-semibold text-zinc-700 hover:text-black transition-colors tracking-wide'
  const iconCls =
    'link-underline w-9 h-9 rounded-full bg-zinc-100 text-zinc-700 flex items-center justify-center hover:bg-brand hover:text-white transition-colors'

  return (
    <header className="fixed top-0 inset-x-0 z-50 bg-white/90 backdrop-blur-md border-b border-zinc-200">
      <div className="max-w-7xl mx-auto px-5 h-16 flex items-center justify-between gap-4">
        <Link to="/" className="font-display font-bold text-lg leading-none select-none">
          <span className="text-black">KEINEX</span>
          <br />
          <span className="text-brand">VOLGA</span>
        </Link>

        <nav className="hidden lg:flex items-center gap-7">
          {NAV.map((n) => (
            <Link key={n.to} to={n.to} className={linkCls}>
              {n.label}
            </Link>
          ))}

          <div className="relative" ref={dropRef}>
            <button
              onClick={() => setOpen(!open)}
              className={`${linkCls} flex items-center gap-1`}
              aria-expanded={open}
            >
              Услуги
              <svg
                className={`w-3 h-3 transition-transform ${open ? 'rotate-180' : ''}`}
                viewBox="0 0 12 12"
                fill="none"
              >
                <path d="M2 4l4 4 4-4" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
              </svg>
            </button>
            {open && (
              <div className="absolute top-full left-1/2 -translate-x-1/2 mt-3 w-72 bg-white rounded-xl shadow-xl border border-zinc-200 py-2 z-50">
                {SERVICE_CATEGORIES.map((c) => (
                  <Link
                    key={c.id}
                    to={`/#услуги-${c.id}`}
                    onClick={() => setOpen(false)}
                    className="block px-5 py-2.5 text-sm font-semibold text-zinc-700 hover:bg-zinc-100 hover:text-black"
                  >
                    {c.label}
                  </Link>
                ))}
              </div>
            )}
          </div>

          {NAV_AFTER.map((n) => (
            <Link key={n.to} to={n.to} className={linkCls}>
              {n.label}
            </Link>
          ))}
        </nav>

        <div className="hidden lg:flex items-center gap-2.5">
          <a href={CONTACTS.telegram} target="_blank" rel="noreferrer" aria-label="Telegram" className={iconCls}>
            <IconTelegram />
          </a>
          <a href={CONTACTS.vk} target="_blank" rel="noreferrer" aria-label="ВКонтакте" className={iconCls}>
            <IconVK />
          </a>
          <a href={CONTACTS.max} target="_blank" rel="noreferrer" aria-label="MAX" className={iconCls}>
            <IconMax />
          </a>
          <a
            href={CONTACTS.telegram}
            target="_blank"
            rel="noreferrer"
            className="ml-2 bg-brand text-white text-sm font-bold px-5 py-2.5 rounded-full hover:bg-orange-500 transition-colors shadow-[0_4px_20px_rgba(255,138,0,0.35)]"
          >
            Записаться
          </a>
        </div>

        <button
          className="lg:hidden w-10 h-10 flex flex-col items-center justify-center gap-1.5"
          onClick={() => setMobile(!mobile)}
          aria-label="Меню"
        >
          <span className={`w-6 h-0.5 bg-black transition-transform ${mobile ? 'rotate-45 translate-y-1' : ''}`} />
          <span className={`w-6 h-0.5 bg-black transition-transform ${mobile ? '-rotate-45 -translate-y-1' : ''}`} />
        </button>
      </div>

      {mobile && (
        <div className="lg:hidden bg-white border-t border-zinc-200 px-5 py-4 flex flex-col gap-3">
          {[...NAV, { label: 'Услуги', to: '/#услуги' }, ...NAV_AFTER].map((n) => (
            <Link
              key={n.to}
              to={n.to}
              onClick={() => setMobile(false)}
              className="text-base font-semibold text-zinc-800"
            >
              {n.label}
            </Link>
          ))}
          <a
            href={CONTACTS.telegram}
            target="_blank"
            rel="noreferrer"
            className="mt-2 bg-brand text-white text-center font-bold px-5 py-3 rounded-full"
          >
            Записаться на консультацию
          </a>
        </div>
      )}
    </header>
  )
}
