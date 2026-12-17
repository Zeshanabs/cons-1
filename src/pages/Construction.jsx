import { useMemo, useRef, useState } from 'react'
import projects from '../data/projects.json'
import site from '../data/site.json'
import useReveal from '../hooks/useReveal'
import usePageMeta from '../hooks/usePageMeta'
import PageHero from '../components/PageHero'
import SectionHeading from '../components/SectionHeading'
import Img from '../components/Img'
import Button from '../components/Button'
import CtaBand from '../components/CtaBand'
import { Check } from '../components/Icons'

// CONSTRUCTION PAGE: services, process, project gallery. Content: src/data/projects.json.
export default function Construction() {
  const ref = useRef(null)
  const [filter, setFilter] = useState('All')
  usePageMeta('Design & Construction', 'Grey structure, turnkey homes, renovation and commercial construction in Islamabad, designed, costed and supervised by Kharal\'s Ventures.')
  useReveal(ref)
  const list = useMemo(() => (filter === 'All' ? projects.items : projects.items.filter((p) => p.status === filter)), [filter])

  return (
    <div ref={ref}>
      <PageHero
        eyebrow="Design & Construction"
        title={['Crafted to', <>Stand for <span key="g" className="text-bronze">Generations</span></>]}
        intro="From the first soil test to the final handover, one accountable team."
        image={site.images.constructionHero}
        alt="Engineers inspecting a construction site"
        crumbs={[{ label: 'Construction' }]}
      />

      {/* Services */}
      <section className="py-28 sm:py-36" aria-labelledby="services-title">
        <div className="container-site">
          <SectionHeading eyebrow="What We Build" lines={['Four Ways', 'to Build With Us']} intro="Choose the level of involvement that suits you. Every contract comes with a line-by-line BOQ, stage-wise payments and weekly photo reports." />
          <div className="mt-20 space-y-24 sm:space-y-32">
            {projects.services.map((s, i) => (
              <article key={s.key} className="grid items-center gap-10 lg:grid-cols-12 lg:gap-16">
                <div className={`relative lg:col-span-7 ${i % 2 ? 'lg:order-2' : ''}`}>
                  <div data-reveal-img className="aspect-[16/10] overflow-hidden">
                    <Img src={s.image} alt={s.title} sizes="(min-width:1024px) 58vw, 100vw" className="h-full w-full object-cover" />
                  </div>
                  <span className="absolute -top-8 left-6 z-10 font-display text-7xl text-bronze/60 sm:text-8xl" aria-hidden="true">0{i + 1}</span>
                </div>
                <div className="lg:col-span-5">
                  <p data-fade className="label text-[10px] text-bronze-light">Service 0{i + 1}</p>
                  <h3 data-fade className="mt-4 font-display text-3xl uppercase sm:text-4xl">{s.title}</h3>
                  <span data-line className="mt-6 block h-px w-16 bg-bronze" />
                  <p data-fade className="mt-6 text-ivory/70">{s.text}</p>
                  <ul data-stagger className="mt-8 space-y-3 text-[14px]">
                    {s.points.map((pt) => <li key={pt} className="flex items-center gap-3"><Check className="text-bronze" />{pt}</li>)}
                  </ul>
                  <div data-fade className="mt-10">
                    <Button to={`/contact?interest=Construction&message=${encodeURIComponent(`I'd like a quote for ${s.title}.`)}`} variant="outline" arrow>Request a Quote</Button>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Process */}
      <section className="relative bg-ivory py-28 text-navy sm:py-36" aria-labelledby="process-title">
        <div className="container-site">
          <SectionHeading eyebrow="How We Work" lines={['Our Process']} dark align="center" />
          <ol className="relative mt-20 grid gap-12 lg:grid-cols-5 lg:gap-6">
            <span data-line className="absolute left-0 right-0 top-[22px] hidden h-px bg-bronze/50 lg:block" aria-hidden="true" />
            {projects.process.map((s) => (
              <li key={s.no} data-fade className="relative">
                <span className="relative z-10 flex h-11 w-11 items-center justify-center border border-bronze bg-ivory font-display text-sm text-bronze">{s.no}</span>
                <h3 className="mt-6 font-display text-lg uppercase">{s.title}</h3>
                <p className="mt-3 text-[14px] text-navy/65">{s.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Project gallery */}
      <section className="py-28 sm:py-36" aria-labelledby="proj-title">
        <div className="container-site">
          <div className="flex flex-col justify-between gap-8 md:flex-row md:items-end">
            <SectionHeading eyebrow="Portfolio" lines={['Completed &', 'Ongoing Projects']} />
            <div className="flex gap-2" role="group" aria-label="Filter projects">
              {['All', 'Completed', 'Ongoing'].map((f) => (
                <button key={f} type="button" aria-pressed={filter === f} onClick={() => setFilter(f)} className={`label px-5 py-3 text-[10px] transition-colors ${filter === f ? 'bg-bronze text-ivory' : 'border border-ivory/15 text-ivory/70 hover:border-bronze'}`}>
                  {f}
                </button>
              ))}
            </div>
          </div>
          <div className="mt-14 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {list.map((p) => (
              <article key={p.title} className="card-lift group bg-navy-light">
                <div className="relative aspect-[4/3] overflow-hidden">
                  <Img src={p.image} alt={`${p.title}, ${p.location}`} sizes="(min-width:1024px) 33vw, 50vw" className="h-full w-full object-cover transition-transform duration-[1.6s] group-hover:scale-110" />
                  <span className={`label absolute left-5 top-5 px-3 py-1.5 text-[9px] ${p.status === 'Completed' ? 'bg-ivory text-navy' : 'bg-bronze text-ivory'}`}>{p.status}</span>
                </div>
                <div className="p-6">
                  <p className="label text-[10px] text-bronze-light">{p.type}</p>
                  <h3 className="mt-2 font-display text-xl uppercase">{p.title}</h3>
                  <p className="mt-1 text-[13px] text-ivory/60">{p.location} · {p.year}</p>
                  <div className="mt-5 h-px bg-ivory/10" role="progressbar" aria-valuenow={p.progress} aria-valuemin={0} aria-valuemax={100} aria-label={`${p.title} progress`}>
                    <div className="h-px bg-bronze" style={{ width: `${p.progress}%` }} />
                  </div>
                  <p className="mt-2 text-right text-[11px] text-ivory/50">{p.progress}% complete</p>
                </div>
              </article>
            ))}
          </div>
          {projects.sample && <p className="mt-8 text-[11px] text-ivory/35">Sample project names for layout: replace in src/data/projects.json.</p>}
        </div>
      </section>

      <CtaBand eyebrow="Construction Quote" lines={['Have a Plot?', <>Let&rsquo;s <span key="b" className="text-bronze">Build</span> on It</>]} text="Share your plot size and requirements, and we'll send a costed estimate with a clear schedule." image={site.images.constructionProcess} />
    </div>
  )
}
