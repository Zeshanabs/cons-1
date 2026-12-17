import { useMemo, useRef, useState } from 'react'
import tenders from '../data/tenders.json'
import site from '../data/site.json'
import useReveal from '../hooks/useReveal'
import usePageMeta from '../hooks/usePageMeta'
import PageHero from '../components/PageHero'
import SectionHeading from '../components/SectionHeading'
import StatusPill from '../components/StatusPill'
import Button from '../components/Button'
import { Check, Download } from '../components/Icons'

const STATUSES = ['All', 'Ongoing', 'Completed', 'Bid Submitted']

// GOVT. PROJECTS & TENDERS: works table, registration details, company-profile PDF.
// Works list + registration: src/data/tenders.json. PDF: public/docs/company-profile.pdf
export default function GovtProjects() {
  const ref = useRef(null)
  const [status, setStatus] = useState('All')
  usePageMeta('Government Projects & Tenders', "Public-sector civil works by Kharal's Ventures: ongoing and completed contracts, registration details (SECP 0369729, NTN K740698) and company profile.")
  useReveal(ref)
  const rows = useMemo(() => (status === 'All' ? tenders.items : tenders.items.filter((t) => t.status === status)), [status])

  return (
    <div ref={ref}>
      <PageHero
        eyebrow="Govt. Projects & Tenders"
        title={['Public Works,', <span key="d" className="text-bronze">Delivered</span>]}
        intro="Civil works for federal, provincial and local bodies, bid with care and built to specification."
        image={site.images.govtHero}
        alt="Highway at dusk"
        crumbs={[{ label: 'Govt. Projects' }]}
      />

      <section className="py-28 sm:py-32">
        <div className="container-site grid gap-14 lg:grid-cols-2">
          <SectionHeading eyebrow="Capabilities" lines={['What We', 'Contract For']} intro="We prepare every bid as a project in its own right: site visit, quantity check, rate analysis and a compliance checklist before submission." />
          <ul data-stagger className="self-end">
            {tenders.capabilities.map((c) => (
              <li key={c} className="flex items-start gap-4 border-b border-ivory/10 py-5 text-[15px]"><Check className="mt-1 shrink-0 text-bronze" />{c}</li>
            ))}
          </ul>
        </div>
      </section>

      {/* Works table */}
      <section id="tenders" className="bg-ivory py-28 text-navy sm:py-32" aria-labelledby="works-title">
        <div className="container-site">
          <div className="flex flex-col justify-between gap-8 md:flex-row md:items-end">
            <SectionHeading eyebrow="Record of Works" lines={['Projects &', 'Tenders']} dark as="h2" />
            <div className="flex flex-wrap gap-2" role="group" aria-label="Filter by status">
              {STATUSES.map((s) => (
                <button key={s} type="button" aria-pressed={status === s} onClick={() => setStatus(s)} className={`label px-4 py-3 text-[10px] transition-colors ${status === s ? 'bg-navy text-ivory' : 'border border-navy/20 text-navy/70 hover:border-bronze'}`}>
                  {s}
                </button>
              ))}
            </div>
          </div>
          <div data-fade className="mt-12 overflow-x-auto">
            <table className="w-full min-w-[760px] border-collapse text-left text-[14px]">
              <caption className="sr-only">Public-sector works with department and status</caption>
              <thead>
                <tr className="label border-b-2 border-bronze text-[10px] text-bronze">
                  <th scope="col" className="py-4 pr-4 font-semibold">#</th>
                  <th scope="col" className="py-4 pr-4 font-semibold">Project</th>
                  <th scope="col" className="py-4 pr-4 font-semibold">Department</th>
                  <th scope="col" className="py-4 pr-4 font-semibold">Location</th>
                  <th scope="col" className="py-4 pr-4 font-semibold">Year</th>
                  <th scope="col" className="py-4 pr-4 font-semibold">Value</th>
                  <th scope="col" className="py-4 font-semibold">Status</th>
                </tr>
              </thead>
              <tbody>
                {rows.map((r, i) => (
                  <tr key={r.project} className="border-b border-navy/10 transition-colors hover:bg-navy/[0.03]">
                    <td className="py-5 pr-4 font-display text-bronze">{String(i + 1).padStart(2, '0')}</td>
                    <th scope="row" className="py-5 pr-4 font-display text-[15px] font-normal uppercase leading-snug">{r.project}</th>
                    <td className="py-5 pr-4 text-navy/70">{r.department}</td>
                    <td className="py-5 pr-4 text-navy/70">{r.location}</td>
                    <td className="py-5 pr-4 text-navy/70">{r.year}</td>
                    <td className="whitespace-nowrap py-5 pr-4 text-navy/70">{r.value}</td>
                    <td className="py-5"><StatusPill status={r.status} light /></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          {tenders.sample && <p className="mt-6 text-[11px] text-navy/45">* Sample entries and values for layout: replace with the real record in src/data/tenders.json.</p>}
        </div>
      </section>

      {/* Registration + PDF */}
      <section className="py-28 sm:py-32" aria-labelledby="reg-title">
        <div className="container-site grid gap-14 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <SectionHeading eyebrow="Registration" lines={['Registration', 'Details']} />
            <dl data-stagger className="mt-12 grid gap-px bg-bronze/20 sm:grid-cols-2">
              {tenders.registration.map((r) => (
                <div key={r.label} className="bg-navy p-7">
                  <dt className="label text-[9px] text-bronze-light">{r.label}</dt>
                  <dd className="mt-3 font-display text-lg text-ivory">{r.value}</dd>
                </div>
              ))}
            </dl>
            <p className="mt-4 text-[11px] text-ivory/40">* Items marked with an asterisk are to be completed by the company.</p>
          </div>
          <div className="lg:col-span-5">
            <div data-fade className="relative overflow-hidden border border-bronze/40 bg-navy-light p-10 lg:mt-32">
              <span className="pointer-events-none absolute -right-8 -top-8 font-display text-[10rem] leading-none text-bronze/10" aria-hidden="true">PDF</span>
              <p className="label text-[10px] text-bronze-light">Download</p>
              <h3 className="mt-4 font-display text-3xl uppercase">Company Profile</h3>
              <p className="mt-4 text-[14px] text-ivory/65">Registrations, key personnel, equipment and a record of completed works, for procurement committees and partners.</p>
              <div className="mt-8 flex flex-wrap gap-4">
                <Button href="/docs/company-profile.pdf" download="Kharals-Ventures-Company-Profile.pdf" arrow={false}>
                  <span className="flex items-center gap-3"><Download /> Download PDF</span>
                </Button>
                <Button to="/contact?interest=Tender" variant="outline">Tender Enquiry</Button>
              </div>
              <p className="mt-6 text-[11px] text-ivory/40">Placeholder PDF: replace public/docs/company-profile.pdf with the official profile.</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
