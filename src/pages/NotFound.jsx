import usePageMeta from '../hooks/usePageMeta'
import Button from '../components/Button'
import Monogram from '../components/Monogram'

export default function NotFound() {
  usePageMeta('Page not found')
  return (
    <section className="relative flex min-h-[80vh] items-center overflow-hidden pt-40 pb-24">
      <Monogram className="pointer-events-none absolute -right-20 top-1/2 h-[34rem] w-[34rem] -translate-y-1/2 opacity-[0.05]" />
      <div className="container-site relative">
        <p className="eyebrow">Error 404</p>
        <h1 className="mt-6 text-5xl uppercase sm:text-7xl">This Address<br /><span className="text-bronze">Isn&rsquo;t Listed</span></h1>
        <p className="mt-8 max-w-md text-ivory/65">The page you are looking for has moved or no longer exists.</p>
        <div className="mt-10 flex flex-wrap gap-4">
          <Button to="/" arrow>Back to Home</Button>
          <Button to="/properties" variant="outline">View Properties</Button>
        </div>
      </div>
    </section>
  )
}
