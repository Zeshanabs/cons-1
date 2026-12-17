import { useRef } from 'react'
import { Link, useParams } from 'react-router-dom'
import posts from '../data/posts.json'
import useReveal from '../hooks/useReveal'
import usePageMeta from '../hooks/usePageMeta'
import { formatDate } from '../lib/utils'
import PageHero from '../components/PageHero'
import Button from '../components/Button'
import NotFound from './NotFound'

export default function BlogPost() {
  const { slug } = useParams()
  const post = posts.items.find((p) => p.slug === slug)
  const ref = useRef(null)
  usePageMeta(post?.title || 'Article not found', post?.excerpt)
  useReveal(ref, [slug])
  if (!post) return <NotFound />
  const others = posts.items.filter((p) => p.slug !== slug).slice(0, 2)
  return (
    <div ref={ref}>
      <PageHero eyebrow={`${post.category} · ${formatDate(post.date)} · ${post.readTime}`} title={post.title} image={post.image} alt="" crumbs={[{ label: 'Journal', to: '/blog' }, { label: post.category }]} />
      <article className="py-20 sm:py-28">
        <div className="container-site max-w-3xl">
          <p data-fade className="font-serif text-xl italic leading-9 text-ivory/90">{post.excerpt}</p>
          <span data-line className="my-10 block h-px w-24 bg-bronze" />
          <div className="space-y-6 text-[16px] leading-8 text-ivory/75">
            {post.body.map((para, i) => <p key={i} data-fade>{para}</p>)}
          </div>
          <div data-fade className="mt-14 flex flex-wrap gap-4 border-t border-ivory/10 pt-10">
            <Button to="/contact" arrow>Speak to an Advisor</Button>
            <Button to="/blog" variant="outline">All Articles</Button>
          </div>
          {others.length > 0 && (
            <div className="mt-20">
              <p className="label text-[10px] text-bronze-light">Keep reading</p>
              <ul className="mt-6 divide-y divide-ivory/10 border-y border-ivory/10">
                {others.map((o) => (
                  <li key={o.slug}><Link to={`/blog/${o.slug}`} className="flex items-center justify-between gap-6 py-6 font-display text-lg uppercase hover:text-bronze-light"><span>{o.title}</span><span aria-hidden="true" className="text-bronze">→</span></Link></li>
                ))}
              </ul>
            </div>
          )}
        </div>
      </article>
    </div>
  )
}
