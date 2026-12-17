import { useMemo, useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import site from '../data/site.json'
import { waLink } from '../lib/utils'
import Button from './Button'

const INTERESTS = ['Buy', 'Sell', 'Rent', 'Construction', 'Tender']

/**
 * "Book a Site Visit" form. There is no backend: on submit it validates, then
 * opens WhatsApp (wa.me) with all the details pre-filled in a message.
 * To also email submissions, connect a form service (e.g. Formspree) in handleSubmit.
 * Pre-fills from the URL: ?interest=Buy&property=Name&message=...
 */
export default function ContactForm({ dark = false, compact = false }) {
  const [params] = useSearchParams()
  const initialInterest = INTERESTS.includes(params.get('interest')) ? params.get('interest') : 'Buy'
  const initialMessage = useMemo(() => {
    const prop = params.get('property')
    const msg = params.get('message')
    if (msg) return msg
    if (prop) return `I would like to book a site visit for "${prop}".`
    return ''
  }, [params])

  const [form, setForm] = useState({ name: '', phone: '', interest: initialInterest, budget: '', message: initialMessage })
  const [errors, setErrors] = useState({})
  const [sent, setSent] = useState(false)

  const set = (k) => (e) => setForm((f) => ({ ...f, [k]: e.target.value }))
  const field = dark ? 'field-dark' : 'field'
  const labelCls = `label text-[10px] ${dark ? 'text-bronze-light' : 'text-bronze'}`

  const handleSubmit = (e) => {
    e.preventDefault()
    const errs = {}
    if (form.name.trim().length < 2) errs.name = 'Please enter your name.'
    if (!/^[+\d][\d\s-]{9,}$/.test(form.phone.trim())) errs.phone = 'Please enter a valid phone number.'
    setErrors(errs)
    if (Object.keys(errs).length) return
    const text = [
      `Assalam-o-Alaikum ${site.name},`,
      `I'd like to book a site visit / consultation.`,
      ``,
      `Name: ${form.name}`,
      `Phone: ${form.phone}`,
      `Interest: ${form.interest}`,
      form.budget && `Budget: ${form.budget}`,
      form.message && `Message: ${form.message}`,
    ]
      .filter((l) => l !== false && l !== undefined && l !== '')
      .join('\n')
    window.open(waLink(text), '_blank', 'noopener,noreferrer')
    setSent(true)
  }

  return (
    <form onSubmit={handleSubmit} noValidate className={`grid gap-x-8 gap-y-7 ${compact ? '' : 'sm:grid-cols-2'}`} aria-label="Book a site visit">
      <div>
        <label htmlFor="cf-name" className={labelCls}>Full Name *</label>
        <input id="cf-name" className={field} value={form.name} onChange={set('name')} autoComplete="name" placeholder="Your name" aria-invalid={!!errors.name} aria-describedby={errors.name ? 'cf-name-err' : undefined} />
        {errors.name && <p id="cf-name-err" className="mt-2 text-[12px] text-red-400">{errors.name}</p>}
      </div>
      <div>
        <label htmlFor="cf-phone" className={labelCls}>Phone / WhatsApp *</label>
        <input id="cf-phone" type="tel" className={field} value={form.phone} onChange={set('phone')} autoComplete="tel" placeholder="03XX-XXXXXXX" aria-invalid={!!errors.phone} aria-describedby={errors.phone ? 'cf-phone-err' : undefined} />
        {errors.phone && <p id="cf-phone-err" className="mt-2 text-[12px] text-red-400">{errors.phone}</p>}
      </div>
      <div>
        <label htmlFor="cf-interest" className={labelCls}>Interest</label>
        <select id="cf-interest" className={field} value={form.interest} onChange={set('interest')}>
          {INTERESTS.map((i) => <option key={i} value={i}>{i}</option>)}
        </select>
      </div>
      <div>
        <label htmlFor="cf-budget" className={labelCls}>Budget</label>
        <select id="cf-budget" className={field} value={form.budget} onChange={set('budget')}>
          <option value="">Select a range</option>
          {(form.interest === 'Rent' ? site.rentBudgets : site.budgets).map((b) => <option key={b} value={b}>PKR {b}</option>)}
          <option value="To be discussed">To be discussed</option>
        </select>
      </div>
      <div className={compact ? '' : 'sm:col-span-2'}>
        <label htmlFor="cf-message" className={labelCls}>Message</label>
        <textarea id="cf-message" rows={compact ? 3 : 4} className={`${field} resize-none`} value={form.message} onChange={set('message')} placeholder="Preferred location, size, timing for the visit…" />
      </div>
      <div className={`flex flex-col gap-4 sm:flex-row sm:items-center ${compact ? '' : 'sm:col-span-2'}`}>
        <Button type="submit" variant={dark ? 'solid' : 'navy'} arrow>Send via WhatsApp</Button>
        <p className={`text-[12px] ${dark ? 'text-ivory/50' : 'text-navy/55'}`} role="status" aria-live="polite">
          {sent ? 'WhatsApp opened with your details. Press send to confirm.' : 'Opens WhatsApp with your details pre-filled.'}
        </p>
      </div>
    </form>
  )
}
