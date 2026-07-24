import { Link } from 'react-router'
import { CONTACTS } from '../data/content'
import { IconTelegram, IconVK, IconMax } from './Header'

interface Props {
  onOpenPrivacy: () => void
  onOpenOferta: () => void
}

export default function Footer({ onOpenPrivacy, onOpenOferta }: Props) {
  const cols: { title: string; links: { label: string; to: string; external?: boolean }[] }[] = [
    {
      title: 'Сервис',
      links: [
        { label: 'Консультация', to: '/#услуги' },
        { label: 'Блог', to: '/блог' },
      ],
    },
    {
      title: 'Компания',
      links: [
        { label: 'О нас', to: '/#о-нас' },
        { label: 'Контакты', to: '/#контакты' },
        {
          label: 'Партнёрам',
          to: `mailto:${CONTACTS.email}?subject=${encodeURIComponent('Партнёрство — KeinEXvolga')}`,
          external: true,
        },
      ],
    },
  ]

  return (
    <footer className="bg-zinc-950 text-zinc-400">
      <div className="max-w-7xl mx-auto px-5 py-16">
        <div className="grid md:grid-cols-4 gap-10">
          <div>
            <Link to="/" className="font-display font-bold text-lg leading-none inline-block">
              <span className="text-white">KEINEX</span>
              <br />
              <span className="text-brand">VOLGA</span>
            </Link>
            <p className="mt-4 text-sm leading-relaxed">
              Консалтинг в сфере криптовалют и цифровых активов. Волгоград.
            </p>
            <div className="mt-5 flex gap-2.5">
              <a
                href={CONTACTS.telegram}
                target="_blank"
                rel="noreferrer"
                aria-label="Telegram"
                className="w-9 h-9 rounded-full bg-zinc-800 text-zinc-300 flex items-center justify-center hover:bg-brand hover:text-white transition-colors"
              >
                <IconTelegram />
              </a>
              <a
                href={CONTACTS.vk}
                target="_blank"
                rel="noreferrer"
                aria-label="ВКонтакте"
                className="w-9 h-9 rounded-full bg-zinc-800 text-zinc-300 flex items-center justify-center hover:bg-brand hover:text-white transition-colors"
              >
                <IconVK />
              </a>
              <a
                href={CONTACTS.max}
                target="_blank"
                rel="noreferrer"
                aria-label="MAX"
                className="w-9 h-9 rounded-full bg-zinc-800 text-zinc-300 flex items-center justify-center hover:bg-brand hover:text-white transition-colors"
              >
                <IconMax />
              </a>
            </div>
          </div>

          {cols.map((c) => (
            <div key={c.title}>
              <p className="text-white font-bold text-sm uppercase tracking-wider">{c.title}</p>
              <ul className="mt-4 flex flex-col gap-2.5 items-start">
                {c.links.map((l) => (
                  <li key={l.label}>
                    {l.external ? (
                      <a href={l.to} className="link-underline text-sm hover:text-white transition-colors">
                        {l.label}
                      </a>
                    ) : (
                      <Link to={l.to} className="link-underline text-sm hover:text-white transition-colors">
                        {l.label}
                      </Link>
                    )}
                  </li>
                ))}
              </ul>
            </div>
          ))}

          <div>
            <p className="text-white font-bold text-sm uppercase tracking-wider">Правовое</p>
            <ul className="mt-4 flex flex-col gap-2.5 items-start">
              <li>
                <button onClick={onOpenPrivacy} className="link-underline text-sm hover:text-white transition-colors">
                  Политика конфиденциальности
                </button>
              </li>
              <li>
                <button onClick={onOpenOferta} className="link-underline text-sm hover:text-white transition-colors">
                  Публичная оферта
                </button>
              </li>
            </ul>
            <p className="mt-6 text-xs leading-relaxed text-zinc-500">
              Реквизиты индивидуального предпринимателя — в публичной оферте.
            </p>
          </div>
        </div>

        <div className="mt-14 pt-7 border-t border-zinc-800 flex flex-col md:flex-row justify-between gap-4 text-xs text-zinc-500">
          <span>© 2026 KeinEXvolga. Все права защищены.</span>
          <span className="max-w-xl">
            Информация на сайте не является инвестиционной рекомендацией и публичной офертой
            на приобретение цифровых валют. Услуги носят информационно-консультационный характер.
          </span>
        </div>
      </div>
    </footer>
  )
}
