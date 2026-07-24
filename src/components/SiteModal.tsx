import { useEffect } from 'react'

interface Props {
  title: string
  meta?: string
  paragraphs: string[]
  onClose: () => void
}

export default function SiteModal({ title, meta, paragraphs, onClose }: Props) {
  useEffect(() => {
    const esc = (e: KeyboardEvent) => e.key === 'Escape' && onClose()
    document.addEventListener('keydown', esc)
    document.body.style.overflow = 'hidden'
    return () => {
      document.removeEventListener('keydown', esc)
      document.body.style.overflow = ''
    }
  }, [onClose])

  return (
    <div
      className="fixed inset-0 z-[100] bg-black/60 backdrop-blur-sm flex items-center justify-center p-4"
      onClick={onClose}
    >
      <div
        className="bg-white rounded-2xl max-w-2xl w-full max-h-[85vh] overflow-y-auto p-8 md:p-10 relative"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          onClick={onClose}
          aria-label="Закрыть"
          className="absolute top-5 right-5 w-9 h-9 rounded-full bg-zinc-100 text-zinc-600 flex items-center justify-center hover:bg-brand hover:text-white transition-colors"
        >
          <svg viewBox="0 0 14 14" className="w-3.5 h-3.5" fill="none">
            <path d="M2 2l10 10M12 2L2 12" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
          </svg>
        </button>
        {meta && (
          <span className="text-xs font-bold uppercase tracking-[0.15em] text-brand">{meta}</span>
        )}
        <h2 className="font-display font-bold text-2xl md:text-3xl text-black mt-2 pr-10 leading-snug">
          {title}
        </h2>
        <div className="mt-6 flex flex-col gap-4">
          {paragraphs.map((p, i) => (
            <p key={i} className="text-zinc-700 leading-relaxed">
              {p}
            </p>
          ))}
        </div>
      </div>
    </div>
  )
}
