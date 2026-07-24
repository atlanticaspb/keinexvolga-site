import { useEffect, useState } from 'react'
import { useLocation } from 'react-router'
import { SERVICE_CATEGORIES, CONTACTS } from '../data/content'

export default function Services() {
  const [tab, setTab] = useState(SERVICE_CATEGORIES[0].id)
  const current = SERVICE_CATEGORIES.find((c) => c.id === tab)!
  const location = useLocation()

  // Переключение таба при переходе из дропдауна шапки (/#услуги-<id>)
  useEffect(() => {
    const id = decodeURIComponent(location.hash).replace('#услуги-', '')
    if (SERVICE_CATEGORIES.some((c) => c.id === id)) setTab(id)
  }, [location.hash])

  return (
    <section id="услуги" className="py-24 bg-zinc-900 scroll-mt-16">
      <div className="max-w-7xl mx-auto px-5">
        <span className="text-xs font-bold uppercase tracking-[0.18em] text-brand">
          Услуги и цены
        </span>
        <h2 className="font-display font-bold text-3xl md:text-5xl text-white mt-4 leading-tight">
          Консультации <span className="underline-sketch">по новому законодательству</span>
        </h2>
        <p className="mt-5 text-zinc-400 text-lg max-w-2xl">
          Для частных лиц и бизнеса. Работаем по договору оказания информационных услуг,
          объём и стоимость фиксируем до начала работы.
        </p>

        {/* Табы */}
        <div className="mt-12 flex flex-wrap gap-2.5">
          {SERVICE_CATEGORIES.map((c) => (
            <button
              key={c.id}
              id={`услуги-${c.id}`}
              onClick={() => setTab(c.id)}
              className={`px-5 py-3 rounded-full text-sm font-bold transition-all ${
                tab === c.id
                  ? 'bg-brand text-white shadow-[0_4px_20px_rgba(255,138,0,0.35)]'
                  : 'bg-zinc-800 text-zinc-300 hover:bg-zinc-700'
              }`}
            >
              {c.label}
            </button>
          ))}
        </div>

        <div className="mt-10">
          {current.note && (
            <p className="mb-6 text-sm text-zinc-400 border-l-2 border-brand pl-4">{current.note}</p>
          )}
          <div className="flex flex-col gap-4">
            {current.services.map((s, i) => (
              <div
                key={i}
                className="bg-zinc-800/60 border border-zinc-700/70 rounded-2xl p-6 md:p-8 flex flex-col md:flex-row md:items-center gap-5 hover:border-brand/70 transition-colors"
              >
                <div className="flex-1">
                  <h3 className="font-bold text-lg md:text-xl text-white">{s.name}</h3>
                  <p className="mt-2 text-zinc-400 leading-relaxed text-[15px] max-w-2xl">
                    {s.desc}
                  </p>
                </div>
                <div className="flex md:flex-col items-center md:items-end justify-between gap-3 md:min-w-[10rem]">
                  <span
                    className={`font-display font-bold text-2xl ${
                      s.price === 'индивидуально' ? 'text-base text-zinc-300' : 'text-brand'
                    }`}
                  >
                    {s.price}
                  </span>
                  <a
                    href={CONTACTS.telegram}
                    target="_blank"
                    rel="noreferrer"
                    className="text-sm font-bold text-white border border-zinc-600 rounded-full px-6 py-2.5 hover:bg-brand hover:border-brand transition-colors"
                  >
                    Записаться
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>

        <p className="mt-8 text-sm text-zinc-500 max-w-3xl">
          Услуги носят информационно-консультационный характер и не являются инвестиционной
          рекомендацией. Срочное оказание услуг — по согласованию, коэффициент обсуждается
          индивидуально.
        </p>
      </div>
    </section>
  )
}
