import { useLayoutEffect, useRef } from 'react'
import stats from '../data/stats.json'
import { gsap, prefersReducedMotion } from '../lib/motion'

// 7. Stats counters: count up on scroll. Numbers in src/data/stats.json ("sample": true shows the *).
export default function Stats({ light = false }) {
  const root = useRef(null)
  useLayoutEffect(() => {
    if (prefersReducedMotion()) return
    const ctx = gsap.context(() => {
      gsap.utils.toArray('[data-count]').forEach((el) => {
        const target = Number(el.dataset.count)
        const obj = { v: 0 }
        el.textContent = '0'
        gsap.to(obj, {
          v: target,
          duration: 2.4,
          ease: 'power3.out',
          scrollTrigger: { trigger: el, start: 'top 88%', once: true },
          onUpdate: () => (el.textContent = Math.round(obj.v).toLocaleString('en-US')),
        })
      })
    }, root)
    return () => ctx.revert()
  }, [])

  return (
    <section ref={root} className={`relative py-24 sm:py-28 ${light ? 'bg-ivory text-navy' : 'bg-navy-light'}`} aria-label="Company in numbers">
      <div className="container-site">
        <dl className="grid grid-cols-2 gap-y-14 lg:grid-cols-4">
          {stats.items.map((s, i) => (
            <div key={s.label} className={`flex flex-col-reverse px-4 text-center sm:px-8 ${i % 2 === 1 ? 'border-l' : ''} ${i === 2 ? 'lg:border-l' : ''} ${light ? 'border-navy/15' : 'border-bronze/25'}`}>
              <dt className={`label mt-4 text-[10px] ${light ? 'text-navy/60' : 'text-ivory/60'}`}>{s.label}</dt>
              <dd className="font-display text-5xl text-bronze sm:text-6xl">
                <span data-count={s.value}>{s.value.toLocaleString('en-US')}</span>
                {s.suffix}
                {stats.sample && <sup className="ml-1 text-xl text-bronze-light" title="Placeholder figure">*</sup>}
              </dd>
            </div>
          ))}
        </dl>
        {stats.sample && <p className={`mt-12 text-center text-[11px] ${light ? 'text-navy/45' : 'text-ivory/40'}`}>* Placeholder figures for illustration: to be replaced with verified company numbers.</p>}
      </div>
    </section>
  )
}
