import { Link } from 'react-router-dom'
import divisions from '../data/divisions.json'
import { Arrow } from '../components/Icons'

// 5. Divisions strip: 4 columns; hover/focus reveals the description and arrow.
export default function Divisions() {
  return (
    <section className="relative border-y border-bronze/25 bg-navy-deep" aria-label="Our divisions">
      <ul data-stagger className="grid sm:grid-cols-2 lg:grid-cols-4">
        {divisions.items.map((d) => (
          <li key={d.no} className="border-b border-bronze/15 sm:border-r lg:border-b-0 last:border-r-0">
            <Link to={d.link} className="group relative flex h-full min-h-[300px] flex-col overflow-hidden p-8 sm:p-10 lg:min-h-[360px]">
              <span className="absolute inset-0 origin-bottom scale-y-0 bg-navy-light transition-transform duration-700 ease-lux group-hover:scale-y-100 group-focus-visible:scale-y-100" aria-hidden="true" />
              <span className="relative font-display text-5xl text-bronze/40 transition-colors duration-500 group-hover:text-bronze">{d.no}</span>
              <h3 className="relative mt-auto font-display text-[22px] uppercase leading-snug text-ivory">{d.title}</h3>
              <span className="relative mt-4 block h-px w-10 bg-bronze transition-all duration-700 group-hover:w-full" />
              <div className="relative grid grid-rows-[0fr] transition-[grid-template-rows] duration-700 ease-out group-hover:grid-rows-[1fr] group-focus-visible:grid-rows-[1fr] max-lg:grid-rows-[1fr]">
                <div className="overflow-hidden">
                  <p className="pt-5 text-[13px] leading-7 text-ivory/70">{d.text}</p>
                  <span className="label mt-5 flex items-center gap-3 text-[10px] text-bronze-light">
                    Discover <Arrow className="transition-transform duration-500 group-hover:translate-x-2" />
                  </span>
                </div>
              </div>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  )
}
