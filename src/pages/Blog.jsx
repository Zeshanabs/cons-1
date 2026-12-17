import { useRef } from 'react'
import { Link } from 'react-router-dom'
import posts from '../data/posts.json'
import site from '../data/site.json'
import useReveal from '../hooks/useReveal'
import usePageMeta from '../hooks/usePageMeta'
import { formatDate } from '../lib/utils'
import PageHero from '../components/PageHero'
import Img from '../components/Img'
import { Arrow } from '../components/Icons'

// BLOG / JOURNAL listing. Posts: src/data/posts.json.
export default function Blog() {
  const ref = useRef(null)
  usePageMeta('Journal', 'Guides and insights on buying property, construction and public-sector contracting in Islamabad.')
  useReveal(ref)
  const [first, ...rest] = posts.items
  return (
    <div ref={ref}>
      <PageHero eyebrow="The Journal" title={['Insights &', <span key="g" className="text-bronze">Guides</span>]} intro="Practical notes on buying, building and investing in Islamabad." image={site.images.blogHero} alt="House keys on a table" crumbs={[{ label: 'Journal' }]} />
      <section className="py-20 sm:py-28">
        <div className="container-site">
          <Link to={`/blog/${first.slug}`} className="card-lift group grid overflow-hidden border border-ivory/10 bg-navy-light lg:grid-cols-2">
            <div data-reveal-img className="aspect-[16/10] overflow-hidden lg:aspect-auto">
              <Img src={first.image} alt="" sizes="(min-width:1024px) 50vw, 100vw" className="h-full w-full object-cover transition-transform duration-[1.6s] group-hover:scale-105" />
            </div>
            <div className="flex flex-col justify-center p-8 sm:p-14">
              <p className="label text-[10px] text-bronze-light">{first.category} · {formatDate(first.date)}</p>
              <h2 className="mt-5 font-display text-3xl uppercase leading-tight group-hover:text-bronze-light sm:text-4xl">{first.title}</h2>
              <p className="mt-5 text-ivory/65">{first.excerpt}</p>
              <span className="label mt-8 flex items-center gap-3 text-[10px] text-bronze-light">Read article <Arrow className="transition-transform group-hover:translate-x-2" /></span>
            </div>
          </Link>
          <div data-stagger className="mt-12 grid gap-8 md:grid-cols-3">
            {rest.map((p) => (
              <Link key={p.slug} to={`/blog/${p.slug}`} className="card-lift group flex flex-col border border-ivory/10 bg-navy-light">
                <div className="aspect-[16/10] overflow-hidden">
                  <Img src={p.image} alt="" sizes="(min-width:768px) 33vw, 100vw" className="h-full w-full object-cover transition-transform duration-[1.6s] group-hover:scale-110" />
                </div>
                <div className="flex flex-1 flex-col p-7">
                  <p className="label text-[9px] text-bronze-light">{p.category} · {p.readTime}</p>
                  <h2 className="mt-4 font-display text-xl uppercase leading-snug group-hover:text-bronze-light">{p.title}</h2>
                  <p className="mt-3 text-[14px] text-ivory/60">{p.excerpt}</p>
                  <p className="mt-auto pt-6 text-[12px] text-ivory/45">{formatDate(p.date)}</p>
                </div>
              </Link>
            ))}
          </div>
          {posts.sample && <p className="mt-10 text-[11px] text-ivory/35">Sample articles: replace in src/data/posts.json.</p>}
        </div>
      </section>
    </div>
  )
}
