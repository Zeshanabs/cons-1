import { Link } from 'react-router-dom'
import site from '../data/site.json'
import divisions from '../data/divisions.json'
import { mailLink, telLink, waLink } from '../lib/utils'
import { scrollToTop } from '../lib/motion'
import { FullLogo } from './Logo'
import { Mail, Phone, Pin, WhatsApp, socialIcon } from './Icons'

const QUICK = [
  ['About Us', '/about'],
  ['Properties', '/properties'],
  ['Construction', '/construction'],
  ['Govt. Projects & Tenders', '/govt-projects'],
  ['Gallery', '/gallery'],
  ['Journal', '/blog'],
  ['Careers', '/careers'],
  ['Contact', '/contact'],
]

export default function Footer() {
  const year = new Date().getFullYear()
  return (
    <footer className="relative overflow-hidden bg-navy-deep text-ivory/70" aria-labelledby="footer-title">
      <h2 id="footer-title" className="sr-only">Site footer</h2>
      <div className="arch-grid pointer-events-none absolute inset-0 opacity-60" />

      {/* Tagline row */}
      <div className="relative border-b border-bronze/20">
        <div className="container-site flex flex-wrap items-center justify-center gap-x-6 gap-y-3 py-8 sm:justify-between">
          {site.tagline.map((word, i) => (
            <span key={word} className="flex items-center gap-6 font-display text-[15px] uppercase tracking-[0.35em] text-ivory/80 sm:text-lg">
              {word}
              {i < site.tagline.length - 1 && <span className="hidden h-px w-10 bg-bronze sm:block lg:w-24" />}
            </span>
          ))}
        </div>
      </div>

      <div className="container-site relative grid gap-12 py-20 md:grid-cols-2 lg:grid-cols-12">
        <div className="lg:col-span-4">
          <FullLogo variant="light" className="h-20" />
          <p className="mt-8 max-w-sm text-[14px] leading-7">
            {site.legalName}: real estate, design &amp; construction and public-sector contracting in Islamabad. Built on {site.values.map((v) => v.title).join(' · ')}.
          </p>
          <dl className="mt-8 grid grid-cols-2 gap-4 border-t border-ivory/10 pt-6 text-[12px]">
            <div>
              <dt className="label text-[10px] text-bronze">SECP CUIN</dt>
              <dd className="mt-1 text-ivory">{site.secp}</dd>
            </div>
            <div>
              <dt className="label text-[10px] text-bronze">NTN</dt>
              <dd className="mt-1 text-ivory">{site.ntn}</dd>
            </div>
          </dl>
          <ul className="mt-8 flex gap-3" aria-label="Social media">
            {site.socials.map((s) => {
              const Icon = socialIcon[s.name]
              return (
                <li key={s.name}>
                  <a href={s.url} target="_blank" rel="noopener noreferrer" aria-label={s.name} className="flex h-10 w-10 items-center justify-center border border-ivory/15 text-ivory/80 transition-colors hover:border-bronze hover:bg-bronze hover:text-ivory">
                    {Icon && <Icon />}
                  </a>
                </li>
              )
            })}
          </ul>
        </div>

        <nav aria-label="Quick links" className="lg:col-span-2">
          <h3 className="label text-bronze-light">Quick Links</h3>
          <ul className="mt-6 space-y-3 text-[14px]">
            {QUICK.map(([label, to]) => (
              <li key={to}><Link to={to} className="link-line hover:text-ivory">{label}</Link></li>
            ))}
          </ul>
        </nav>

        <div className="lg:col-span-3">
          <h3 className="label text-bronze-light">Divisions</h3>
          <ul className="mt-6 space-y-3 text-[14px]">
            {divisions.items.map((d) => (
              <li key={d.no}>
                <Link to={d.link} className="link-line hover:text-ivory"><span className="text-bronze">{d.no}</span> {d.title}</Link>
              </li>
            ))}
          </ul>
          <h3 className="label mt-10 text-bronze-light">Leadership</h3>
          <ul className="mt-4 space-y-2 text-[13px]">
            {site.leadership.map((p) => (
              <li key={p.name}><span className="text-ivory">{p.name}</span>, {p.role}</li>
            ))}
          </ul>
        </div>

        <address className="not-italic lg:col-span-3">
          <h3 className="label text-bronze-light">Offices</h3>
          <ul className="mt-6 space-y-5 text-[14px]">
            {site.offices.map((o) => (
              <li key={o.name} className="flex gap-3">
                <Pin className="mt-1 shrink-0 text-bronze" />
                <span><span className="block text-ivory">{o.name}</span>{o.address}</span>
              </li>
            ))}
            <li><a href={telLink} className="flex items-center gap-3 hover:text-ivory"><Phone className="text-bronze" />{site.phone}</a></li>
            <li><a href={waLink()} target="_blank" rel="noopener noreferrer" className="flex items-center gap-3 hover:text-ivory"><WhatsApp width="16" height="16" className="text-bronze" />WhatsApp: {site.phone}</a></li>
            <li><a href={mailLink} className="flex items-center gap-3 break-all hover:text-ivory"><Mail className="shrink-0 text-bronze" />{site.email}</a></li>
          </ul>
        </address>
      </div>

      <div className="relative border-t border-ivory/10">
        <div className="container-site flex flex-col items-center justify-between gap-4 py-6 text-[12px] sm:flex-row">
          <p>© {year} {site.legalName}. All rights reserved.</p>
          <button type="button" onClick={() => scrollToTop(false)} className="label flex items-center gap-3 text-[10px] text-bronze-light hover:text-ivory">
            Back to top <span aria-hidden="true">↑</span>
          </button>
        </div>
      </div>
    </footer>
  )
}
