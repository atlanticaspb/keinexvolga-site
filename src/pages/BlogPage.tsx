import { Link } from 'react-router'
import { ARTICLES } from '../data/content'

export default function BlogPage() {
  return (
    <main className="pt-16 bg-[#e9e9ec] min-h-screen">
      <div className="max-w-7xl mx-auto px-5 py-16">
        <span className="text-xs font-bold uppercase tracking-[0.18em] text-brand">Блог</span>
        <h1 className="font-display font-bold text-3xl md:text-5xl text-black mt-4 leading-tight">
          Разбираем закон <span className="underline-sketch">простым языком</span>
        </h1>
        <p className="mt-5 text-zinc-600 text-lg max-w-2xl">
          Новое законодательство о цифровых валютах, налоги, безопасность сделок и банковский
          комплаенс — без воды и канцелярита.
        </p>

        <div className="mt-14 grid md:grid-cols-2 lg:grid-cols-3 gap-5">
          {ARTICLES.map((a) => (
            <Link
              key={a.id}
              to={`/блог/${a.id}`}
              className="bg-white rounded-2xl p-7 border border-zinc-200 hover:border-brand hover:-translate-y-1 transition-all duration-300 flex flex-col"
            >
              <div className="flex items-center gap-3 text-xs font-bold">
                <span className="bg-brand/10 text-brand px-3 py-1.5 rounded-full uppercase tracking-wide">
                  {a.tag}
                </span>
                <span className="text-zinc-400">{a.date}</span>
              </div>
              <h2 className="mt-4 font-bold text-lg text-black leading-snug flex-1">{a.title}</h2>
              <p className="mt-3 text-zinc-600 text-[15px] leading-relaxed">{a.teaser}</p>
              <span className="mt-5 text-sm font-bold text-black inline-flex items-center gap-2">
                Читать
                <span className="w-6 h-6 rounded-full bg-brand text-white flex items-center justify-center">
                  <svg viewBox="0 0 12 12" className="w-3 h-3" fill="none">
                    <path d="M2 6h8M7 3l3 3-3 3" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
                  </svg>
                </span>
              </span>
            </Link>
          ))}
        </div>
      </div>
    </main>
  )
}
