import { useCallback, useEffect, useRef } from 'react'
import { gsap, lockScroll, prefersReducedMotion } from '../lib/motion'
import { imgAt } from '../lib/utils'
import { Arrow, ArrowLeft, Close } from './Icons'

/** Accessible lightbox: Esc closes, ←/→ navigate, focus returns to the opener. */
export default function Lightbox({ items, index, onClose, onIndex }) {
  const root = useRef(null)
  const imgRef = useRef(null)
  const opener = useRef(null)
  const open = index !== null && index !== undefined
  const item = open ? items[index] : null

  const prev = useCallback(() => onIndex((index - 1 + items.length) % items.length), [index, items.length, onIndex])
  const next = useCallback(() => onIndex((index + 1) % items.length), [index, items.length, onIndex])

  useEffect(() => {
    if (!open) return
    opener.current = document.activeElement
    lockScroll(true)
    root.current?.querySelector('[data-close]')?.focus()
    if (!prefersReducedMotion()) gsap.fromTo(root.current, { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.5 })
    return () => {
      lockScroll(false)
      opener.current?.focus?.()
    }
  }, [open])

  useEffect(() => {
    if (!open) return
    if (!prefersReducedMotion() && imgRef.current)
      gsap.fromTo(imgRef.current, { clipPath: 'inset(0 100% 0 0)', scale: 1.08 }, { clipPath: 'inset(0 0% 0 0)', scale: 1, duration: 0.9, ease: 'power4.inOut' })
    const onKey = (e) => {
      if (e.key === 'Escape') onClose()
      if (e.key === 'ArrowLeft') prev()
      if (e.key === 'ArrowRight') next()
      if (e.key === 'Tab') {
        const f = root.current.querySelectorAll('button')
        const a = f[0], z = f[f.length - 1]
        if (e.shiftKey && document.activeElement === a) { e.preventDefault(); z.focus() }
        else if (!e.shiftKey && document.activeElement === z) { e.preventDefault(); a.focus() }
      }
    }
    document.addEventListener('keydown', onKey)
    return () => document.removeEventListener('keydown', onKey)
  }, [open, index, onClose, prev, next])

  if (!open) return null
  return (
    <div ref={root} role="dialog" aria-modal="true" aria-label={item.caption} className="fixed inset-0 z-[80] flex flex-col bg-navy-deep/95 backdrop-blur-md">
      <div className="container-site flex h-20 shrink-0 items-center justify-between">
        <p className="label text-[10px] text-bronze-light">
          {String(index + 1).padStart(2, '0')} / {String(items.length).padStart(2, '0')}
        </p>
        <button data-close type="button" onClick={onClose} className="flex h-11 w-11 items-center justify-center border border-bronze/50 hover:bg-bronze" aria-label="Close gallery">
          <Close />
        </button>
      </div>
      <div className="relative flex min-h-0 flex-1 items-center justify-center px-4 sm:px-20" onClick={(e) => e.target === e.currentTarget && onClose()}>
        <img ref={imgRef} key={item.image} src={imgAt(item.image, 1600)} alt={item.caption} className="max-h-full max-w-full object-contain" />
        <button type="button" onClick={prev} aria-label="Previous image" className="absolute left-2 top-1/2 flex h-12 w-12 -translate-y-1/2 items-center justify-center border border-bronze/50 bg-navy/60 hover:bg-bronze sm:left-6">
          <ArrowLeft />
        </button>
        <button type="button" onClick={next} aria-label="Next image" className="absolute right-2 top-1/2 flex h-12 w-12 -translate-y-1/2 items-center justify-center border border-bronze/50 bg-navy/60 hover:bg-bronze sm:right-6">
          <Arrow />
        </button>
      </div>
      <div className="container-site flex h-24 shrink-0 items-center justify-between gap-6">
        <p className="font-serif italic text-ivory/80">{item.caption}</p>
        {item.category && <p className="label hidden text-[10px] text-bronze sm:block">{item.category}</p>}
      </div>
    </div>
  )
}
