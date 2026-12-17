import { Link } from 'react-router-dom'
import tenders from '../data/tenders.json'
import Img from '../components/Img'
import SplitHeading from '../components/SplitHeading'
import StatusPill from '../components/StatusPill'
import { Arrow } from '../components/Icons'

// 9. Government projects teaser: 3 recent public-sector works + "View Tenders".
export default function GovtTeaser() {
  const items = tenders.items.slice(0, 3)
  return (
    <section className="relative bg-ivory py-28 text-navy sm:py-36" aria-labelledby="govt-teaser-title">
      <div className="container-site">
        <div className="grid gap-10 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <p data-fade className="eyebrow !text-bronze">Public-Sector Contracting</p>
            <SplitHeading id="govt-teaser-title" lines={['Infrastructure for', <>the <span className="text-bronze">Common Good</span></>]} className="mt-6 text-[34px] uppercase sm:text-5xl" />
            <span data-line className="mt-8 block h-px w-24 bg-bronze" />
          </div>
          <div data-fade className="lg:col-span-5">
            <p className="text-navy/70">Registered with SECP and FBR, we bid for and deliver civil works for federal and provincial departments, with the same specification discipline we bring to private homes.</p>
            <Link to="/govt-projects" className="link-line label mt-6 text-[11px] text-bronze">View Tenders <Arrow /></Link>
          </div>
        </div>

        <div data-stagger className="mt-16 grid gap-px bg-navy/10 md:grid-cols-3">
          {items.map((w, i) => (
            <article key={w.project} className="group flex flex-col bg-ivory">
              <div className="relative aspect-[3/2] overflow-hidden">
                <Img src={w.image} alt={w.project} sizes="(min-width:768px) 33vw, 100vw" className="h-full w-full object-cover grayscale-[40%] transition-all duration-[1.4s] group-hover:scale-105 group-hover:grayscale-0" />
              </div>
              <div className="flex flex-1 flex-col p-7">
                <div className="flex items-center justify-between">
                  <span className="font-display text-3xl text-bronze/50">0{i + 1}</span>
                  <StatusPill status={w.status} light />
                </div>
                <h3 className="mt-5 font-display text-xl uppercase leading-snug">{w.project}</h3>
                <p className="mt-3 text-[13px] text-navy/60">{w.department}</p>
                <p className="label mt-auto pt-6 text-[10px] text-navy/50">{w.location} · {w.year}</p>
              </div>
            </article>
          ))}
        </div>
        {tenders.sample && <p className="mt-6 text-[11px] text-navy/45">Sample works shown for layout: replace in src/data/tenders.json.</p>}
      </div>
    </section>
  )
}
