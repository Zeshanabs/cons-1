// Central animation helpers: GSAP + ScrollTrigger registration, reduced-motion
// detection and the shared Lenis smooth-scroll instance.
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

export { gsap, ScrollTrigger }

export const prefersReducedMotion = () =>
  typeof window !== 'undefined' &&
  window.matchMedia('(prefers-reduced-motion: reduce)').matches

export const isFinePointer = () =>
  typeof window !== 'undefined' &&
  window.matchMedia('(hover: hover) and (pointer: fine)').matches

// Lenis instance is created in App.jsx and stored here so any component
// (menu, page transitions, "back to top") can stop/start/scroll it.
let lenisInstance = null
export const setLenis = (l) => (lenisInstance = l)
export const getLenis = () => lenisInstance

export function scrollToTop(immediate = true) {
  if (lenisInstance) lenisInstance.scrollTo(0, { immediate })
  else window.scrollTo({ top: 0, behavior: immediate ? 'auto' : 'smooth' })
}

export function lockScroll(lock) {
  if (lenisInstance) lock ? lenisInstance.stop() : lenisInstance.start()
  document.documentElement.style.overflow = lock ? 'hidden' : ''
}
