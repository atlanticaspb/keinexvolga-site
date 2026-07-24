import { PAIN_POINTS } from '../data/content'

export default function WhyMatters() {
  return (
    <section className="py-24 bg-[#e9e9ec]">
      <div className="max-w-7xl mx-auto px-5">
        <span className="text-xs font-bold uppercase tracking-[0.18em] text-brand">
          Зачем это вам
        </span>
        <h2 className="font-display font-bold text-3xl md:text-5xl text-black mt-4 max-w-3xl leading-tight">
          Консультация дешевле, чем <span className="underline-sketch">одна ошибка</span>
        </h2>
        <p className="mt-5 text-zinc-600 text-lg max-w-2xl">
          В криптовалюте цена незнания — реальные деньги: замороженные счета, потерянные
          активы, штрафы. Мы закрываем риски до того, как они сработали.
        </p>

        <div className="mt-14 grid md:grid-cols-2 lg:grid-cols-4 gap-5">
          {PAIN_POINTS.map((p, i) => (
            <div
              key={i}
              className="bg-white rounded-2xl p-7 border border-zinc-200 hover:border-brand hover:-translate-y-1 transition-all duration-300 group"
            >
              <span className="font-display text-4xl font-bold text-zinc-200 group-hover:text-brand transition-colors">
                0{i + 1}
              </span>
              <h3 className="mt-4 font-bold text-xl text-black">{p.title}</h3>
              <p className="mt-3 text-zinc-600 leading-relaxed text-[15px]">{p.text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
