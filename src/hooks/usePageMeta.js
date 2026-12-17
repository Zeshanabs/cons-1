import { useEffect } from 'react'

// Per-page <title> and meta description. Change page copy in each page file.
export default function usePageMeta(title, description) {
  useEffect(() => {
    document.title = title ? `${title} | Kharal's Ventures` : "Kharal's Ventures | Real Estate, Construction & Government Contracting, Islamabad"
    if (description) {
      const m = document.querySelector('meta[name="description"]')
      if (m) m.setAttribute('content', description)
      const og = document.querySelector('meta[property="og:description"]')
      if (og) og.setAttribute('content', description)
    }
  }, [title, description])
}
