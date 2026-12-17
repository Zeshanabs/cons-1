import SplitHeading from './SplitHeading'

// Eyebrow + split heading + drawing bronze line. Used at the top of most sections.
export default function SectionHeading({ eyebrow, lines, intro, align = 'left', dark = false, className = '', as = 'h2' }) {
  const center = align === 'center'
  return (
    <div className={`${center ? 'mx-auto text-center' : ''} max-w-3xl ${className}`}>
      {eyebrow && (
        <p data-fade className={`eyebrow ${center ? 'justify-center' : ''} ${dark ? '!text-bronze' : ''}`}>
          {eyebrow}
        </p>
      )}
      <SplitHeading
        as={as}
        lines={lines}
        className={`mt-6 text-[34px] uppercase sm:text-[44px] lg:text-[52px] ${dark ? 'text-navy' : 'text-ivory'}`}
      />
      <span data-line={center ? 'center' : ''} className={`mt-8 block h-px w-24 bg-bronze ${center ? 'mx-auto' : ''}`} />
      {intro && (
        <p data-fade className={`mt-8 max-w-2xl text-[15px] leading-8 ${center ? 'mx-auto' : ''} ${dark ? 'text-navy/75' : 'text-ivory/70'}`}>
          {intro}
        </p>
      )}
    </div>
  )
}
