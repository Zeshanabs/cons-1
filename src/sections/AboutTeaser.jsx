import site from '../data/site.json'
import Button from '../components/Button'
import Img from '../components/Img'
import SplitHeading from '../components/SplitHeading'

// 6. About teaser: clip-path image reveal (left) + story and CEO quote (right).
export default function AboutTeaser() {
  return (
    <section className="relative overflow-hidden bg-navy py-28 sm:py-36" aria-labelledby="about-teaser-title">
      <div className="container-site grid items-center gap-16 lg:grid-cols-12 lg:gap-20">
        <div className="relative lg:col-span-6">
          <div data-reveal-img className="relative aspect-[4/5] overflow-hidden">
            <Img src={site.images.aboutTeaser} alt="Architect reviewing construction drawings" sizes="(min-width:1024px) 50vw, 100vw" className="h-full w-full object-cover" />
          </div>
          <div data-fade className="absolute -bottom-8 right-0 hidden w-56 border border-bronze/40 bg-navy-light p-6 sm:block lg:-right-10">
            <p className="font-display text-4xl text-bronze">3</p>
            <p className="label mt-2 text-[10px] text-ivory/70">Divisions, one standard of care</p>
          </div>
          <span className="pointer-events-none absolute -left-4 -top-4 h-24 w-24 border-l border-t border-bronze" aria-hidden="true" />
        </div>
        <div className="lg:col-span-6">
          <p data-fade className="eyebrow">About Kharal&rsquo;s Ventures</p>
          <SplitHeading id="about-teaser-title" lines={['Built on Trust,', <>Measured in <span className="text-bronze">Landmarks</span></>]} className="mt-6 text-[34px] uppercase sm:text-5xl" />
          <span data-line className="mt-8 block h-px w-24 bg-bronze" />
          <div data-fade className="mt-8 space-y-5 text-ivory/70">
            <p>
              {site.legalName} is an Islamabad company working across three disciplines that rarely sit under one roof: real estate advisory, design &amp; construction, and public-sector contracting.
            </p>
            <p>That combination means the people who value your property also understand how it was built, and the team that builds your home holds itself to the documentation standards of government work.</p>
          </div>
          <figure data-fade className="mt-10 border-l border-bronze pl-7">
            <blockquote className="font-serif text-[18px] italic leading-9 text-ivory/90 sm:text-xl">&ldquo;{site.ceoQuote}&rdquo;</blockquote>
            <figcaption className="mt-5">
              <span className="block font-display text-[15px] uppercase tracking-wider text-ivory">{site.leadership[0].name}</span>
              <span className="label text-[10px] text-bronze-light">{site.leadership[0].role}</span>
            </figcaption>
          </figure>
          <div data-fade className="mt-10">
            <Button to="/about" variant="outline" arrow>Our Story</Button>
          </div>
        </div>
      </div>
    </section>
  )
}
