import site from '../data/site.json'
import ContactForm from '../components/ContactForm'
import MapEmbed from '../components/MapEmbed'
import SplitHeading from '../components/SplitHeading'
import { mailLink, telLink } from '../lib/utils'
import { Mail, Phone, Pin } from '../components/Icons'

// 11. Contact / Book a Site Visit: form (opens WhatsApp pre-filled) + embedded map.
export default function ContactSection() {
  return (
    <section id="book" className="relative bg-navy py-28 sm:py-36" aria-labelledby="book-title">
      <div className="container-site grid gap-14 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <p data-fade className="eyebrow">Book a Site Visit</p>
          <SplitHeading id="book-title" lines={["Let's Walk", <>the <span className="text-bronze">Ground</span> Together</>]} className="mt-6 text-[34px] uppercase sm:text-5xl" />
          <span data-line className="mt-8 block h-px w-24 bg-bronze" />
          <p data-fade className="mt-8 text-ivory/70">Tell us what you are looking for. A senior advisor will confirm a time, usually the same day.</p>
          <ul data-stagger className="mt-10 space-y-5 text-[14px]">
            <li><a href={telLink} className="flex items-center gap-4 hover:text-bronze-light"><span className="flex h-11 w-11 items-center justify-center border border-bronze/40 text-bronze"><Phone /></span>{site.phone}</a></li>
            <li><a href={mailLink} className="flex items-center gap-4 hover:text-bronze-light"><span className="flex h-11 w-11 items-center justify-center border border-bronze/40 text-bronze"><Mail /></span>{site.email}</a></li>
            {site.offices.map((o) => (
              <li key={o.name} className="flex items-center gap-4 text-ivory/80"><span className="flex h-11 w-11 shrink-0 items-center justify-center border border-bronze/40 text-bronze"><Pin /></span>{o.address}</li>
            ))}
          </ul>
        </div>
        <div className="lg:col-span-7">
          <div data-fade className="bg-ivory p-8 sm:p-12">
            <ContactForm />
          </div>
          <div data-reveal-img className="mt-8">
            <MapEmbed query={site.offices[0].mapQuery} title="Map: Kharal's Ventures head office, Gulberg Residencia" className="h-[320px]" />
          </div>
        </div>
      </div>
    </section>
  )
}
