import { useEffect, useState } from 'react'
import { Swiper, SwiperSlide } from 'swiper/react'
import { A11y, Autoplay, EffectFade, Keyboard, Pagination } from 'swiper/modules'
import testimonials from '../data/testimonials.json'
import { prefersReducedMotion } from '../lib/motion'
import { Quote } from '../components/Icons'
import Monogram from '../components/Monogram'

// 10. Testimonials slider (fade). Quotes in src/data/testimonials.json.
export default function Testimonials() {
  const [reduced, setReduced] = useState(false)
  useEffect(() => setReduced(prefersReducedMotion()), [])
  return (
    <section className="relative overflow-hidden bg-navy-light py-28 sm:py-36" aria-labelledby="testimonials-title">
      <Monogram className="pointer-events-none absolute -left-20 top-1/2 h-[30rem] w-[30rem] -translate-y-1/2 opacity-[0.04]" />
      <div className="container-site relative text-center">
        <p data-fade className="eyebrow justify-center">Client Voices</p>
        <h2 id="testimonials-title" className="sr-only">Testimonials</h2>
        <Quote className="mx-auto mt-10 text-bronze" />
        <div data-fade className="mx-auto mt-8 max-w-4xl">
          <Swiper
            modules={[EffectFade, Autoplay, Pagination, A11y, Keyboard]}
            effect="fade"
            fadeEffect={{ crossFade: true }}
            speed={1100}
            loop
            autoHeight
            keyboard={{ enabled: true, onlyInViewport: true }}
            autoplay={reduced ? false : { delay: 6500, disableOnInteraction: false, pauseOnMouseEnter: true }}
            pagination={{ clickable: true, el: '.kv-testimonial-dots', bulletClass: 'kv-dot', bulletActiveClass: 'kv-dot-active', renderBullet: (i, cls) => `<button type="button" class="${cls}" aria-label="Testimonial ${i + 1}"></button>` }}
          >
            {testimonials.items.map((t, i) => (
              <SwiperSlide key={i}>
                <figure className="bg-navy-light px-2 pb-2">
                  <blockquote className="font-serif text-[20px] italic leading-[1.8] text-ivory/90 sm:text-[26px]">&ldquo;{t.quote}&rdquo;</blockquote>
                  <figcaption className="mt-10">
                    <span className="mx-auto block h-px w-10 bg-bronze" />
                    <span className="mt-5 block font-display text-[15px] uppercase tracking-wider text-ivory">{t.name}</span>
                    <span className="label text-[10px] text-bronze-light">{t.role}</span>
                  </figcaption>
                </figure>
              </SwiperSlide>
            ))}
          </Swiper>
          <div className="kv-testimonial-dots mt-10 flex justify-center gap-3" />
        </div>
        {testimonials.sample && <p className="mt-8 text-[11px] text-ivory/35">Sample testimonials: replace with real client quotes.</p>}
      </div>
    </section>
  )
}
