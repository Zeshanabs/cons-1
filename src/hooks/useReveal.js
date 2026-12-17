import { useLayoutEffect } from 'react'
import { gsap, prefersReducedMotion } from '../lib/motion'

/**
 * Scroll-triggered reveals for everything inside `scopeRef`.
 * Mark up elements with data attributes:
 *   data-split          → children .split-inner lines rise out of a mask (SplitHeading does this)
 *   data-line           → thin bronze line draws from 0 to full width ("center" to grow from middle)
 *   data-reveal-img     → clip-path wipe + inner <img> scales 1.15 → 1
 *   data-fade           → fade + rise (optional data-delay="0.2")
 *   data-stagger        → direct children fade + rise one after another
 * With prefers-reduced-motion everything is simply shown.
 */
export default function useReveal(scopeRef, deps = []) {
  useLayoutEffect(() => {
    if (!scopeRef.current || prefersReducedMotion()) return
    const ctx = gsap.context(() => {
      const st = (el, start = 'top 86%') => ({ trigger: el, start, once: true })

      gsap.utils.toArray('[data-split]').forEach((el) => {
        const lines = el.querySelectorAll('.split-inner')
        if (!lines.length) return
        gsap.from(lines, {
          yPercent: 118,
          rotate: 2,
          duration: 1.15,
          ease: 'power4.out',
          stagger: 0.12,
          scrollTrigger: st(el, 'top 90%'),
        })
      })

      gsap.utils.toArray('[data-line]').forEach((el) => {
        gsap.from(el, {
          scaleX: 0,
          transformOrigin: el.dataset.line === 'center' ? 'center' : 'left center',
          duration: 1.5,
          ease: 'expo.out',
          scrollTrigger: st(el, 'top 92%'),
        })
      })

      gsap.utils.toArray('[data-reveal-img]').forEach((el) => {
        const img = el.querySelector('img')
        const dir = el.dataset.revealImg === 'up' ? 'inset(100% 0 0 0)' : 'inset(0 100% 0 0)'
        const tl = gsap.timeline({ scrollTrigger: st(el, 'top 85%') })
        tl.fromTo(el, { clipPath: dir }, { clipPath: 'inset(0% 0% 0% 0%)', duration: 1.5, ease: 'power4.inOut' })
        if (img) tl.fromTo(img, { scale: 1.15 }, { scale: 1, duration: 2, ease: 'power3.out' }, 0)
      })

      gsap.utils.toArray('[data-fade]').forEach((el) => {
        gsap.from(el, {
          y: 40,
          autoAlpha: 0,
          duration: 1.1,
          ease: 'power3.out',
          delay: parseFloat(el.dataset.delay || 0),
          scrollTrigger: st(el),
        })
      })

      gsap.utils.toArray('[data-stagger]').forEach((el) => {
        gsap.from(el.children, {
          y: 50,
          autoAlpha: 0,
          duration: 1,
          ease: 'power3.out',
          stagger: 0.12,
          scrollTrigger: st(el),
        })
      })
    }, scopeRef)
    return () => ctx.revert()
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, deps)
}
