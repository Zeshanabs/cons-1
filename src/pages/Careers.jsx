import { useRef } from 'react'
import careers from '../data/careers.json'
import site from '../data/site.json'
import useReveal from '../hooks/useReveal'
import usePageMeta from '../hooks/usePageMeta'
import PageHero from '../components/PageHero'
import SectionHeading from '../components/SectionHeading'
import Button from '../components/Button'

// CAREERS: openings in src/data/careers.json. Applications go to the company email.
export default function Careers() {
  const ref = useRef(null)
  usePageMeta('Careers', "Join Kharal's Ventures: roles in real estate, construction and contracting in Islamabad.")
  useReveal(ref)
  return (
    <div ref={ref}>
      <PageHero eyebrow="Careers" title={['Build Your', <span key="c" className="text-bronze">Career</span>]} intro="We hire people who take pride in doing things properly." image={site.images.careersHero} alt="Modern office" crumbs={[{ label: 'Careers' }]} />
      <section className="py-24 sm:py-32">
        <div className="container-site grid gap-16 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <SectionHeading eyebrow="Open Positions" lines={['Join the', 'Team']} intro={`Send your CV to ${site.email} with the role in the subject line. We reply to every application.`} />
          </div>
          <ul data-stagger className="lg:col-span-7">
            {careers.items.map((j) => (
              <li key={j.title} className="border-b border-ivory/10 py-8">
                <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-start">
                  <div>
                    <p className="label text-[9px] text-bronze-light">{j.department} · {j.type} · {j.location}</p>
                    <h3 className="mt-3 font-display text-2xl uppercase">{j.title}</h3>
                    <p className="mt-3 max-w-lg text-[14px] text-ivory/65">{j.text}</p>
                  </div>
                  <Button href={`mailto:${site.email}?subject=${encodeURIComponent('Application: ' + j.title)}`} variant="outline" className="shrink-0 !px-6 !py-3">Apply</Button>
                </div>
              </li>
            ))}
            {careers.sample && <li className="pt-6 text-[11px] text-ivory/35">Sample openings: replace in src/data/careers.json.</li>}
          </ul>
        </div>
      </section>
    </div>
  )
}
