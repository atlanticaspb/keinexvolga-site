import { CAPABILITIES, FORMATS, CONTACTS } from '../data/content'

export default function Capabilities() {
  return (
    <section id="возможности" className="py-24 bg-[#e9e9ec] scroll-mt-16">
      <div className="max-w-7xl mx-auto px-5">
        <span className="text-xs font-bold uppercase tracking-[0.18em] text-brand">
          Возможности
        </span>
        <h2 className="font-display font-bold text-3xl md:text-5xl text-black mt-4 max-w-4xl leading-tight">
          Консалтинг, который закрывает <span className="underline-sketch">всю повестку</span>
        </h2>
        <p className="mt-5 text-zinc-600 text-lg max-w-3xl leading-relaxed">
          Новое законодательство о цифровых валютах затронуло всё: как покупать и хранить,
          как отчитываться перед налоговой, как объяснять операции банку, как рассчитываться
          с иностранными партнёрами. Это и есть наша работа — разбираем каждую из этих задач
          под вашу ситуацию.
        </p>

        <div className="mt-14 grid md:grid-cols-2 gap-5">
          {CAPABILITIES.map((c, i) => (
            <div
              key={i}
              className="bg-white rounded-2xl p-8 border border-zinc-200 hover:border-brand transition-colors group"
            >
              <div className="flex items-center gap-3">
                <span className="w-2.5 h-2.5 rounded-full bg-brand shrink-0 group-hover:scale-125 transition-transform" />
                <h3 className="font-bold text-xl text-black">{c.title}</h3>
              </div>
              <p className="mt-4 text-zinc-600 leading-relaxed">{c.text}</p>
            </div>
          ))}
        </div>

        {/* Форматы работы */}
        <div className="mt-16">
          <h3 className="font-display font-bold text-2xl md:text-3xl text-black">
            Форматы работы
          </h3>
          <div className="mt-8 grid md:grid-cols-3 gap-5">
            {FORMATS.map((f, i) => (
              <div key={i} className="bg-zinc-900 rounded-2xl p-8 flex flex-col">
                <span className="font-display text-brand font-bold text-lg">0{i + 1}</span>
                <h4 className="mt-3 font-bold text-xl text-white">{f.title}</h4>
                <p className="mt-3 text-zinc-400 leading-relaxed text-[15px] flex-1">{f.text}</p>
              </div>
            ))}
          </div>
          <div className="mt-10 flex flex-wrap items-center gap-5">
            <a
              href={CONTACTS.telegram}
              target="_blank"
              rel="noreferrer"
              className="bg-brand text-white font-bold px-8 py-4 rounded-full hover:bg-orange-500 transition-colors shadow-[0_8px_30px_rgba(255,138,0,0.35)]"
            >
              Обсудить задачу в Telegram
            </a>
            <p className="text-sm text-zinc-500 max-w-md">
              Отвечаем в течение часа в рабочее время. Первичная оценка задачи — до согласования
              формата и стоимости.
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}
