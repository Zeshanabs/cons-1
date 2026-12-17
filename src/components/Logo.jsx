// ─────────────────────────────────────────────────────────────
// LOGO. Uses the files in /public/logo/. To use the official logo,
// replace those SVG files and KEEP THE SAME FILENAMES. Images are never
// stretched: fixed height, width auto, object-contain.
// ─────────────────────────────────────────────────────────────
import { Link } from 'react-router-dom'

/** Header lockup: monogram + "KHARAL'S" wordmark with letter-spaced "VENTURES". */
export function HeaderLogo({ dark = false, className = '' }) {
  return (
    <Link to="/" className={`group flex items-center gap-3 ${className}`} aria-label="Kharal's Ventures: home">
      <img
        src={dark ? '/logo/kv-monogram-navy.svg' : '/logo/kv-monogram.svg'}
        alt=""
        width="44"
        height="44"
        className="h-10 w-auto object-contain transition-transform duration-700 ease-out group-hover:rotate-[-4deg] sm:h-11"
      />
      <span className="flex flex-col leading-none">
        <span className={`font-display text-[19px] font-bold tracking-[0.06em] sm:text-[21px] ${dark ? 'text-navy' : 'text-ivory'}`}>KHARAL&rsquo;S</span>
        <span className="mt-1.5 text-[9px] font-medium uppercase tracking-[0.62em] text-bronze-light">Ventures</span>
      </span>
    </Link>
  )
}

/** Full logo file (monogram + wordmark in one SVG), used in the footer. */
export function FullLogo({ variant = 'light', className = 'h-16' }) {
  return (
    <img
      src={variant === 'light' ? '/logo/logo-light.svg' : '/logo/logo-navy.svg'}
      alt="Kharal's Ventures"
      width="360"
      height="120"
      className={`w-auto object-contain ${className}`}
      loading="lazy"
    />
  )
}
