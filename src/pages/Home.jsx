import { useRef } from 'react'
import useReveal from '../hooks/useReveal'
import usePageMeta from '../hooks/usePageMeta'
import Hero from '../sections/Hero'
import FeaturedProperties from '../sections/FeaturedProperties'
import Divisions from '../sections/Divisions'
import AboutTeaser from '../sections/AboutTeaser'
import Stats from '../sections/Stats'
import ConstructionShowcase from '../sections/ConstructionShowcase'
import GovtTeaser from '../sections/GovtTeaser'
import Testimonials from '../sections/Testimonials'
import ContactSection from '../sections/ContactSection'

// HOMEPAGE: section order matches the brief. Reorder or remove sections here.
export default function Home() {
  const ref = useRef(null)
  usePageMeta(null, "Kharal's Ventures, Islamabad: premium property buying, selling and renting, design & construction, and public-sector contracting.")
  useReveal(ref)
  return (
    <div ref={ref}>
      <Hero />
      <FeaturedProperties />
      <Divisions />
      <AboutTeaser />
      <Stats />
      <ConstructionShowcase />
      <GovtTeaser />
      <Testimonials />
      <ContactSection />
    </div>
  )
}
