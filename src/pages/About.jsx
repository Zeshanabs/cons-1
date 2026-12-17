import { useRef } from 'react'
import site from '../data/site.json'
import useReveal from '../hooks/useReveal'
import usePageMeta from '../hooks/usePageMeta'
import PageHero from '../components/PageHero'
import SectionHeading from '../components/SectionHeading'
import SplitHeading from '../components/SplitHeading'
import Img from '../components/Img'
import CtaBand from '../components/CtaBand'
import Stats from '../sections/Stats'

// ABOUT PAGE: story, mission, vision, values, leadership. Text lives here and in site.json.
export default function About() {
  const ref = useRef(null)
  usePageMeta('About Us', "The story, mission, values and leadership of Kharal's Ventures (SMC-Private) Limited, Islamabad.")
  useReveal(ref)
  return (
    <div ref={ref}>
      <PageHero
        eyebrow="About Us"
        title={['A Legacy', 'in the Making']}
        intro="Real estate, construction and public works, held to one standard of integrity."
        image={site.images.aboutHero}
        alt="Contemporary home at dusk"
        crumbs={[{ label: 'About' }]}
      />

      {/* Story */}
      <section className="py-28 sm:py-36">
        <div className="container-site grid items-center gap-16 lg:grid-cols-2">
          <div>
            <SectionHeading eyebrow="Our Story" lines={['From a Single', <>Plot to a <span className="text-bronze">Portfolio</span></>]} />
            <div data-fade className="mt-8 space-y-5 text-ivory/70">
              <p>{site.legalName} was founded in Islamabad by {site.leadership[0].name} with a simple conviction: property is too important to be sold on promises. Every listing should be verified, every structure supervised and every contract honoured to the letter.</p>
              <p>What began as a real estate advisory grew naturally into construction, as clients asked us to build on the plots we had helped them buy. Our discipline in documentation and delivery then opened the door to public-sector contracting.</p>
              <p>Today the company works from two offices, in Gulberg Residencia and on the GT Road in DHA-2, serving families, overseas Pakistanis, investors and government departments.</p>
            </div>
          </div>
          <div className="relative">
            <div data-reveal-img className="aspect-[4/5] overflow-hidden">
              <Img src={site.images.aboutStory} alt="Handshake sealing an agreement" sizes="(min-width:1024px) 50vw, 100vw" className="h-full w-full object-cover" />
            </div>
            <span className="pointer-events-none absolute -bottom-5 -right-5 h-28 w-28 border-b border-r border-bronze" aria-hidden="true" />
          </div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="bg-ivory py-28 text-navy sm:py-32">
        <div data-stagger className="container-site grid gap-px bg-navy/10 md:grid-cols-2">
          {[
            ['Our Mission', 'To make buying, building and investing in property safe and straightforward, through verified listings, transparent pricing and construction that is supervised from the first excavation to the final coat of paint.'],
            ['Our Vision', "To be Islamabad's most trusted name in property and construction: the company families recommend to their own, and public institutions rely on to deliver on time and to specification."],
          ].map(([h, t]) => (
            <div key={h} className="bg-ivory p-10 sm:p-14">
              <p className="label text-bronze">{h}</p>
              <p className="mt-6 font-serif text-xl italic leading-9 text-navy/85 sm:text-2xl sm:leading-[1.7]">{t}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Values */}
      <section className="py-28 sm:py-36">
        <div className="container-site">
          <SectionHeading eyebrow="What We Stand For" lines={['Our Values']} align="center" />
          <ul data-stagger className="mt-16 grid gap-px bg-bronze/20 sm:grid-cols-2 lg:grid-cols-4">
            {site.values.map((v, i) => (
              <li key={v.title} className="group bg-navy p-10 transition-colors duration-700 hover:bg-navy-light">
                <span className="font-display text-4xl text-bronze/40 transition-colors group-hover:text-bronze">0{i + 1}</span>
                <h3 className="mt-8 font-display text-xl uppercase">{v.title}</h3>
                <span className="mt-4 block h-px w-8 bg-bronze transition-all duration-700 group-hover:w-16" />
                <p className="mt-5 text-[14px] text-ivory/65">{v.text}</p>
              </li>
            ))}
          </ul>
          <p data-fade className="mt-14 text-center font-display text-sm uppercase tracking-[0.4em] text-bronze-light">{site.tagline.join('  |  ')}</p>
        </div>
      </section>

      <Stats />

      {/* Leadership */}
      <section className="py-28 sm:py-36" aria-labelledby="leadership-title">
        <div className="container-site">
          <p data-fade className="eyebrow">Leadership</p>
          <SplitHeading id="leadership-title" lines={['The People', 'Behind the Promise']} className="mt-6 text-[34px] uppercase sm:text-5xl" />
          <span data-line className="mt-8 block h-px w-24 bg-bronze" />
          <div data-stagger className="mt-16 grid gap-10 md:grid-cols-2">
            {site.leadership.map((p) => (
              <article key={p.name} className="card-lift grid border border-ivory/10 bg-navy-light sm:grid-cols-[200px_1fr]">
                {/* Replace with an official portrait: set "image" for this person in site.json */}
                <div className="relative flex aspect-square items-center justify-center overflow-hidden bg-navy sm:aspect-auto">
                  {p.image ? (
                    <Img src={p.image} alt={p.name} className="h-full w-full object-cover" />
                  ) : (
                    <>
                      <span className="absolute inset-4 border border-bronze/40" aria-hidden="true" />
                      <span className="font-display text-5xl text-bronze" aria-hidden="true">{p.initials}</span>
                    </>
                  )}
                </div>
                <div className="p-8 sm:p-10">
                  <p className="label text-[10px] text-bronze-light">{p.role}</p>
                  <h3 className="mt-3 font-display text-2xl uppercase leading-snug">{p.name}</h3>
                  <p className="mt-5 text-[14px] text-ivory/65">{p.bio}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <CtaBand />
    </div>
  )
}
