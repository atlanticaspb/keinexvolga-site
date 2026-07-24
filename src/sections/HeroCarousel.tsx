import { useCallback, useEffect, useRef, useState } from 'react'
import { SLIDES, CONTACTS } from '../data/content'

const DURATION = 6500

// ── Двигающиеся частицы на canvas ────────────────────────────
function Particles() {
  const ref = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = ref.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    if (!ctx) return

    let raf = 0
    let w = 0
    let h = 0
    const dpr = Math.min(window.devicePixelRatio || 1, 2)

    interface P {
      x: number
      y: number
      vx: number
      vy: number
      r: number
      orange: boolean
      alpha: number
    }

    const COUNT = 55
    const parts: P[] = []

    const resize = () => {
      const rect = canvas.parentElement!.getBoundingClientRect()
      w = rect.width
      h = rect.height
      canvas.width = w * dpr
      canvas.height = h * dpr
      canvas.style.width = `${w}px`
      canvas.style.height = `${h}px`
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
    }
    resize()

    for (let i = 0; i < COUNT; i++) {
      parts.push({
        x: Math.random() * w,
        y: Math.random() * h,
        vx: (Math.random() - 0.5) * 0.35,
        vy: (Math.random() - 0.5) * 0.35,
        r: Math.random() * 2.2 + 0.8,
        orange: Math.random() < 0.22,
        alpha: Math.random() * 0.5 + 0.25,
      })
    }

    const ro = new ResizeObserver(resize)
    ro.observe(canvas.parentElement!)

    const tick = () => {
      ctx.clearRect(0, 0, w, h)

      // связи между близкими частицами
      for (let i = 0; i < COUNT; i++) {
        for (let j = i + 1; j < COUNT; j++) {
          const a = parts[i]
          const b = parts[j]
          const dx = a.x - b.x
          const dy = a.y - b.y
          const d2 = dx * dx + dy * dy
          if (d2 < 130 * 130) {
            const op = (1 - Math.sqrt(d2) / 130) * 0.14
            ctx.strokeStyle = `rgba(255, 255, 255, ${op})`
            ctx.lineWidth = 1
            ctx.beginPath()
            ctx.moveTo(a.x, a.y)
            ctx.lineTo(b.x, b.y)
            ctx.stroke()
          }
        }
      }

      for (const p of parts) {
        p.x += p.vx
        p.y += p.vy
        if (p.x < -10) p.x = w + 10
        if (p.x > w + 10) p.x = -10
        if (p.y < -10) p.y = h + 10
        if (p.y > h + 10) p.y = -10

        ctx.beginPath()
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2)
        ctx.fillStyle = p.orange
          ? `rgba(255, 138, 0, ${p.alpha})`
          : `rgba(255, 255, 255, ${p.alpha * 0.6})`
        ctx.fill()
      }

      raf = requestAnimationFrame(tick)
    }
    raf = requestAnimationFrame(tick)

    return () => {
      cancelAnimationFrame(raf)
      ro.disconnect()
    }
  }, [])

  return (
    <canvas
      ref={ref}
      className="absolute inset-0 z-[5] pointer-events-none"
      aria-hidden
    />
  )
}

// ── Декоративная геометрия слайда — серая база + оранжевые акценты
function SlideArt({ index }: { index: number }) {
  const common = 'absolute pointer-events-none select-none'
  switch (index % 4) {
    case 0:
      return (
        <>
          <div className={`${common} -right-32 -top-32 w-[34rem] h-[34rem] rounded-full border-[3rem] border-zinc-700/40`} />
          <div className={`${common} right-24 top-1/3 w-40 h-40 rounded-full border-[1.6rem] border-brand/90`} />
        </>
      )
    case 1:
      return (
        <>
          <div className={`${common} right-0 top-0 w-1/2 h-full bg-gradient-to-l from-zinc-700/30 to-transparent`} />
          <div className={`${common} right-16 bottom-24 w-56 h-3 bg-brand rotate-[-24deg] rounded-full`} />
          <div className={`${common} right-32 bottom-36 w-56 h-3 bg-zinc-600 rotate-[-24deg] rounded-full`} />
          <div className={`${common} right-8 bottom-12 w-56 h-3 bg-zinc-700 rotate-[-24deg] rounded-full`} />
        </>
      )
    case 2:
      return (
        <>
          <div className={`${common} right-10 top-16 grid grid-cols-3 gap-4 opacity-60`}>
            {Array.from({ length: 9 }).map((_, i) => (
              <div
                key={i}
                className={`w-14 h-14 rounded-2xl ${i === 4 ? 'bg-brand' : 'bg-zinc-700/60'}`}
              />
            ))}
          </div>
          <div className={`${common} left-0 top-0 w-2 h-full bg-brand/80`} />
        </>
      )
    default:
      return (
        <>
          <div className={`${common} -right-20 bottom-10 w-96 h-96 rounded-full bg-zinc-700/40`} />
          <div className={`${common} right-40 bottom-40 w-24 h-24 rounded-full bg-brand/90`} />
          <div className={`${common} right-16 top-20 w-64 h-1.5 bg-zinc-600 rounded-full`} />
          <div className={`${common} right-32 top-28 w-40 h-1.5 bg-brand rounded-full`} />
        </>
      )
  }
}

