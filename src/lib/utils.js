import site from '../data/site.json'

// Unsplash helper: returns the same photo at a different width so we can build
// responsive srcsets from the single URL stored in the JSON files.
export function imgAt(url, w) {
  if (!url || !url.includes('images.unsplash.com')) return url
  return url.replace(/([?&])w=\d+/, `$1w=${w}`)
}
export function srcSet(url, widths = [480, 800, 1200, 1600]) {
  if (!url || !url.includes('images.unsplash.com')) return undefined
  return widths.map((w) => `${imgAt(url, w)} ${w}w`).join(', ')
}

// WhatsApp deep link with a pre-filled message.
export function waLink(text = '') {
  const base = `https://wa.me/${site.whatsapp}`
  return text ? `${base}?text=${encodeURIComponent(text)}` : base
}

export const telLink = `tel:${site.phoneIntl}`
export const mailLink = `mailto:${site.email}`

export function mapEmbed(query) {
  return `https://www.google.com/maps?q=${encodeURIComponent(query)}&output=embed`
}

export function formatDate(iso) {
  return new Date(iso).toLocaleDateString('en-GB', { day: '2-digit', month: 'short', year: 'numeric' })
}

export const pad = (n) => String(n).padStart(2, '0')
