import properties from '../data/properties.json'
import PropertyCard from '../components/PropertyCard'
import Button from '../components/Button'
import SplitHeading from '../components/SplitHeading'

// 4. Featured Properties: shows items with "featured": true in properties.json (first 3).
export default function FeaturedProperties() {
  const items = properties.items.filter((p) => p.featured).slice(0, 3)
  return (
    <section className="relative bg-navy pb-28 pt-28 sm:pb-36 sm:pt-36" aria-labelledby="featured-title">
      <div className="arch-grid pointer-events-none absolute inset-0" />
      <div className="container-site relative">
        <div className="flex flex-col justify-between gap-10 md:flex-row md:items-end">
          <div>
            <p data-fade className="eyebrow">Curated Listings</p>
            <SplitHeading id="featured-title" lines={['Featured', 'Properties']} className="mt-6 text-[40px] uppercase sm:text-[56px]" />
            <span data-line className="mt-8 block h-px w-24 bg-bronze" />
          </div>
          <div data-fade className="max-w-sm">
            <p className="text-ivory/65">Hand-picked homes with verified titles, ready for a private viewing this week.</p>
            <Button to="/properties" variant="outline" arrow className="mt-6">View All Properties</Button>
          </div>
        </div>
        <div data-stagger className="mt-16 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {items.map((p, i) => <PropertyCard key={p.slug} p={p} index={i} />)}
        </div>
      </div>
    </section>
  )
}
