import { useRef, useState } from 'react'
import site from '../data/site.json'
import useReveal from '../hooks/useReveal'
import usePageMeta from '../hooks/usePageMeta'
import { mailLink, telLink, waLink } from '../lib/utils'
import PageHero from '../components/PageHero'
import ContactForm from '../components/ContactForm'
import MapEmbed from '../components/MapEmbed'
import SectionHeading from '../components/SectionHeading'
import { Clock, Mail, Phone, Pin, WhatsApp } from '../components/Icons'

// CONTACT PAGE: details from src/data/site.json, form opens WhatsApp pre-filled.
export default function Contact() {
  const ref = useRef(null)
  const [office, setOffice] = useState(0)
  usePageMeta('Contact & Site Visits', `Contact Kharal's Ventures: ${site.phone}, ${site.email}. Offices in Gulberg Residencia and DHA-2, Islamabad.`)
  useReveal(ref)
  return (
    <div ref={ref}>
      <PageHero eyebrow="Contact" title={['Book a', <span key="v" className="text-bronze">Site Visit</span>]} intro="Call, message or visit either of our Islamabad offices. We reply the same working day." image={site.images.contactHero} alt="Villa with pool at dusk" crumbs={[{ label: 'Contact' }]} />

      <section className="py-24 sm:py-32">
        <div className="container-site grid gap-16 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <SectionHeading eyebrow="Get in Touch" lines={['We Would Love', 'to Hear From You']} />
            <ul data-stagger className="mt-12 space-y-7 text-[15px]">
              <li className="flex gap-5"><Phone className="mt-1 shrink-0 text-bronze" /><div><p className="label text-[9px] text-bronze-light">Phone</p><a href={telLink} className="mt-1 block hover:text-bronze-light">{site.phone}</a></div></li>
              <li className="flex gap-5"><WhatsApp width="16" height="16" className="mt-1 shrink-0 text-bronze" /><div><p className="label text-[9px] text-bronze-light">WhatsApp</p><a href={waLink()} target="_blank" rel="noopener noreferrer" className="mt-1 block hover:text-bronze-light">{site.phone}</a></div></li>
              <li className="flex gap-5"><Mail className="mt-1 shrink-0 text-bronze" /><div><p className="label text-[9px] text-bronze-light">Email</p><a href={mailLink} className="mt-1 block break-all hover:text-bronze-light">{site.email}</a></div></li>
              {site.offices.map((o) => (
                <li key={o.name} className="flex gap-5"><Pin className="mt-1 shrink-0 text-bronze" /><div><p className="label text-[9px] text-bronze-light">{o.name}</p><p className="mt-1">{o.address}</p></div></li>
              ))}
              <li className="flex gap-5"><Clock className="mt-1 shrink-0 text-bronze" /><div><p className="label text-[9px] text-bronze-light">Office Hours</p><p className="mt-1">{site.hours}</p></div></li>
            </ul>
            <div data-fade className="mt-12 grid grid-cols-2 gap-px bg-bronze/20 text-[13px]">
              {site.leadership.map((p) => (
                <div key={p.name} className="bg-navy p-5"><p className="label text-[9px] text-bronze-light">{p.role}</p><p className="mt-2 text-ivory">{p.name}</p></div>
              ))}
              <div className="bg-navy p-5"><p className="label text-[9px] text-bronze-light">SECP CUIN</p><p className="mt-2 text-ivory">{site.secp}</p></div>
              <div className="bg-navy p-5"><p className="label text-[9px] text-bronze-light">NTN</p><p className="mt-2 text-ivory">{site.ntn}</p></div>
            </div>
          </div>
          <div className="lg:col-span-7">
            <div data-fade className="bg-ivory p-8 sm:p-12">
              <h2 className="font-display text-2xl uppercase text-navy">Book a Site Visit</h2>
              <span className="mb-8 mt-4 block h-px w-16 bg-bronze" />
              <ContactForm />
            </div>
          </div>
        </div>
      </section>

      <section className="pb-28" aria-label="Office locations">
        <div className="container-site">
          <div className="flex flex-wrap gap-2" role="tablist" aria-label="Choose office">
            {site.offices.map((o, i) => (
              <button key={o.name} role="tab" aria-selected={office === i} type="button" onClick={() => setOffice(i)} className={`label px-5 py-3 text-[10px] transition-colors ${office === i ? 'bg-bronze text-ivory' : 'border border-ivory/15 text-ivory/70 hover:border-bronze'}`}>
                {o.name}
              </button>
            ))}
          </div>
          <div data-reveal-img className="mt-6">
            <MapEmbed key={office} query={site.offices[office].mapQuery} title={`Map: ${site.offices[office].name}`} className="h-[460px]" />
          </div>
        </div>
      </section>
    </div>
  )
}
