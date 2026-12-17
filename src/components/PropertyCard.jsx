import { Link } from 'react-router-dom'
import Img from './Img'
import { Area, Bed, Check } from './Icons'

// Property card: image, bronze tag, Cinzel name, location dot, meta row, bronze price.
export default function PropertyCard({ p, index = 0 }) {
  return (
    <article className="card-lift group relative flex h-full flex-col border border-ivory/10 bg-navy-light">
      <Link to={`/properties/${p.slug}`} className="absolute inset-0 z-10" aria-label={`${p.title}: ${p.priceLabel}`} />
      <div className="relative aspect-[4/3] overflow-hidden">
        <Img src={p.images[0]} alt={p.alt} sizes="(min-width:1024px) 33vw, (min-width:640px) 50vw, 100vw" className="h-full w-full object-cover transition-transform duration-[1.6s] ease-out group-hover:scale-110" />
        <div className="absolute inset-0 bg-gradient-to-t from-navy/70 via-transparent to-transparent" />
        <span className="label absolute left-0 top-6 bg-bronze px-4 py-2 text-[10px] text-ivory">{p.tag}</span>
        <span className="label absolute bottom-5 right-5 text-[10px] text-ivory/80">{String(index + 1).padStart(2, '0')}</span>
      </div>
      <div className="flex flex-1 flex-col p-7">
        <h3 className="font-display text-[22px] uppercase leading-snug text-ivory transition-colors group-hover:text-bronze-light">{p.title}</h3>
        <p className="mt-2 flex items-center gap-2 text-[13px] text-ivory/65">
          <span className="h-1.5 w-1.5 rounded-full bg-bronze" aria-hidden="true" />
          {p.sector}, {p.location}
        </p>
        <ul className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-2 border-t border-ivory/10 pt-5 text-[12px] text-ivory/75">
          {p.beds > 0 && <li className="flex items-center gap-2"><Bed className="text-bronze" />{p.beds} Beds</li>}
          <li className="flex items-center gap-2"><Area className="text-bronze" />{p.size}</li>
          {p.verified && <li className="flex items-center gap-1.5 text-bronze-light"><Check width="14" height="14" />Verified</li>}
        </ul>
        <div className="mt-auto flex items-end justify-between pt-6">
          <p className="font-display text-[22px] text-bronze">{p.priceLabel}</p>
          <span className="label text-[10px] text-ivory/50 transition-all duration-500 group-hover:translate-x-1 group-hover:text-bronze-light" aria-hidden="true">View →</span>
        </div>
      </div>
    </article>
  )
}
