import { useRef } from 'react'
import { Swiper, SwiperSlide } from 'swiper/react'
import { A11y, Keyboard, Navigation, Pagination } from 'swiper/modules'
import projects from '../data/projects.json'
import Button from '../components/Button'
import Img from '../components/Img'
import SplitHeading from '../components/SplitHeading'
import { Arrow, ArrowLeft } from '../components/Icons'

// 8. Construction showcase: horizontal Swiper of completed & ongoing projects with a progress bar.
export default function ConstructionShowcase() {
  const prevRef = useRef(null)
  const nextRef = useRef(null)
  const progressRef = useRef(null)

  return (
    <section className="relative overflow-hidden bg-navy py-28 sm:py-36" aria-labelledby="showcase-title">
      <div className="container-site">
        <div className="flex flex-col justify-between gap-10 md:flex-row md:items-end">
          <div>
            <p data-fade className="eyebrow">Design &amp; Construction</p>
            <SplitHeading id="showcase-title" lines={['Built With', <>Precision &amp; <span className="text-bronze">Pride</span></>]} className="mt-6 text-[36px] uppercase sm:text-[52px]" />
            <span data-line className="mt-8 block h-px w-24 bg-bronze" />
          </div>
          <div data-fade className="flex items-center gap-3">
            <button ref={prevRef} type="button" aria-label="Previous project" className="flex h-14 w-14 items-center justify-center border border-bronze/50 transition-colors hover:bg-bronze disabled:opacity-30">
              <ArrowLeft />
            </button>
            <button ref={nextRef} type="button" aria-label="Next project" className="flex h-14 w-14 items-center justify-center border border-bronze/50 transition-colors hover:bg-bronze disabled:opacity-30">
              <Arrow />
            </button>
            <Button to="/construction" variant="outline" className="ml-3 hidden sm:inline-flex" arrow>All Projects</Button>
          </div>
        </div>
      </div>

      <div data-fade className="mt-16 pl-5 sm:pl-8 lg:pl-[max(3rem,calc((100vw_-_1320px)/2_+_3rem))]">
        <Swiper
          modules={[Navigation, Pagination, A11y, Keyboard]}
          slidesPerView={1.12}
          spaceBetween={20}
          speed={900}
          grabCursor
          keyboard={{ enabled: true, onlyInViewport: true }}
          breakpoints={{ 640: { slidesPerView: 1.6, spaceBetween: 24 }, 1024: { slidesPerView: 2.4, spaceBetween: 32 }, 1440: { slidesPerView: 2.8, spaceBetween: 32 } }}
          onBeforeInit={(sw) => {
            sw.params.navigation.prevEl = prevRef.current
            sw.params.navigation.nextEl = nextRef.current
            sw.params.pagination.el = progressRef.current
          }}
          navigation={{ prevEl: prevRef.current, nextEl: nextRef.current }}
          pagination={{ type: 'progressbar', el: progressRef.current }}
          a11y={{ prevSlideMessage: 'Previous project', nextSlideMessage: 'Next project' }}
          className="!pr-5 sm:!pr-8"
        >
          {projects.items.map((p) => (
            <SwiperSlide key={p.title} className="!h-auto">
              <article className="card-lift group relative h-full bg-navy-light">
                <div className="relative aspect-[16/11] overflow-hidden">
                  <Img src={p.image} alt={`${p.title}, ${p.location}`} sizes="(min-width:1024px) 40vw, 90vw" className="h-full w-full object-cover transition-transform duration-[1.6s] ease-out group-hover:scale-105" />
                  <div className="absolute inset-0 bg-gradient-to-t from-navy-deep/90 via-navy/10 to-transparent" />
                  <span className={`label absolute left-6 top-6 px-3 py-1.5 text-[9px] ${p.status === 'Completed' ? 'bg-ivory text-navy' : 'bg-bronze text-ivory'}`}>{p.status}</span>
                  <div className="absolute inset-x-6 bottom-6">
                    <p className="label text-[10px] text-bronze-light">{p.type}</p>
                    <h3 className="mt-2 font-display text-2xl uppercase text-ivory">{p.title}</h3>
                  </div>
                </div>
                <div className="flex items-center justify-between gap-6 p-6">
                  <p className="text-[13px] text-ivory/65">{p.location} · {p.year}</p>
                  <div className="w-28 shrink-0">
                    <div className="flex justify-between text-[10px] text-ivory/60"><span>Progress</span><span>{p.progress}%</span></div>
                    <div className="mt-1.5 h-px bg-ivory/15"><div className="h-px bg-bronze" style={{ width: `${p.progress}%` }} /></div>
                  </div>
                </div>
              </article>
            </SwiperSlide>
          ))}
        </Swiper>
        <div className="mt-12 pr-5 sm:pr-8 lg:pr-12">
          <div ref={progressRef} className="kv-progress swiper-pagination-progressbar" />
        </div>
      </div>
      {projects.sample && <p className="container-site mt-6 text-[11px] text-ivory/35">Sample project names for layout: replace in src/data/projects.json.</p>}
    </section>
  )
}
