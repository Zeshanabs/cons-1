import { useEffect, useLayoutEffect, useRef } from 'react'
import { NavLink } from 'react-router-dom'
import site from '../data/site.json'
import { useLang } from '../context/Lang'
import { gsap, lockScroll, prefersReducedMotion } from '../lib/motion'
import { telLink, mailLink, waLink } from '../lib/utils'
import { NAV } from './nav'
import { Close } from './Icons'
import Monogram from './Monogram'

/** Full-screen navy menu with staggered links. Esc closes; focus is trapped while open. */
export default function MobileMenu({ open, onClose }) {
  const { t, toggle, isUr } = useLang()
  const root = useRef(null)
  const tl = useRef(null)

  useLayoutEffect(() => {
    const el = root.current
    const ctx = gsap.context(() => {
      tl.current = gsap
        .timeline({ paused: true })
        .set(el, { visibility: 'visible' })
        .fromTo(el, { clipPath: 'inset(0 0 100% 0)' }, { clipPath: 'inset(0 0 0% 0)', duration: 0.8, ease: 'power4.inOut' })
        .from('[data-menu-link]', { yPercent: 120, duration: 0.8, ease: 'power4.out', stagger: 0.06 }, '-=0.35')
        .from('[data-menu-fade]', { autoAlpha: 0, y: 20, duration: 0.6, stagger: 0.08 }, '-=0.5')
    }, el)
    return () => ctx.revert()
  }, [])

  useEffect(() => {
    const el = root.current
    if (!tl.current) return
    if (prefersReducedMotion()) {
      tl.current.progress(open ? 1 : 0).pause()
      gsap.set(el, { visibility: open ? 'visible' : 'hidden' })
    } else if (open) tl.current.timeScale(1).play()
    else tl.current.timeScale(1.6).reverse()
    lockScroll(open)
    if (!open) return
    const first = el.querySelector('a, button')
    first && setTimeout(() => first.focus(), 50)
    const onKey = (e) => {
      if (e.key === 'Escape') onClose()
      if (e.key === 'Tab') {
        const f = el.querySelectorAll('a, button')
        const a = f[0], z = f[f.length - 1]
        if (e.shiftKey && document.activeElement === a) { e.preventDefault(); z.focus() }
        else if (!e.shiftKey && document.activeElement === z) { e.preventDefault(); a.focus() }
      }
    }
    document.addEventListener('keydown', onKey)
    return () => document.removeEventListener('keydown', onKey)
  }, [open, onClose])

  return (
    <div
      ref={root}
      id="mobile-menu"
      role="dialog"
      aria-modal="true"
      aria-label="Site menu"
      aria-hidden={!open}
      className="invisible fixed inset-0 z-[60] flex flex-col overflow-y-auto bg-navy"
    >
      <div className="arch-grid pointer-events-none absolute inset-0" />
      <Monogram className="pointer-events-none absolute -right-24 bottom-[-6rem] h-[28rem] w-[28rem] opacity-[0.05]" />
      <div className="container-site relative flex h-[92px] shrink-0 items-center justify-between">
        <span data-menu-fade className="label text-bronze-light">{t('menu')}</span>
        <button type="button" onClick={onClose} className="flex h-11 w-11 items-center justify-center border border-bronze/50 text-ivory hover:bg-bronze" aria-label={t('close')}>
          <Close />
        </button>
      </div>
      <nav aria-label="Mobile" className="container-site relative flex-1 py-6">
        <ul className="space-y-1">
          {NAV.map((item, i) => (
            <li key={item.to} className="overflow-hidden">
              <NavLink
                to={item.to}
                end={item.to === '/'}
                onClick={onClose}
                data-menu-link
                className={({ isActive }) =>
                  `group flex items-baseline gap-5 py-2 font-display text-[34px] uppercase leading-tight transition-colors sm:text-5xl ${isActive ? 'text-bronze-light' : 'text-ivory hover:text-bronze-light'}`
                }
              >
                <span className="font-sans text-[11px] tracking-label text-bronze">{String(i + 1).padStart(2, '0')}</span>
                <span className="ur-able">{t(item.key)}</span>
              </NavLink>
            </li>
          ))}
          <li className="overflow-hidden">
            <NavLink to="/blog" onClick={onClose} data-menu-link className="flex items-baseline gap-5 py-2 font-display text-[34px] uppercase text-ivory hover:text-bronze-light sm:text-5xl">
              <span className="font-sans text-[11px] tracking-label text-bronze">08</span>
              <span className="ur-able">{t('blog')}</span>
            </NavLink>
          </li>
        </ul>
      </nav>
      <div className="container-site relative grid gap-6 border-t border-ivory/10 py-8 text-[13px] text-ivory/70 sm:grid-cols-3">
        <a data-menu-fade href={telLink} className="hover:text-bronze-light">{site.phone}</a>
        <a data-menu-fade href={mailLink} className="hover:text-bronze-light">{site.email}</a>
        <div data-menu-fade className="flex gap-6">
          <a href={waLink()} target="_blank" rel="noopener noreferrer" className="hover:text-bronze-light">WhatsApp</a>
          <button type="button" onClick={toggle} className="hover:text-bronze-light">{isUr ? 'English' : 'اردو'}</button>
        </div>
      </div>
    </div>
  )
}