// ── Плавающие стеклянные карточки ────────────────────────────
const GLASS_CHIPS: { title: string; sub: string; cls: string; delay: string }[] = [
  {
    title: 'ФЗ в силе с 01.09.2026',
    sub: 'консультируем по новым правилам',
    cls: 'right-[8%] top-[22%]',
    delay: '0s',
  },
  {
    title: 'от 1 500 ₽',
    sub: 'первичная консультация',
    cls: 'right-[20%] top-[46%]',
    delay: '1.4s',
  },
  {
    title: 'Офис · Волгоград',
    sub: 'БЦ «Волгоград СИТИ», по записи',
    cls: 'right-[6%] top-[68%]',
    delay: '2.6s',
  },
]

export default function HeroCarousel() {
  const [active, setActive] = useState(0)
  const [paused, setPaused] = useState(false)
  const timer = useRef<number | null>(null)

  const go = useCallback((i: number) => {
    setActive((i + SLIDES.length) % SLIDES.length)
  }, [])

  useEffect(() => {
    if (paused) return
    timer.current = window.setTimeout(() => go(active + 1), DURATION)
    return () => {
      if (timer.current) window.clearTimeout(timer.current)
    }
  }, [active, paused, go])

  return (
    <section
      id="главное"
      className="relative h-[100svh] min-h-[620px] overflow-hidden bg-zinc-900"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      {SLIDES.map((s, i) => (
        <div
          key={i}
          className={`absolute inset-0 transition-opacity duration-700 ${
            i === active ? 'opacity-100 z-10' : 'opacity-0 z-0'
          }`}
          style={{
            background:
              i % 2 === 0
                ? 'linear-gradient(135deg, #26262b 0%, #3a3a41 55%, #2c2c31 100%)'
                : 'linear-gradient(160deg, #303036 0%, #212125 60%, #38383f 100%)',
          }}
        >
          <SlideArt index={i} />
          <Particles />

          {/* Стеклянные плавающие чипы */}
          {GLASS_CHIPS.map((c, k) => (
            <div
              key={k}
              className={`glass hidden xl:block absolute ${c.cls} rounded-2xl px-5 py-4 z-[6] ${
                k % 2 === 0 ? 'animate-float' : 'animate-float-slow'
              }`}
              style={{ animationDelay: c.delay }}
            >
              <p className="text-white font-bold text-sm flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-brand shrink-0" />
                {c.title}
              </p>
              <p className="text-zinc-300 text-xs mt-1 pl-4">{c.sub}</p>
            </div>
          ))}

          <div className="relative z-10 max-w-7xl mx-auto px-5 h-full flex flex-col justify-center">
            <span className="glass inline-flex w-fit items-center gap-2 text-xs font-bold uppercase tracking-[0.18em] text-zinc-200 rounded-full px-4 py-2 mb-7">
              <span className="w-2 h-2 rounded-full bg-brand" />
              {s.eyebrow}
            </span>
            <h1 className="font-display font-bold text-white text-4xl md:text-6xl lg:text-7xl leading-[1.08] max-w-4xl">
              {s.title}{' '}
              <span className="underline-sketch text-white">{s.highlight}</span>
            </h1>

            {/* Стеклянная панель под текстом */}
            <div className="glass mt-7 rounded-2xl px-6 py-5 max-w-2xl">
              <p className="text-zinc-200 text-base md:text-lg leading-relaxed">{s.text}</p>
            </div>

            <div className="mt-10 flex flex-wrap items-center gap-4">
              <a
                href={CONTACTS.telegram}
                target="_blank"
                rel="noreferrer"
                className="bg-brand text-white font-bold px-8 py-4 rounded-full text-sm md:text-base hover:bg-orange-500 transition-colors shadow-[0_8px_30px_rgba(255,138,0,0.4)]"
              >
                Записаться на консультацию
              </a>
              <a
                href="#услуги"
                className="glass-strong text-white font-bold px-8 py-4 rounded-full text-sm md:text-base hover:bg-white/20 transition-colors"
              >
                Услуги и цены
              </a>
            </div>
          </div>
        </div>
      ))}

      {/* Стрелки — стекло */}
      <button
        onClick={() => go(active - 1)}
        aria-label="Назад"
        className="glass absolute left-4 top-1/2 -translate-y-1/2 z-20 w-11 h-11 rounded-full text-zinc-200 hidden md:flex items-center justify-center hover:bg-white/20 transition-colors"
      >
        <svg viewBox="0 0 16 16" className="w-4 h-4" fill="none">
          <path d="M10 3L5 8l5 5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
        </svg>
      </button>
      <button
        onClick={() => go(active + 1)}
        aria-label="Вперёд"
        className="glass absolute right-4 top-1/2 -translate-y-1/2 z-20 w-11 h-11 rounded-full text-zinc-200 hidden md:flex items-center justify-center hover:bg-white/20 transition-colors"
      >
        <svg viewBox="0 0 16 16" className="w-4 h-4" fill="none">
          <path d="M6 3l5 5-5 5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
        </svg>
      </button>

      {/* Точки + счётчик — стеклянная пилюля */}
      <div className="absolute bottom-8 inset-x-0 z-20 flex justify-center">
        <div className="glass rounded-full px-5 py-2.5 flex items-center gap-4">
          <span className="font-display text-zinc-200 text-sm">
            0{active + 1} <span className="text-zinc-400">/ 0{SLIDES.length}</span>
          </span>
          <div className="flex gap-2.5">
            {SLIDES.map((_, i) => (
              <button
                key={i}
                onClick={() => go(i)}
                aria-label={`Слайд ${i + 1}`}
                className={`h-2 rounded-full transition-all duration-500 ${
                  i === active ? 'w-10 bg-brand' : 'w-2 bg-zinc-400/70 hover:bg-zinc-300'
                }`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
