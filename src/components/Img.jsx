import { srcSet } from '../lib/utils'

// Responsive, lazy-loaded image. Set eager for above-the-fold images.
export default function Img({ src, alt, className = '', sizes = '100vw', eager = false, ...rest }) {
  return (
    <img
      src={src}
      srcSet={srcSet(src)}
      sizes={sizes}
      alt={alt}
      loading={eager ? 'eager' : 'lazy'}
      decoding="async"
      {...(eager ? { fetchpriority: 'high' } : {})}
      className={className}
      {...rest}
    />
  )
}
