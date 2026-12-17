import { useRef, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { Swiper, SwiperSlide } from 'swiper/react'
import { A11y, EffectFade, Keyboard, Navigation, Thumbs } from 'swiper/modules'
import properties from '../data/properties.json'
import site from '../data/site.json'
import useReveal from '../hooks/useReveal'
import usePageMeta from '../hooks/usePageMeta'
import { imgAt, telLink, waLink } from '../lib/utils'
import Button from '../components/Button'
import Img from '../components/Img'
import MapEmbed from '../components/MapEmbed'
import PropertyCard from '../components/PropertyCard'
import SplitHeading from '../components/SplitHeading'
import { Area, Arrow, ArrowLeft, Bed, Check, Phone, Pin, WhatsApp } from '../components/Icons'
import NotFound from './NotFound'

// PROPERTY DETAIL: gallery, specs table, payment plan, map, enquiry buttons.
// All content comes from the matching item in src/data/properties.json.
export default function PropertyDetail() {
  const { slug } = useParams()
  const p = properties.items.find((x) => x.slug === slug)
  const ref = useRef(null)
  const [thumbs, setThumbs] = useState(null)
  usePageMeta(p ? p.title : 'Property not found', p ? `${p.title}: ${p.size} ${p.type.toLowerCase()} in ${p.location}, Islamabad. ${p.priceLabel}.` : undefined)
  useReveal(ref, [slug])
  if (!p) return <NotFound />

  const url = typeof window !== 'undefined' ? window.location.href : ''
  const waText = `Assalam-o-Alaikum, I'm interested in "${p.title}" (${p.size}, ${p.location}) listed at ${p.priceLabel}. Please share details. ${url}`
  const similar = properties.items.filter((x) => x.slug !== p.slug && (x.location === p.location || x.type === p.type)).slice(0, 3)
  const plan = p.paymentPlan || p.rentTerms

  return (
    <div ref={ref}>
      {/* Gallery */}
      <section className="bg-navy-deep pt-[130px]" aria-label="Photo gallery">
        <div className="relative">
          <Swiper
            modules={[Navigation, Thumbs, EffectFade, Keyboard, A11y]}
            effect="fade"
            speed={900}
            keyboard={{ enabled: true }}
            navigation={{ prevEl: '.pd-prev', nextEl: '.pd-next' }}
            thumbs={{ swiper: thumbs && !thumbs.destroyed ? thumbs : null }}
            className="h-[56vh] min-h-[340px] sm:h-[70vh]"
          >
            {p.images.map((src, i) => (
              <SwiperSlide key={src + i}>
                <Img src={src} alt={`${p.title}: photo ${i + 1}`} eager={i === 0} className="h-full w-full object-cover" />
                <div className="absolute inset-0 bg-gradient-to-t from-navy-deep/80 via-transparent to-transparent" />
              </SwiperSlide>
            ))}
          </Swiper>
          <div className="container-site pointer-events-none absolute inset-x-0 bottom-6 z-10 flex justify-end gap-3">
            <button type="button" className="pd-prev pointer-events-auto flex h-12 w-12 items-center justify-center border border-bronze/60 bg-navy/60 backdrop-blur hover:bg-bronze" aria-label="Previous photo"><ArrowLeft /></button>
            <button type="button" className="pd-next pointer-events-auto flex h-12 w-12 items-center justify-center border border-bronze/60 bg-navy/60 backdrop-blur hover:bg-bronze" aria-label="Next photo"><Arrow /></button>
          </div>
        </div>
        <div className="container-site py-4">
          <Swiper modules={[Thumbs]} onSwiper={setThumbs} slidesPerView={3.5} spaceBetween={10} watchSlidesProgress breakpoints={{ 640: { slidesPerView: 5 } }} className="thumbs-swiper">
            {p.images.map((src, i) => (
              <SwiperSlide key={src + i}>
                <img src={imgAt(src, 320)} alt="" loading="lazy" className="aspect-[3/2] w-full object-cover" />
              </SwiperSlide>
            ))}
          </Swiper>
        </div>
      </section>

      <section className="py-16 sm:py-24">
        <div className="container-site">
          <nav aria-label="Breadcrumb" className="label text-[10px] text-ivory/55">
            <Link to="/" className="hover:text-bronze-light">Home</Link> <span className="mx-2 text-bronze">/</span>
            <Link to="/properties" className="hover:text-bronze-light">Properties</Link> <span className="mx-2 text-bronze">/</span>
            <span aria-current="page" className="text-ivory">{p.title}</span>
          </nav>

          <div className="mt-10 grid gap-14 lg:grid-cols-12">
            <div className="lg:col-span-8">
              <span className="label inline-block bg-bronze px-4 py-2 text-[10px]">{p.tag}</span>
              <SplitHeading as="h1" lines={[p.title]} className="mt-6 text-[38px] uppercase sm:text-6xl" />
              <p data-fade className="mt-4 flex items-center gap-2 text-ivory/70"><Pin className="text-bronze" />{p.sector}, {p.location}, Islamabad</p>
              <ul data-fade className="mt-8 flex flex-wrap gap-x-8 gap-y-3 border-y border-ivory/10 py-5 text-[13px] text-ivory/80">
                {p.beds > 0 && <li className="flex items-center gap-2"><Bed className="text-bronze" />{p.beds} Bedrooms</li>}
                {p.baths > 0 && <li className="flex items-center gap-2"><span className="text-bronze">◇</span>{p.baths} Baths</li>}
                <li className="flex items-center gap-2"><Area className="text-bronze" />{p.size}</li>
                <li className="flex items-center gap-2 text-bronze-light"><Check />Verified title</li>
              </ul>

              <div data-fade className="mt-12 space-y-5 text-ivory/75">
                <h2 className="label text-bronze-light">Overview</h2>
                {p.description.map((d, i) => <p key={i} className={i === p.description.length - 1 && properties.sample ? 'text-[12px] text-ivory/40' : ''}>{d}</p>)}
              </div>

              <div data-fade className="mt-14">
                <h2 className="label text-bronze-light">Features</h2>
                <ul className="mt-6 grid gap-3 sm:grid-cols-2">
                  {p.features.map((ft) => <li key={ft} className="flex items-center gap-3 border-b border-ivory/10 pb-3 text-[14px]"><Check className="shrink-0 text-bronze" />{ft}</li>)}
                </ul>
              </div>

              <div data-fade className="mt-14">
                <h2 className="label text-bronze-light">Specifications</h2>
                <table className="mt-6 w-full border-collapse text-left text-[14px]">
                  <caption className="sr-only">Property specifications</caption>
                  <tbody>
                    {Object.entries(p.specs).map(([k, v]) => (
                      <tr key={k} className="border-b border-ivory/10">
                        <th scope="row" className="w-1/3 py-4 pr-6 font-normal text-ivory/55">{k}</th>
                        <td className="py-4 text-ivory">{v}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              {plan && (
                <div data-fade className="mt-14">
                  <h2 className="label text-bronze-light">{p.paymentPlan ? 'Payment Plan' : 'Rental Terms'}</h2>
                  <div className="mt-6 overflow-x-auto">
                    <table className="w-full min-w-[420px] border border-bronze/25 text-left text-[14px]">
                      <caption className="sr-only">{p.paymentPlan ? 'Payment plan' : 'Rental terms'}</caption>
                      <thead className="bg-navy-light">
                        <tr className="label text-[10px] text-bronze-light">
                          <th scope="col" className="px-5 py-4 font-semibold">Stage</th>
                          {p.paymentPlan && <th scope="col" className="px-5 py-4 font-semibold">Share</th>}
                          <th scope="col" className="px-5 py-4 font-semibold">Amount</th>
                        </tr>
                      </thead>
                      <tbody>
                        {plan.map((row) => (
                          <tr key={row.stage} className="border-t border-ivory/10">
                            <td className="px-5 py-4">{row.stage}</td>
                            {p.paymentPlan && (
                              <td className="px-5 py-4">
                                <div className="flex items-center gap-3"><span className="w-10">{row.percent}%</span><span className="h-px flex-1 bg-ivory/10"><span className="block h-px bg-bronze" style={{ width: `${row.percent}%` }} /></span></div>
                              </td>
                            )}
                            <td className="px-5 py-4 font-display text-bronze-light">{row.amount}</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                  <p className="mt-3 text-[11px] text-ivory/40">Indicative schedule. Final terms are agreed in the sale agreement.</p>
                </div>
              )}

              <div data-fade className="mt-14">
                <h2 className="label text-bronze-light">Location</h2>
                <MapEmbed query={p.mapQuery} title={`Map: ${p.location}`} className="mt-6 h-[380px]" />
              </div>
            </div>

            {/* Sticky enquiry card */}
            <aside className="lg:col-span-4">
              <div className="border border-bronze/30 bg-navy-light p-8 lg:sticky lg:top-28">
                <p className="label text-[10px] text-ivory/55">{p.purpose === 'rent' ? 'Monthly rent' : 'Asking price'}</p>
                <p className="mt-2 font-display text-4xl text-bronze">{p.priceLabel}</p>
                <span className="mt-6 block h-px w-full bg-bronze/30" />
                <div className="mt-8 flex flex-col gap-3">
                  <a href={waLink(waText)} target="_blank" rel="noopener noreferrer" className="btn bg-whatsapp text-white before:bg-ivory hover:text-navy">
                    <WhatsApp width="18" height="18" /> Enquire on WhatsApp
                  </a>
                  <Button to={`/contact?interest=${p.purpose === 'rent' ? 'Rent' : 'Buy'}&property=${encodeURIComponent(p.title)}`} variant="outline" arrow>Book a Site Visit</Button>
                  <a href={telLink} className="mt-2 flex items-center justify-center gap-2 text-[13px] text-ivory/70 hover:text-bronze-light"><Phone className="text-bronze" />{site.phone}</a>
                </div>
                <p className="mt-8 border-t border-ivory/10 pt-6 text-[12px] leading-6 text-ivory/50">Listed by {site.legalName}. SECP {site.secp} · NTN {site.ntn}</p>
              </div>
            </aside>
          </div>
        </div>
      </section>

      {similar.length > 0 && (
        <section className="bg-navy-light/40 py-24" aria-labelledby="similar-title">
          <div className="container-site">
            <p data-fade className="eyebrow">You May Also Like</p>
            <SplitHeading id="similar-title" lines={['Similar Properties']} className="mt-6 text-[32px] uppercase sm:text-[44px]" />
            <div data-stagger className="mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
              {similar.map((s, i) => <PropertyCard key={s.slug} p={s} index={i} />)}
            </div>
          </div>
        </section>
      )}
    </div>
  )
}
