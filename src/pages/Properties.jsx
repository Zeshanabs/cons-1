import { useLayoutEffect, useMemo, useRef, useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import properties from '../data/properties.json'
import site from '../data/site.json'
import useReveal from '../hooks/useReveal'
import usePageMeta from '../hooks/usePageMeta'
import { gsap, prefersReducedMotion } from '../lib/motion'
import PageHero from '../components/PageHero'
import PropertyCard from '../components/PropertyCard'
import CtaBand from '../components/CtaBand'

// Price buckets match the labels in site.json → budgets / rentBudgets (same order).
const SALE_BUCKETS = [[0, 1e7], [1e7, 3e7], [3e7, 6e7], [6e7, Infinity]]
const RENT_BUCKETS = [[0, 150000], [150000, 300000], [300000, Infinity]]
const PURPOSES = [
  ['all', 'All'],
  ['sale', 'For Sale'],
  ['rent', 'For Rent'],
  ['new-build', 'New Build'],
]
const sizeToMarla = (s) => {
  if (!s) return null
  const n = parseFloat(s)
  return /kanal/i.test(s) ? n * 20 : n
}

export default function Properties() {
  const ref = useRef(null)
  const gridRef = useRef(null)
  usePageMeta('Properties', 'Verified houses, plots, apartments and commercial property for sale and rent in DHA, Gulberg Residencia, Bahria Enclave and B-17, Islamabad.')
  useReveal(ref)
  const [params, setParams] = useSearchParams()
  const [sort, setSort] = useState('featured')

  const f = {
    purpose: params.get('purpose') || 'all',
    type: params.get('type') || '',
    location: params.get('location') || '',
    budget: params.get('budget') || '',
    size: params.get('size') || '',
  }
  const update = (k, v) => {
    const next = new URLSearchParams(params)
    v ? next.set(k, v) : next.delete(k)
    if (k === 'purpose') next.delete('budget')
    setParams(next, { replace: true })
  }
  const reset = () => setParams({}, { replace: true })

  const budgets = f.purpose === 'rent' ? site.rentBudgets : site.budgets
  const results = useMemo(() => {
    let list = properties.items.filter((p) => {
      if (f.purpose !== 'all' && p.purpose !== f.purpose && !(f.purpose === 'sale' && p.purpose === 'new-build')) return false
      if (f.type && p.type !== f.type) return false
      if (f.location && p.location !== f.location) return false
      if (f.size) {
        const want = sizeToMarla(f.size)
        if (/\+/.test(f.size) ? p.sizeValue < want : p.sizeValue !== want) return false
      }
      if (f.budget) {
        const isRent = f.purpose === 'rent'
        const idx = (isRent ? site.rentBudgets : site.budgets).indexOf(f.budget)
        const b = (isRent ? RENT_BUCKETS : SALE_BUCKETS)[idx]
        if (b) {
          if (!isRent && p.purpose === 'rent') return false
          if (p.price < b[0] || p.price >= b[1]) return false
        }
      }
      return true
    })
    if (sort === 'low') list = [...list].sort((a, b) => a.price - b.price)
    if (sort === 'high') list = [...list].sort((a, b) => b.price - a.price)
    if (sort === 'featured') list = [...list].sort((a, b) => Number(b.featured) - Number(a.featured))
    return list
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [params, sort])

  // Re-animate the grid whenever the results change.
  useLayoutEffect(() => {
    if (prefersReducedMotion() || !gridRef.current) return
    const ctx = gsap.context(() => {
      gsap.fromTo(gridRef.current.children, { autoAlpha: 0, y: 30 }, { autoAlpha: 1, y: 0, duration: 0.7, stagger: 0.07, ease: 'power3.out' })
    }, gridRef)
    return () => ctx.revert()
  }, [results])

  const sel = 'field-dark mt-1'
  const activeCount = ['type', 'location', 'budget', 'size'].filter((k) => f[k]).length + (f.purpose !== 'all' ? 1 : 0)

  return (
    <div ref={ref}>
      <PageHero
        eyebrow="Curated Listings"
        title={['Properties', <span key="b" className="text-bronze">In Islamabad</span>]}
        intro="Every home, plot and commercial unit below is checked against society records before it is listed."
        image={site.images.propertiesHero}
        alt="Luxury residence at dusk"
        crumbs={[{ label: 'Properties' }]}
      />

      <section className="pb-28 pt-16 sm:pb-36" aria-label="Property listings">
        <div className="container-site">
          {/* Filters */}
          <div className="border border-bronze/25 bg-navy-light p-6 sm:p-8" role="search" aria-label="Filter properties">
            <div className="flex flex-wrap gap-2" role="group" aria-label="Purpose">
              {PURPOSES.map(([v, l]) => (
                <button
                  key={v}
                  type="button"
                  aria-pressed={f.purpose === v}
                  onClick={() => update('purpose', v === 'all' ? '' : v)}
                  className={`label px-5 py-3 text-[10px] transition-colors ${f.purpose === v ? 'bg-bronze text-ivory' : 'border border-ivory/15 text-ivory/70 hover:border-bronze hover:text-ivory'}`}
                >
                  {l}
                </button>
              ))}
            </div>
            <div className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-5">
              <div>
                <label htmlFor="f-type" className="label text-[9px] text-bronze-light">Type</label>
                <select id="f-type" className={sel} value={f.type} onChange={(e) => update('type', e.target.value)}>
                  <option value="">Any type</option>
                  {site.propertyTypes.map((t) => <option key={t}>{t}</option>)}
                </select>
              </div>
              <div>
                <label htmlFor="f-loc" className="label text-[9px] text-bronze-light">Area</label>
                <select id="f-loc" className={sel} value={f.location} onChange={(e) => update('location', e.target.value)}>
                  <option value="">All areas</option>
                  {site.locations.map((t) => <option key={t}>{t}</option>)}
                </select>
              </div>
              <div>
                <label htmlFor="f-size" className="label text-[9px] text-bronze-light">Size</label>
                <select id="f-size" className={sel} value={f.size} onChange={(e) => update('size', e.target.value)}>
                  <option value="">Any size</option>
                  {site.sizes.map((t) => <option key={t}>{t}</option>)}
                </select>
              </div>
              <div>
                <label htmlFor="f-price" className="label text-[9px] text-bronze-light">Price (PKR)</label>
                <select id="f-price" className={sel} value={f.budget} onChange={(e) => update('budget', e.target.value)}>
                  <option value="">Any price</option>
                  {budgets.map((t) => <option key={t}>{t}</option>)}
                </select>
              </div>
              <div>
                <label htmlFor="f-sort" className="label text-[9px] text-bronze-light">Sort</label>
                <select id="f-sort" className={sel} value={sort} onChange={(e) => setSort(e.target.value)}>
                  <option value="featured">Featured first</option>
                  <option value="low">Price: low to high</option>
                  <option value="high">Price: high to low</option>
                </select>
              </div>
            </div>
          </div>

          <div className="mt-10 flex items-center justify-between gap-4">
            <p className="label text-[10px] text-ivory/60" aria-live="polite">
              <span className="text-bronze-light">{String(results.length).padStart(2, '0')}</span> {results.length === 1 ? 'property' : 'properties'} found
            </p>
            {activeCount > 0 && (
              <button type="button" onClick={reset} className="link-line label text-[10px] text-bronze-light">Clear filters ({activeCount})</button>
            )}
          </div>

          {results.length ? (
            <div ref={gridRef} className="mt-8 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
              {results.map((p, i) => <PropertyCard key={p.slug} p={p} index={i} />)}
            </div>
          ) : (
            <div className="mt-8 border border-dashed border-bronze/30 p-16 text-center">
              <p className="font-display text-2xl uppercase">No exact matches</p>
              <p className="mx-auto mt-4 max-w-md text-ivory/60">Many of our best listings are shared privately. Tell us what you need and we will match you personally.</p>
              <button type="button" onClick={reset} className="btn btn-outline mt-8">Clear filters</button>
            </div>
          )}
          {properties.sample && <p className="mt-10 text-[11px] text-ivory/35">Sample listings for layout: replace in src/data/properties.json.</p>}
        </div>
      </section>
      <CtaBand />
    </div>
  )
}
