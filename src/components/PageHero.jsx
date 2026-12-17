import { useLayoutEffect, useRef } from 'react'
import { Link } from 'react-router-dom'
import { gsap, prefersReducedMotion } from '../lib/motion'
import { useAppState } from '../context/AppState'
import Img from './Img'

/**
 * Inner-page header: photo with navy gradient, breadcrumb, eyebrow and split title.
 * The intro plays once the preloader / page transition has cleared (`ready`).
 */
export default function PageHero({ eyebrow, title, intro, image, alt = '', crumbs = [] }) {
  const root = useRef(null)
  const { ready } = useAppState()
  const lines = Array.isArray(title) ? title : [title]

  // One gsap context for the component's life; the intro is added once `ready`.
  const ctxRef = useRef(null)
  const played = useRef(false) // intro already shown → never hide again (e.g. while leaving the page)
  useLayoutEffect(() => {
    ctxRef.current = gsap.context(() => {}, root)
    return () => ctxRef.current.revert()
  }, [])

  useLayoutEffect(() => {
    if (prefersReducedMotion() || !ctxRef.current) return
    ctxRef.current.add(() => {
      if (played.current) return
      if (!ready) {
        gsap.set('.split-inner', { yPercent: 118 })
        gsap.set('[data-ph-fade]', { autoAlpha: 0, y: 24 })
        gsap.set('[data-ph-line]', { scaleX: 0 })
        gsap.set('[data-ph-img]', { scale: 1.18 })
        return
      }
      played.current = true
      const tl = gsap.timeline()
      tl.fromTo('[data-ph-img]', { scale: 1.18 }, { scale: 1, duration: 2.4, ease: 'power3.out' }, 0)
        .fromTo('[data-ph-line]', { scaleX: 0 }, { scaleX: 1, duration: 1.2, ease: 'expo.out' }, 0.1)
        .fromTo('.split-inner', { yPercent: 118 }, { yPercent: 0, duration: 1.2, ease: 'power4.out', stagger: 0.12 }, 0.15)
        .fromTo('[data-ph-fade]', { autoAlpha: 0, y: 24 }, { autoAlpha: 1, y: 0, duration: 1, ease: 'power3.out', stagger: 0.1 }, 0.45)
    })
  }, [ready])

  return (
    <section ref={root} className="relative flex min-h-[68vh] items-end overflow-hidden bg-navy pb-16 pt-44 sm:min-h-[72vh] sm:pb-24">
      <div className="absolute inset-0">
        <Img src={image} alt={alt} eager className="h-full w-full object-cover" data-ph-img />
        <div className="absolute inset-0 bg-gradient-to-r from-navy via-navy/85 to-navy/30" />
        <div className="absolute inset-0 bg-gradient-to-t from-navy via-transparent to-navy/60" />
      </div>
      <div className="arch-grid pointer-events-none absolute inset-0" />
      <div className="container-site relative">
        {crumbs.length > 0 && (
          <nav aria-label="Breadcrumb" data-ph-fade className="mb-8">
            <ol className="label flex flex-wrap items-center gap-3 text-[10px] text-ivory/60">
              <li><Link to="/" className="hover:text-bronze-light">Home</Link></li>
              {crumbs.map((c, i) => (
                <li key={i} className="flex items-center gap-3">
                  <span className="text-bronze" aria-hidden="true">/</span>
                  {c.to ? <Link to={c.to} className="hover:text-bronze-light">{c.label}</Link> : <span aria-current="page" className="text-ivory">{c.label}</span>}
                </li>
              ))}
            </ol>
          </nav>
        )}
        {eyebrow && (
          <p data-ph-fade className="label flex items-center gap-4 text-bronze-light">
            <span data-ph-line className="block h-px w-12 origin-left bg-bronze" />
            {eyebrow}
          </p>
        )}
        <h1 className="mt-6 max-w-5xl text-[40px] uppercase leading-[1.05] sm:text-6xl lg:text-[76px]">
          {lines.map((l, i) => (
            <span className="split-line" key={i}>
              <span className="split-inner">{l}</span>
            </span>
          ))}
        </h1>
        {intro && <p data-ph-fade className="mt-8 max-w-2xl font-serif text-[16px] italic leading-8 text-ivory/75 sm:text-lg">{intro}</p>}
      </div>
    </section>
  )
}
