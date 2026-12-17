import { lazy, Suspense, useEffect, useRef, useState } from 'react'
import { Route, Routes, useLocation } from 'react-router-dom'
import Lenis from 'lenis'
import { gsap, ScrollTrigger, prefersReducedMotion, scrollToTop, setLenis } from './lib/motion'
import { useAppState } from './context/AppState'
import Header from './components/Header'
import Footer from './components/Footer'
import WhatsAppFloat from './components/WhatsAppFloat'
import Preloader from './components/Preloader'
import PageTransition from './components/PageTransition'
import Home from './pages/Home'

// Inner pages are code-split so the homepage loads fast. Each loader is also used
// to preload a page's code while the transition panel covers the screen.
const loaders = {
  about: () => import('./pages/About'),
  properties: () => import('./pages/Properties'),
  property: () => import('./pages/PropertyDetail'),
  construction: () => import('./pages/Construction'),
  govt: () => import('./pages/GovtProjects'),
  gallery: () => import('./pages/Gallery'),
  blog: () => import('./pages/Blog'),
  post: () => import('./pages/BlogPost'),
  contact: () => import('./pages/Contact'),
  careers: () => import('./pages/Careers'),
  notFound: () => import('./pages/NotFound'),
}
const About = lazy(loaders.about)
const Properties = lazy(loaders.properties)
const PropertyDetail = lazy(loaders.property)
const Construction = lazy(loaders.construction)
const GovtProjects = lazy(loaders.govt)
const Gallery = lazy(loaders.gallery)
const Blog = lazy(loaders.blog)
const BlogPost = lazy(loaders.post)
const Contact = lazy(loaders.contact)
const Careers = lazy(loaders.careers)
const NotFound = lazy(loaders.notFound)

function preloadFor(pathname) {
  const seg = pathname.split('/').filter(Boolean)
  if (!seg.length) return Promise.resolve()
  const map = { about: 'about', construction: 'construction', 'govt-projects': 'govt', gallery: 'gallery', contact: 'contact', careers: 'careers' }
  let key = map[seg[0]]
  if (seg[0] === 'properties') key = seg[1] ? 'property' : 'properties'
  if (seg[0] === 'blog') key = seg[1] ? 'post' : 'blog'
  return (loaders[key || 'notFound'])().catch(() => {})
}

/** Smooth scrolling (Lenis) wired into GSAP's ticker so ScrollTrigger stays in sync. */
function useSmoothScroll() {
  useEffect(() => {
    if (prefersReducedMotion()) return
    const lenis = new Lenis({ duration: 1.15, easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)), smoothWheel: true })
    setLenis(lenis)
    lenis.on('scroll', ScrollTrigger.update)
    const raf = (time) => lenis.raf(time * 1000)
    gsap.ticker.add(raf)
    gsap.ticker.lagSmoothing(0)
    return () => {
      gsap.ticker.remove(raf)
      lenis.destroy()
      setLenis(null)
    }
  }, [])
}

/**
 * Page transitions: a navy panel with the monogram wipes in from the left,
 * the route swaps underneath, then the panel wipes out to the right.
 */
function AnimatedRoutes() {
  const location = useLocation()
  const [shown, setShown] = useState(location)
  const panel = useRef(null)
  const { setTransitioning } = useAppState()

  useEffect(() => {
    if (location.pathname === shown.pathname) {
      if (location.search !== shown.search || location.hash !== shown.hash) setShown(location)
      return
    }
    if (prefersReducedMotion()) {
      setShown(location)
      scrollToTop()
      return
    }
    setTransitioning(true)
    let cancelled = false
    const ready = preloadFor(location.pathname)
    const tl = gsap.timeline()
    tl.set(panel.current, { display: 'flex', xPercent: -100 })
      .to(panel.current, { xPercent: 0, duration: 0.65, ease: 'power4.inOut' })
      .add(() => {
        tl.pause()
        // Swap the route only once its code is loaded, then wipe the panel out.
        ready.then(() => {
          if (cancelled) return
          setShown(location)
          scrollToTop()
          tl.play()
        })
      })
      .to(panel.current, {
        xPercent: 100,
        duration: 0.75,
        ease: 'power4.inOut',
        delay: 0.3,
        onStart: () => {
          setTransitioning(false)
          ScrollTrigger.refresh()
        },
      })
      .set(panel.current, { display: 'none' })
    return () => {
      cancelled = true
      tl.kill()
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [location])

  return (
    <>
      <PageTransition ref={panel} />
      <main id="main" key={shown.pathname}>
        <Suspense fallback={<div className="min-h-screen bg-navy" />}>
          <Routes location={shown}>
            <Route path="/" element={<Home />} />
            <Route path="/about" element={<About />} />
            <Route path="/properties" element={<Properties />} />
            <Route path="/properties/:slug" element={<PropertyDetail />} />
            <Route path="/construction" element={<Construction />} />
            <Route path="/govt-projects" element={<GovtProjects />} />
            <Route path="/gallery" element={<Gallery />} />
            <Route path="/blog" element={<Blog />} />
            <Route path="/blog/:slug" element={<BlogPost />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="/careers" element={<Careers />} />
            <Route path="*" element={<NotFound />} />
          </Routes>
        </Suspense>
      </main>
    </>
  )
}

export default function App() {
  useSmoothScroll()
  useEffect(() => {
    const refresh = () => ScrollTrigger.refresh()
    window.addEventListener('load', refresh)
    // Warm up the inner-page chunks once the homepage is idle so transitions are instant.
    const warm = setTimeout(() => {
      Object.values(loaders).forEach((load) => load().catch(() => {}))
    }, 4000)
    return () => {
      window.removeEventListener('load', refresh)
      clearTimeout(warm)
    }
  }, [])
  return (
    <>
      <Preloader />
      <Header />
      <AnimatedRoutes />
      <Footer />
      <WhatsAppFloat />
    </>
  )
}
