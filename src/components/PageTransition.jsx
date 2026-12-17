import { forwardRef } from 'react'
import Monogram from './Monogram'

// Navy panel with the monogram that wipes across between pages (driven by App.jsx).
const PageTransition = forwardRef(function PageTransition(_, ref) {
  return (
    <div ref={ref} aria-hidden="true" className="pointer-events-none fixed inset-0 z-[90] hidden items-center justify-center bg-navy" style={{ transform: 'translateX(-100%)' }}>
      <div className="absolute inset-y-0 right-0 w-px bg-bronze" />
      <div className="absolute inset-y-0 left-0 w-px bg-bronze/40" />
      <Monogram className="h-24 w-24" />
    </div>
  )
})
export default PageTransition
