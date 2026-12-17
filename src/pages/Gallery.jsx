import { useMemo, useRef, useState } from 'react'
import gallery from '../data/gallery.json'
import site from '../data/site.json'
import useReveal from '../hooks/useReveal'
import usePageMeta from '../hooks/usePageMeta'
import PageHero from '../components/PageHero'
import Img from '../components/Img'
import Lightbox from '../components/Lightbox'
import { Expand } from '../components/Icons'

// Aspect ratios cycle to give the masonry its rhythm.
const RATIOS = ['aspect-[4/5]', 'aspect-[4/3]', 'aspect-square', 'aspect-[3/4]', 'aspect-[16/11]']

// GALLERY: filterable masonry + lightbox. Photos: src/data/gallery.json.
export default function Gallery() {
  const ref = useRef(null)
  const [cat, setCat] = useState('All')
  const [open, setOpen] = useState(null)
  usePageMeta('Gallery', "Homes, interiors, construction and public works by Kharal's Ventures, Islamabad.")
  useReveal(ref, [cat])
  const cats = ['All', ...new Set(gallery.items.map((g) => g.category))]
  const items = useMemo(() => (cat === 'All' ? gallery.items : gallery.items.filter((g) => g.category === cat)), [cat])

  return (
    <div ref={ref}>
      <PageHero eyebrow="Gallery" title={['Spaces We', <span key="s" className="text-bronze">Shape</span>]} intro="A look at the homes, interiors and works behind our name." image={site.images.galleryHero} alt="Elegant living room" crumbs={[{ label: 'Gallery' }]} />
      <section className="py-20 sm:py-28" aria-label="Photo gallery">
        <div className="container-site">
          <div className="flex flex-wrap gap-2" role="group" aria-label="Filter photos">
            {cats.map((c) => (
              <button key={c} type="button" aria-pressed={cat === c} onClick={() => setCat(c)} className={`label px-5 py-3 text-[10px] transition-colors ${cat === c ? 'bg-bronze text-ivory' : 'border border-ivory/15 text-ivory/70 hover:border-bronze'}`}>
                {c}
              </button>
            ))}
          </div>
          <ul key={cat} className="mt-12 columns-1 gap-6 sm:columns-2 lg:columns-3">
            {items.map((g, i) => (
              <li key={g.image} className="mb-6 break-inside-avoid">
                <button type="button" onClick={() => setOpen(i)} className="group relative block w-full overflow-hidden text-left" aria-label={`Open photo: ${g.caption}`}>
                  <div data-reveal-img="up" className={`${RATIOS[i % RATIOS.length]} overflow-hidden`}>
                    <Img src={g.image} alt={g.caption} sizes="(min-width:1024px) 33vw, (min-width:640px) 50vw, 100vw" className="h-full w-full object-cover transition-transform duration-[1.4s] ease-out group-hover:scale-110" />
                  </div>
                  <div className="absolute inset-0 flex flex-col justify-end bg-gradient-to-t from-navy/90 via-navy/20 to-transparent p-6 opacity-0 transition-opacity duration-500 group-hover:opacity-100 group-focus-visible:opacity-100">
                    <p className="label text-[9px] text-bronze-light">{g.category}</p>
                    <p className="mt-2 font-serif italic text-ivory">{g.caption}</p>
                  </div>
                  <span className="absolute right-4 top-4 flex h-10 w-10 items-center justify-center border border-ivory/40 bg-navy/40 opacity-0 backdrop-blur transition-opacity duration-500 group-hover:opacity-100" aria-hidden="true"><Expand /></span>
                </button>
              </li>
            ))}
          </ul>
        </div>
      </section>
      <Lightbox items={items} index={open} onClose={() => setOpen(null)} onIndex={setOpen} />
    </div>
  )
}
