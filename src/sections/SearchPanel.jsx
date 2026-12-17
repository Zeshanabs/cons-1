import { useLayoutEffect, useRef, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import site from '../data/site.json'
import { useLang } from '../context/Lang'
import { gsap, prefersReducedMotion } from '../lib/motion'
import { Arrow } from '../components/Icons'

const TABS = [
  { id: 'buy', key: 'buy' },
  { id: 'sell', key: 'sell' },
  { id: 'rent', key: 'rent' },
  { id: 'quote', key: 'quote' },
]

function Field({ id, label, children }) {
  return (
    <div className="border-b border-navy/10 px-6 py-4 sm:border-r lg:border-b-0" data-sp-field>
      <label htmlFor={id} className="label block text-[9px] text-bronze">{label}</label>
      {children}
    </div>
  )
}

/**
 * Ivory property search with tabs BUY | SELL | RENT | CONSTRUCTION QUOTE.
 * Buy/Rent → /properties with filters; Sell & Construction Quote → contact form pre-filled.
 * Dropdown options come from src/data/site.json (locations, propertyTypes, sizes, budgets).
 */
export default function SearchPanel() {
  const { t } = useLang()
  const navigate = useNavigate()
  const [tab, setTab] = useState('buy')
  const [q, setQ] = useState({ location: '', type: '', size: '', budget: '', plot: '10 Marla', covered: '', scope: 'Grey Structure', city: 'Islamabad' })
  const fieldsRef = useRef(null)
  const tabRefs = useRef([])

  const set = (k) => (e) => setQ((s) => ({ ...s, [k]: e.target.value }))

  useLayoutEffect(() => {
    if (prefersReducedMotion() || !fieldsRef.current) return
    const ctx = gsap.context(() => {
      gsap.fromTo('[data-sp-field]', { autoAlpha: 0, y: 14 }, { autoAlpha: 1, y: 0, duration: 0.6, stagger: 0.06, ease: 'power3.out' })
    }, fieldsRef)
    return () => ctx.revert()
  }, [tab])

  const onTabKey = (e, i) => {
    if (e.key !== 'ArrowRight' && e.key !== 'ArrowLeft') return
    const n = (i + (e.key === 'ArrowRight' ? 1 : -1) + TABS.length) % TABS.length
    setTab(TABS[n].id)
    tabRefs.current[n]?.focus()
  }

  const submit = (e) => {
    e.preventDefault()
    if (tab === 'quote') {
      const msg = `Construction quote request. Plot size: ${q.plot}; Covered area: ${q.covered || 'n/a'} sq ft; Scope: ${q.scope}; City: ${q.city}.`
      navigate(`/contact?interest=Construction&message=${encodeURIComponent(msg)}`)
      return
    }
    if (tab === 'sell') {
      const msg = `I want to sell a ${q.size || ''} ${q.type || 'property'} in ${q.location || 'Islamabad'}. Expected price: ${q.budget || 'to be discussed'}.`
      navigate(`/contact?interest=Sell&message=${encodeURIComponent(msg.replace(/\s+/g, ' '))}`)
      return
    }
    const p = new URLSearchParams()
    p.set('purpose', tab === 'rent' ? 'rent' : 'sale')
    if (q.location) p.set('location', q.location)
    if (q.type) p.set('type', q.type)
    if (q.size) p.set('size', q.size)
    if (q.budget) p.set('budget', q.budget)
    navigate(`/properties?${p.toString()}`)
  }

  const sel = 'mt-1 w-full cursor-pointer appearance-none border-0 bg-transparent p-0 pr-5 text-[14px] font-medium text-navy focus:outline-none focus:ring-0'
  const chevron = { backgroundImage: "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='10' height='6' fill='none'%3E%3Cpath d='M1 1l4 4 4-4' stroke='%23AA784E' stroke-width='1.4'/%3E%3C/svg%3E\")", backgroundRepeat: 'no-repeat', backgroundPosition: 'right center' }
  const budgets = tab === 'rent' ? site.rentBudgets : site.budgets

  return (
    <div className="lg:-mb-px">
      <div role="tablist" aria-label="Search type" className="flex overflow-x-auto">
        {TABS.map((tb, i) => (
          <button
            key={tb.id}
            ref={(el) => (tabRefs.current[i] = el)}
            role="tab"
            id={`sp-tab-${tb.id}`}
            aria-selected={tab === tb.id}
            aria-controls="sp-panel"
            tabIndex={tab === tb.id ? 0 : -1}
            onClick={() => setTab(tb.id)}
            onKeyDown={(e) => onTabKey(e, i)}
            className={`ur-able label shrink-0 whitespace-nowrap px-5 py-4 text-[10px] transition-colors duration-500 sm:px-7 ${
              tab === tb.id ? 'bg-ivory text-navy' : 'bg-navy/70 text-ivory/75 backdrop-blur hover:text-bronze-light'
            }`}
          >
            {t(tb.key)}
          </button>
        ))}
      </div>
      <form
        id="sp-panel"
        role="tabpanel"
        aria-labelledby={`sp-tab-${tab}`}
        onSubmit={submit}
        className="grid bg-ivory text-navy shadow-[0_40px_80px_-30px_rgba(0,0,0,0.6)] sm:grid-cols-2 lg:grid-cols-[repeat(4,minmax(0,1fr))_200px]"
      >
        <div ref={fieldsRef} className="contents">
          {tab !== 'quote' ? (
            <>
              <Field id="sp-location" label="Location">
                <select id="sp-location" className={sel} style={chevron} value={q.location} onChange={set('location')}>
                  <option value="">All locations</option>
                  {site.locations.map((l) => <option key={l}>{l}</option>)}
                </select>
              </Field>
              <Field id="sp-type" label="Property Type">
                <select id="sp-type" className={sel} style={chevron} value={q.type} onChange={set('type')}>
                  <option value="">Any type</option>
                  {site.propertyTypes.map((l) => <option key={l}>{l}</option>)}
                </select>
              </Field>
              <Field id="sp-size" label="Size (Marla / Kanal)">
                <select id="sp-size" className={sel} style={chevron} value={q.size} onChange={set('size')}>
                  <option value="">Any size</option>
                  {site.sizes.map((l) => <option key={l}>{l}</option>)}
                </select>
              </Field>
              <Field id="sp-budget" label={tab === 'sell' ? 'Expected Price (PKR)' : 'Budget (PKR Lac / Crore)'}>
                <select id="sp-budget" className={sel} style={chevron} value={q.budget} onChange={set('budget')}>
                  <option value="">Any budget</option>
                  {budgets.map((l) => <option key={l}>{l}</option>)}
                </select>
              </Field>
            </>
          ) : (
            <>
              <Field id="sp-plot" label="Plot Size">
                <select id="sp-plot" className={sel} style={chevron} value={q.plot} onChange={set('plot')}>
                  {site.sizes.map((l) => <option key={l}>{l}</option>)}
                </select>
              </Field>
              <Field id="sp-covered" label="Covered Area (sq ft)">
                <input id="sp-covered" inputMode="numeric" placeholder="e.g. 4,500" className={`${sel} placeholder:text-navy/40`} value={q.covered} onChange={set('covered')} />
              </Field>
              <Field id="sp-scope" label="Grey Structure / Turnkey">
                <select id="sp-scope" className={sel} style={chevron} value={q.scope} onChange={set('scope')}>
                  <option>Grey Structure</option>
                  <option>Turnkey</option>
                  <option>Renovation</option>
                  <option>Commercial</option>
                </select>
              </Field>
              <Field id="sp-city" label="City">
                <select id="sp-city" className={sel} style={chevron} value={q.city} onChange={set('city')}>
                  <option>Islamabad</option>
                  <option>Rawalpindi</option>
                  <option>Other</option>
                </select>
              </Field>
            </>
          )}
        </div>
        <button type="submit" className="btn btn-navy col-span-full min-h-[76px] !px-6 text-[12px] lg:col-span-1">
          <span className="ur-able">{tab === 'quote' ? 'Get Quote' : t('search')}</span>
          <Arrow className="btn-arrow" />
        </button>
      </form>
    </div>
  )
}
