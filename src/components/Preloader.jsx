import { useLayoutEffect, useRef, useState } from 'react'
import { gsap, lockScroll, prefersReducedMotion } from '../lib/motion'
import { useAppState } from '../context/AppState'
import Monogram from './Monogram'

/**
 * Preloader: the KV monogram draws itself (SVG stroke), the bronze slash
 * drops in, then a two-panel curtain splits to reveal the hero.
 */
export default function Preloader() {
  const { setPreloaded } = useAppState()
  const root = useRef(null)
  const [done, setDone] = useState(false)

  useLayoutEffect(() => {
    lockScroll(true)
    const finish = () => {
      lockScroll(false)
      setPreloaded(true)
      setDone(true)
    }
    if (prefersReducedMotion()) {
      const t = setTimeout(finish, 250)
      return () => clearTimeout(t)
    }
    const ctx = gsap.context(() => {
      const draws = gsap.utils.toArray('[data-draw]')
      draws.forEach((p) => {
        const len = p.getTotalLength ? p.getTotalLength() : 500
        gsap.set(p, { strokeDasharray: len, strokeDashoffset: len })
      })
      const tl = gsap.timeline({ onComplete: finish })
      tl.to(draws, { strokeDashoffset: 0, duration: 1.3, ease: 'power2.inOut', stagger: 0.18 })
        .from('[data-slash]', { y: -90, autoAlpha: 0, duration: 0.7, ease: 'bounce.out' }, '-=0.25')
        .from('[data-pl-word]', { yPercent: 110, duration: 0.8, ease: 'power4.out', stagger: 0.08 }, '-=0.4')
        .from('[data-pl-line]', { scaleX: 0, duration: 0.8, ease: 'expo.out' }, '<')
        .to('[data-pl-center]', { autoAlpha: 0, y: -20, duration: 0.5, ease: 'power2.in' }, '+=0.35')
        .to('[data-curtain="l"]', { xPercent: -100, duration: 1.1, ease: 'power4.inOut' }, '-=0.1')
        .to('[data-curtain="r"]', { xPercent: 100, duration: 1.1, ease: 'power4.inOut' }, '<')
        .add(() => setPreloaded(true), '-=0.75')
    }, root)
    return () => ctx.revert()
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  if (done) return null
  return (
    <div ref={root} className="fixed inset-0 z-[100]" role="status" aria-live="polite" aria-label="Loading Kharal's Ventures">
      <div data-curtain="l" className="absolute inset-y-0 left-0 w-1/2 border-r border-bronze/30 bg-navy" />
      <div data-curtain="r" className="absolute inset-y-0 right-0 w-1/2 bg-navy" />
      <div data-pl-center className="absolute inset-0 flex flex-col items-center justify-center">
        <Monogram className="h-28 w-28 sm:h-32 sm:w-32" />
        <div className="mt-8 overflow-hidden">
          <p data-pl-word className="font-display text-2xl font-bold tracking-[0.12em] text-ivory">KHARAL&rsquo;S</p>
        </div>
        <span data-pl-line className="mt-3 block h-px w-24 bg-bronze" />
        <div className="mt-3 overflow-hidden">
          <p data-pl-word className="text-[10px] uppercase tracking-[0.62em] text-bronze-light">Ventures</p>
        </div>
      </div>
    </div>
  )
}
