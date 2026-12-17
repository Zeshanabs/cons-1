import { useEffect, useRef, useState } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import site from '../data/site.json'
import { useLang } from '../context/Lang'
import { telLink, mailLink } from '../lib/utils'
import { HeaderLogo } from './Logo'
import Button from './Button'
import MobileMenu from './MobileMenu'
import { Mail, Phone } from './Icons'
import { NAV } from './nav'

const TOPBAR = 38 // px: height of the utility bar

/**
 * Fixed header = 38px utility bar + main nav.
 * - transparent over the hero, solid navy + blur once scrolled
 * - hides on scroll-down, shows (nav only) on scroll-up
 */
export default function Header() {
  const { t, toggle, isUr } = useLang()
  const [scrolled, setScrolled] = useState(false)
  const [hidden, setHidden] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const lastY = useRef(0)
  const { pathname } = useLocation()

  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY
      setScrolled(y > 60)
      if (Math.abs(y - lastY.current) > 6) {
        setHidden(y > lastY.current && y > 320)
        lastY.current = y
      }
    }
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => setMenuOpen(false), [pathname])

  const translate = menuOpen ? 0 : hidden ? '-100%' : scrolled ? `-${TOPBAR}px` : 0

  return (
    <>
      <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:bg-bronze focus:px-4 focus:py-2 focus:text-ivory">
        Skip to content
      </a>
      <header
        className="fixed inset-x-0 top-0 z-50 transition-transform duration-700 ease-out"
        style={{ transform: `translateY(${translate})` }}
      >
        {/* 1. Utility bar */}
        <div
          className={`border-b border-ivory/10 transition-colors duration-500 ${scrolled ? 'bg-navy-deep' : 'bg-navy-deep/30 backdrop-blur-sm'}`}
          style={{ height: TOPBAR }}
        >
          <div className="container-site flex h-full items-center justify-between text-[11px] tracking-[0.12em] text-ivory/70">
            <div className="flex items-center gap-6">
              <a href={telLink} className="flex items-center gap-2 transition-colors hover:text-bronze-light">
                <Phone className="text-bronze" width="13" height="13" />
                <span>{site.phone}</span>
              </a>
              <a href={mailLink} className="hidden items-center gap-2 transition-colors hover:text-bronze-light sm:flex">
                <Mail className="text-bronze" width="13" height="13" />
                <span>{site.email}</span>
              </a>
            </div>
            <div className="flex items-center gap-3 uppercase sm:gap-4">
              <Link to="/govt-projects" className="ur-able transition-colors hover:text-bronze-light">{t('tenders')}</Link>
              <span className="text-bronze/60">|</span>
              <Link to="/careers" className="ur-able transition-colors hover:text-bronze-light">{t('careers')}</Link>
              <span className="text-bronze/60">|</span>
              <button
                type="button"
                onClick={toggle}
                className={`transition-colors hover:text-bronze-light ${isUr ? 'tracking-[0.12em]' : 'font-urdu text-[12px] normal-case tracking-normal'}`}
                aria-label={isUr ? 'Switch to English' : 'اردو میں دیکھیں (Switch to Urdu)'}
                lang={isUr ? 'en' : 'ur'}
              >
                {isUr ? 'English' : 'اردو'}
              </button>
            </div>
          </div>
        </div>

        {/* 2. Main nav */}
        <div
          className={`transition-[background-color,border-color,backdrop-filter] duration-500 ${
            scrolled ? 'border-b border-bronze/20 bg-navy/85 backdrop-blur-xl' : 'border-b border-transparent bg-transparent'
          }`}
        >
          <div className={`container-site flex items-center justify-between transition-[height] duration-500 ${scrolled ? 'h-[76px]' : 'h-[92px]'}`}>
            <HeaderLogo />

            <nav aria-label="Main" className="hidden xl:block">
              <ul className="flex items-center gap-7">
                {NAV.map((item) => (
                  <li key={item.to}>
                    <NavLink
                      to={item.to}
                      end={item.to === '/'}
                      className={({ isActive }) =>
                        `link-line ur-able text-[11px] font-medium uppercase tracking-[0.2em] transition-colors hover:text-bronze-light ${isActive ? 'text-bronze-light' : 'text-ivory/85'}`
                      }
                    >
                      {t(item.key)}
                    </NavLink>
                  </li>
                ))}
              </ul>
            </nav>

            <div className="flex items-center gap-4">
              <Button to="/contact?interest=Buy" variant="outline" className="hidden !px-6 !py-3.5 sm:inline-flex">
                {t('bookVisit')}
              </Button>
              <button
                type="button"
                className="group flex h-11 w-11 flex-col items-center justify-center gap-[7px] border border-bronze/50 xl:hidden"
                aria-label={t('menu')}
                aria-expanded={menuOpen}
                aria-controls="mobile-menu"
                onClick={() => setMenuOpen(true)}
              >
                <span className="block h-px w-5 bg-ivory transition-all group-hover:w-6" />
                <span className="block h-px w-5 bg-bronze transition-all group-hover:w-3" />
              </button>
            </div>
          </div>
        </div>
      </header>
      <MobileMenu open={menuOpen} onClose={() => setMenuOpen(false)} />
    </>
  )
}
