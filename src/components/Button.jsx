import { useRef } from 'react'
import { Link } from 'react-router-dom'
import useMagnetic from '../hooks/useMagnetic'
import { Arrow } from './Icons'

/**
 * Brand button: fill-sweep hover + magnetic pull.
 * variant: solid (bronze) | outline (bronze line, light text) | outline-dark | navy
 */
export default function Button({ to, href, variant = 'solid', arrow = false, children, className = '', magnetic = true, ...rest }) {
  const ref = useRef(null)
  useMagnetic(ref, 0.25, magnetic)
  const cls = `btn btn-${variant} ${className}`
  const inner = (
    <>
      <span className="ur-able">{children}</span>
      {arrow && <Arrow className="btn-arrow" />}
    </>
  )
  if (to)
    return (
      <Link ref={ref} to={to} className={cls} {...rest}>
        {inner}
      </Link>
    )
  if (href)
    return (
      <a ref={ref} href={href} className={cls} {...rest}>
        {inner}
      </a>
    )
  return (
    <button ref={ref} className={cls} type={rest.type || 'button'} {...rest}>
      {inner}
    </button>
  )
}
