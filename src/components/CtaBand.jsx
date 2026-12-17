import site from '../data/site.json'
import { telLink } from '../lib/utils'
import Button from './Button'
import Img from './Img'
import SplitHeading from './SplitHeading'

// Full-width call-to-action band. Change the photo in site.json → images.ctaBand.
export default function CtaBand({ eyebrow = 'Private Viewing', lines = ['Your Next Address', <>Starts With a <span className="text-bronze">Visit</span></>], text = 'Walk the property with a senior advisor, review the documents on the spot and get honest answers before you commit.', image = site.images.ctaBand }) {
  return (
    <section className="relative overflow-hidden py-28 sm:py-36">
      <div className="absolute inset-0" data-reveal-img="up">
        <Img src={image} alt="" className="h-full w-full object-cover" />
        <div className="absolute inset-0 bg-navy/80" />
      </div>
      <div className="container-site relative text-center">
        <p data-fade className="eyebrow justify-center">{eyebrow}</p>
        <SplitHeading lines={lines} className="mx-auto mt-6 max-w-4xl text-[34px] uppercase sm:text-5xl lg:text-6xl" />
        <p data-fade className="mx-auto mt-8 max-w-xl text-ivory/75">{text}</p>
        <div data-fade className="mt-10 flex flex-wrap justify-center gap-4">
          <Button to="/contact?interest=Buy" arrow>Book a Site Visit</Button>
          <Button href={telLink} variant="outline">Call {site.phone}</Button>
        </div>
      </div>
    </section>
  )
}
