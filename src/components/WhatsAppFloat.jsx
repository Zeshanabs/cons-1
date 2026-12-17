import { waLink } from '../lib/utils'
import { WhatsApp } from './Icons'

// Floating WhatsApp button, on every page (link: https://wa.me/923342222661).
export default function WhatsAppFloat() {
  return (
    <a
      href={waLink("Assalam-o-Alaikum, I'm contacting Kharal's Ventures from your website.")}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with Kharal's Ventures on WhatsApp"
      className="group fixed bottom-5 right-5 z-[55] flex h-14 w-14 items-center justify-center rounded-full bg-whatsapp text-white shadow-[0_10px_30px_-6px_rgba(0,0,0,0.5)] transition-transform duration-500 hover:scale-110 sm:bottom-7 sm:right-7 sm:h-[60px] sm:w-[60px]"
    >
      <span className="absolute inset-0 animate-pulseRing rounded-full bg-whatsapp" aria-hidden="true" />
      <WhatsApp className="relative" />
      <span className="pointer-events-none absolute right-full mr-4 hidden whitespace-nowrap bg-ivory px-4 py-2 text-[11px] font-semibold uppercase tracking-[0.2em] text-navy opacity-0 transition-opacity duration-300 group-hover:opacity-100 sm:block">
        Chat on WhatsApp
      </span>
    </a>
  )
}
