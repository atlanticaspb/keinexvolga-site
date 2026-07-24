import { Link, useParams } from 'react-router'
import { ARTICLES, CONTACTS } from '../data/content'

export default function ArticlePage() {
  const { id } = useParams()
  const article = ARTICLES.find((a) => a.id === id)

  if (!article) {
    return (
      <main className="pt-16 bg-[#e9e9ec] min-h-screen">
        <div className="max-w-3xl mx-auto px-5 py-24 text-center">
          <h1 className="font-display font-bold text-3xl text-black">Статья не найдена</h1>
          <Link to="/блог" className="inline-block mt-8 bg-brand text-white font-bold px-8 py-4 rounded-full">
            Все статьи
          </Link>
        </div>
      </main>
    )
  }

  return (
    <main className="pt-16 bg-[#e9e9ec] min-h-screen">
      <div className="max-w-3xl mx-auto px-5 py-16">
        <Link
          to="/блог"
          className="link-underline text-sm font-bold text-zinc-500 hover:text-black transition-colors"
        >
          ← Все статьи
        </Link>

        <div className="mt-8 flex items-center gap-3 text-xs font-bold">
          <span className="bg-brand/10 text-brand px-3 py-1.5 rounded-full uppercase tracking-wide">
            {article.tag}
          </span>
          <span className="text-zinc-400">{article.date}</span>
        </div>

        <h1 className="font-display font-bold text-3xl md:text-4xl text-black mt-5 leading-snug">
          {article.title}
        </h1>

        <div className="mt-10 flex flex-col gap-5">
          {article.body.map((p, i) => (
            <p key={i} className="text-zinc-700 text-lg leading-relaxed">
              {p}
            </p>
          ))}
        </div>

        <div className="mt-14 bg-zinc-900 rounded-2xl p-8 md:p-10">
          <h2 className="font-display font-bold text-xl md:text-2xl text-white">
            Остались вопросы по вашей ситуации?
          </h2>
          <p className="mt-3 text-zinc-400 leading-relaxed">
            Разберём именно ваш случай на консультации — очно в Волгограде или онлайн.
          </p>
          <a
            href={CONTACTS.telegram}
            target="_blank"
            rel="noreferrer"
            className="inline-block mt-6 bg-brand text-white font-bold px-8 py-4 rounded-full hover:bg-orange-500 transition-colors"
          >
            Записаться на консультацию
          </a>
        </div>
      </div>
    </main>
  )
}
