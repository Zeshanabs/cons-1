import { mapEmbed } from '../lib/utils'

// Google Maps embed (no API key needed). Change the query in site.json → offices[].mapQuery.
export default function MapEmbed({ query, title, className = 'h-[420px]' }) {
  return (
    <div className={`relative overflow-hidden border border-bronze/30 bg-navy-light ${className}`}>
      <iframe
        title={title || `Map: ${query}`}
        src={mapEmbed(query)}
        loading="lazy"
        referrerPolicy="no-referrer-when-downgrade"
        className="map-tint absolute inset-0 h-full w-full"
        allowFullScreen
      />
    </div>
  )
}
