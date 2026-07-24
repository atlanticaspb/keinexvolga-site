import { ABOUT_POINTS } from '../data/content'

export default function About() {
  return (
    <section id="о-нас" className="py-24 bg-white scroll-mt-16">
      <div className="max-w-7xl mx-auto px-5 grid lg:grid-cols-2 gap-14 items-start">
        <div>
          <span className="text-xs font-bold uppercase tracking-[0.18em] text-brand">О нас</span>
          <h2 className="font-display font-bold text-3xl md:text-5xl text-black mt-4 leading-tight">
            Консалтинг, которому <span className="underline-sketch">доверяют</span>
          </h2>
          <p className="mt-6 text-zinc-600 text-lg leading-relaxed">
            KeinEXvolga — независимый консультационный центр в сфере криптовалют и цифровых
            активов. Работаем в правовом поле ФЗ «О цифровых валютах и цифровых правах» и помогаем
            частным лицам и бизнесу безопасно использовать цифровые активы: от первой сделки
            до налоговой отчётности и внешнеторговых расчётов.
          </p>
          <p className="mt-4 text-zinc-600 text-lg leading-relaxed">
            Принцип простой: только легальные схемы, только понятным языком, только то, что
            работает в текущем регулировании. Мы не обещаем доходность и не даём инвестиционных
            рекомендаций — мы даём порядок действий и закрываем риски: банковские, налоговые,
            юридические.
          </p>
          <div className="mt-8 bg-zinc-100 border border-zinc-200 rounded-2xl p-6">
            <p className="text-sm font-bold text-black">Работаем официально</p>
            <p className="mt-2 text-sm text-zinc-600 leading-relaxed">
              Индивидуальный предприниматель, основной вид деятельности — консультационные
              услуги по вопросам финансового посредничества (ОКВЭД 66.19.4). Полные реквизиты —
              в публичной оферте.
            </p>
          </div>
        </div>

        <div className="grid sm:grid-cols-2 gap-5">
          {ABOUT_POINTS.map((a, i) => (
            <div
              key={i}
              className="bg-zinc-100 rounded-2xl p-6 border border-zinc-200 hover:border-brand transition-colors"
            >
              <div className="w-2.5 h-2.5 rounded-full bg-brand mb-4" />
              <h3 className="font-bold text-lg text-black">{a.title}</h3>
              <p className="mt-2.5 text-zinc-600 text-[15px] leading-relaxed">{a.text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
