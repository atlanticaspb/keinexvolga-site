import { CONTACTS } from '../data/content'
import { IconTelegram, IconVK, IconMax } from './Header'

export default function Contacts() {
  const rows = [
    {
      label: 'Telegram',
      value: CONTACTS.telegramHandle,
      href: CONTACTS.telegram,
    },
    {
      label: 'E-mail',
      value: CONTACTS.email,
      href: `mailto:${CONTACTS.email}`,
    },
    {
      label: 'Офис',
      value: CONTACTS.address,
    },
    {
      label: 'Режим работы',
      value: CONTACTS.hours,
    },
  ]

  return (
    <section id="контакты" className="py-24 bg-white scroll-mt-16">
      <div className="max-w-7xl mx-auto px-5">
        <span className="text-xs font-bold uppercase tracking-[0.18em] text-brand">Контакты</span>
        <h2 className="font-display font-bold text-3xl md:text-5xl text-black mt-4 leading-tight">
          Запишитесь — <span className="underline-sketch">ответим в течение часа</span>
        </h2>

        <div className="mt-14 grid lg:grid-cols-2 gap-10">
          <div>
            <div className="flex gap-3 mb-8">
              <a
                href={CONTACTS.telegram}
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-2.5 bg-zinc-900 text-white font-bold text-sm px-5 py-3 rounded-full hover:bg-brand transition-colors"
              >
                <IconTelegram className="w-4 h-4" /> Telegram
              </a>
              <a
                href={CONTACTS.vk}
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-2.5 bg-zinc-900 text-white font-bold text-sm px-5 py-3 rounded-full hover:bg-brand transition-colors"
              >
                <IconVK className="w-4 h-4" /> ВКонтакте
              </a>
              <a
                href={CONTACTS.max}
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-2.5 bg-zinc-900 text-white font-bold text-sm px-5 py-3 rounded-full hover:bg-brand transition-colors"
              >
                <IconMax className="w-4 h-4" /> MAX
              </a>
            </div>

            <div className="flex flex-col divide-y divide-zinc-200 border border-zinc-200 rounded-2xl overflow-hidden">
              {rows.map((r, i) => (
                <div key={i} className="flex flex-col sm:flex-row sm:items-center gap-1 sm:gap-6 px-6 py-5 bg-white">
                  <span className="text-xs font-bold uppercase tracking-wider text-zinc-400 sm:w-36 shrink-0">
                    {r.label}
                  </span>
                  {r.href ? (
                    <a href={r.href} className="font-semibold text-black hover:text-brand transition-colors">
                      {r.value}
                    </a>
                  ) : (
                    <span className="font-semibold text-black">{r.value}</span>
                  )}
                </div>
              ))}
            </div>

            <p className="mt-6 text-sm text-zinc-500">
              Очные консультации — по предварительной записи. Онлайн — из любого города.
            </p>
          </div>

          <div className="rounded-2xl overflow-hidden border border-zinc-200 min-h-[320px]">
            <iframe
              title="Карта — офис KeinEXvolga"
              src="https://yandex.ru/map-widget/v1/?text=%D0%92%D0%BE%D0%BB%D0%B3%D0%BE%D0%B3%D1%80%D0%B0%D0%B4%2C%20%D1%83%D0%BB%D0%B8%D1%86%D0%B0%20%D0%9C%D0%B0%D1%80%D1%88%D0%B0%D0%BB%D0%B0%20%D0%A0%D0%BE%D0%BA%D0%BE%D1%81%D1%81%D0%BE%D0%B2%D1%81%D0%BA%D0%BE%D0%B3%D0%BE%2062&z=16"
              className="w-full h-full min-h-[320px] grayscale"
              loading="lazy"
            />
          </div>
        </div>
      </div>
    </section>
  )
}
