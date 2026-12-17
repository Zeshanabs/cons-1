import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import hero from '../data/hero.json'
import { useAppState } from '../context/AppState'
import { useLang } from '../context/Lang'
import { gsap, prefersReducedMotion } from '../lib/motion'
import { pad } from '../lib/utils'
import Button from '../components/Button'
import Img from '../components/Img'
import SearchPanel from './SearchPanel'

const INTERVAL = 7000 // ms per hero slide

/**
 * HOMEPAGE HERO: 4 cross-fading slides with a slow Ken Burns zoom,
 * navy gradient overlay, headline, CTAs, vertical slide counter and the
 * docked property search panel. Slide photos: src/data/hero.json.
 */
export default function Hero() {
  const { t, isUr } = useLang()
  const { ready } = useAppState()
  const slides = hero.slides
  const [active, setActive] = useState(0)
  const [prev, setPrev] = useState(null)
  const [paused, setPaused] = useState(false)
  const root = useRef(null)
  const ctxRef = useRef(null)
  const played = useRef(false) // intro already shown → never hide again (e.g. while leaving the page)
  const reduced = useRef(false)

  const go = (i) => {
    setPrev(active)
    setActive((i + slides.length) % slides.length)
  }

  // Autoplay (off for reduced motion or when paused).
  useEffect(() => {
    reduced.current = prefersReducedMotion()
    if (paused || reduced.current) return
    const id = setTimeout(() => go(active + 1), INTERVAL)
    return () => clearTimeout(id)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [active, paused])

  useLayoutEffect(() => {
    ctxRef.current = gsap.context(() => {}, root)
    return () => ctxRef.current.revert()
  }, [])

  // Intro: plays when the preloader curtain opens.
  useLayoutEffect(() => {
    if (prefersReducedMotion()) return
    ctxRef.current.add(() => {
      const hidden = () => {
        gsap.set('[data-h-line]', { scaleX: 0 })
        gsap.set('[data-h-word]', { yPercent: 120 })
        gsap.set('[data-h-fade]', { autoAlpha: 0, y: 30 })
        gsap.set('[data-h-panel]', { autoAlpha: 0, y: 60 })
        gsap.set('[data-h-bg]', { scale: 1.25 })
      }
      if (played.current) return
      if (!ready) return hidden()
      played.current = true
      gsap.timeline({ delay: 0.1 })
        .fromTo('[data-h-bg]', { scale: 1.25 }, { scale: 1, duration: 2.6, ease: 'power3.out' }, 0)
        .fromTo('[data-h-line]', { scaleX: 0 }, { scaleX: 1, duration: 1.2, ease: 'expo.out' }, 0.2)
        .fromTo('[data-h-word]', { yPercent: 120 }, { yPercent: 0, duration: 1.3, ease: 'power4.out', stagger: 0.14 }, 0.3)
        .fromTo('[data-h-fade]', { autoAlpha: 0, y: 30 }, { autoAlpha: 1, y: 0, duration: 1.1, ease: 'power3.out', stagger: 0.12 }, 0.8)
        .fromTo('[data-h-panel]', { autoAlpha: 0, y: 60 }, { autoAlpha: 1, y: 0, duration: 1.2, ease: 'power4.out' }, 1)
    })
  }, [ready])

  return (
    <section ref={root} className="relative overflow-hidden bg-navy lg:flex lg:min-h-[100svh] lg:flex-col" aria-roledescription="carousel" aria-label="Kharal's Ventures highlights">
      {/* Slides */}
      <div className="absolute inset-0 h-[100svh] lg:h-auto" data-h-bg>
        {slides.map((s, i) => {
          const isActive = i === active
          const zoom = isActive || i === prev
          return (
            <div
              key={s.image}
              className="absolute inset-0 transition-opacity duration-[1800ms] ease-in-out"
              style={{ opacity: isActive ? 1 : 0 }}
              aria-hidden={!isActive}
              role="group"
              aria-roledescription="slide"
              aria-label={`${i + 1} of ${slides.length}: ${s.label}`}
            >
              <Img
                src={s.image}
                alt={s.alt}
                eager={i === 0}
                className={`h-full w-full object-cover ${zoom ? 'animate-kenburns' : ''}`}
              />
            </div>
          )
        })}
        {/* Navy gradient: 96% on the left fading to transparent on the right */}
        <div className="absolute inset-0 bg-gradient-to-r from-navy/[0.96] via-navy/75 to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-t from-navy via-navy/10 to-navy/50" />
      </div>
      <div className="arch-grid pointer-events-none absolute inset-0" />

      {/* Headline block */}
      <div className="container-site relative flex min-h-[100svh] flex-col justify-center pb-16 pt-44 lg:min-h-0 lg:flex-1 lg:pb-10 lg:pt-48">
        <div className="max-w-3xl">
          <p className="label flex items-center gap-4 text-bronze-light">
            <span data-h-line className="block h-px w-14 origin-left bg-bronze" />
            <span data-h-fade className="ur-able">{t('heroEyebrow')}</span>
          </p>
          <h1 className={`ur-able mt-7 text-[44px] uppercase leading-[1.04] sm:text-6xl lg:text-[74px] ${isUr ? 'text-right' : ''}`}>
            <span className="split-line"><span data-h-word className="split-inner">{t('heroL1')}</span></span>
            <span className="split-line">
              <span data-h-word className="split-inner">
                {t('heroL2')} <span className="text-bronze">{t('heroL3')}</span>
              </span>
            </span>
          </h1>
          <p data-h-fade className="ur-able mt-8 max-w-xl text-[15px] leading-8 text-ivory/80 sm:text-base">{t('heroText')}</p>
          <div data-h-fade className="mt-10 flex flex-wrap gap-4">
            <Button to="/properties" arrow>{t('exploreProps')}</Button>
            <Button to="/construction" variant="outline">{t('ourProjects')}</Button>
          </div>
        </div>

        {/* Mobile slide dots */}
        <div data-h-fade className="mt-12 flex items-center gap-3 md:hidden">
          {slides.map((s, i) => (
            <button key={s.label} type="button" onClick={() => go(i)} aria-label={`Show slide ${i + 1}: ${s.label}`} aria-current={i === active} className="py-3">
              <span className={`block h-px transition-all duration-700 ${i === active ? 'w-10 bg-bronze' : 'w-5 bg-ivory/40'}`} />
            </button>
          ))}
          <span className="label ml-2 text-[10px] text-ivory/70">{slides[active].label}</span>
        </div>
      </div>

      {/* Vertical slide counter (right edge) */}
      <div data-h-fade className="absolute right-6 top-1/2 z-10 hidden -translate-y-1/2 flex-col items-center gap-4 md:flex lg:right-10">
        <div className="h-[1.4em] overflow-hidden font-display text-xl text-ivory" aria-live="polite" aria-atomic="true">
          <div className="flex flex-col transition-transform duration-1000 ease-lux" style={{ transform: `translateY(-${active * 1.4}em)` }}>
            {slides.map((_, i) => (
              <span key={i} className="block h-[1.4em] leading-[1.4em]">{pad(i + 1)}</span>
            ))}
          </div>
        </div>
        <div className="relative h-24 w-px bg-ivory/20">
          <span
            key={`${active}-${paused}`}
            className="absolute inset-0 origin-top bg-bronze"
            style={{ animation: paused ? 'none' : `kvFillY ${INTERVAL}ms linear forwards`, transform: paused ? 'scaleY(1)' : undefined }}
          />
        </div>
        <span className="font-display text-sm text-ivory/50">{pad(slides.length)}</span>
        <span className="label mt-2 rotate-180 text-[9px] text-bronze-light [writing-mode:vertical-rl]">{slides[active].label}</span>
        <ul className="mt-4 flex flex-col gap-2">
          {slides.map((s, i) => (
            <li key={s.label}>
              <button type="button" onClick={() => go(i)} aria-label={`Show slide ${i + 1}: ${s.label}`} aria-current={i === active} className="group flex h-6 w-6 items-center justify-center">
                <span className={`block h-1.5 w-1.5 rotate-45 transition-colors ${i === active ? 'bg-bronze' : 'bg-ivory/30 group-hover:bg-ivory'}`} />
              </button>
            </li>
          ))}
        </ul>
        <button type="button" onClick={() => setPaused((p) => !p)} className="label mt-2 text-[9px] text-ivory/60 hover:text-bronze-light" aria-label={paused ? 'Play slideshow' : 'Pause slideshow'}>
          {paused ? 'Play' : 'Pause'}
        </button>
      </div>

      {/* Search panel docked at the bottom of the hero */}
      <div data-h-panel className="container-site relative z-10 -mt-6 pb-0 lg:mt-0">
        <SearchPanel />
      </div>
    </section>
  )
}
