import { ArrowUpRight, Play } from 'lucide-react'
import { Link, useViewTransitionState } from 'react-router'
import Placeholder from '@/components/ui/Placeholder'
import Section from '@/components/ui/Section'
import SectionHeading from '@/components/ui/SectionHeader'
import SpotlightCard from '@/components/ui/SpotlightCard'
import { blogs } from '@/data/blogs'
import { cn, easeOutExpo, formatDate } from '@/lib/utils'

export default function Blogs() {
  return (
    <Section id="blog">
      <SectionHeading
        eyebrow="Blog"
        title="Ayurveda for everyday life"
        description="Simple guides to Ayurvedic foods and medicines and their benefits. Each post pairs with a reel on Instagram."
      />
      <div className="grid gap-6 md:grid-cols-2">
        {blogs.map((post, i) => (
          <BlogCard key={post.slug} post={post} index={i} featured={i === 0} />
        ))}
      </div>
    </Section>
  )
}

function BlogCard({ post, index, featured }) {
  const href = `/blog/${post.slug}`
  const isTransitioning = useViewTransitionState(href)

  return (
    <SpotlightCard
      initial={{ opacity: 0, y: 60, rotate: index % 2 ? 2 : -2 }}
      whileInView={{ opacity: 1, y: 0, rotate: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.9, ease: easeOutExpo, delay: (index % 2) * 0.1 }}
      className={cn(featured && 'md:col-span-2')}
    >
      <div className={cn('flex h-full flex-col', featured && 'lg:flex-row')}>
        <div
          style={{ viewTransitionName: isTransitioning ? `blog-cover-${post.slug}` : undefined }}
          className={cn('relative aspect-[16/10] overflow-hidden', featured && 'lg:aspect-auto lg:min-h-96 lg:w-3/5')}
        >
          <div className="size-full transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-105">
            <Placeholder src={post.cover} alt={post.title} gradient={post.gradient} emoji={post.emoji} />
          </div>
        </div>

        <div className={cn('flex flex-1 flex-col p-6 sm:p-8', featured && 'lg:justify-center')}>
          <div className="flex flex-wrap items-center gap-2 text-xs text-muted-foreground">
            <time dateTime={post.date}>{formatDate(post.date)}</time>
            <span aria-hidden="true">·</span>
            <span>{post.readTime}</span>
          </div>
          <h3 className={cn('mt-3 font-display font-bold tracking-tight text-balance', featured ? 'text-2xl sm:text-4xl' : 'text-2xl')}>
            <Link
              to={href}
              viewTransition
              data-cursor-text="Read"
              className="after:absolute after:inset-0 focus-visible:outline-none after:focus-visible:rounded-3xl after:focus-visible:ring-2 after:focus-visible:ring-ring"
            >
              {post.title}
            </Link>
          </h3>
          <p className="mt-3 text-pretty text-muted-foreground">{post.excerpt}</p>
          <div className="mt-6 flex flex-wrap items-center gap-2">
            {post.tags.map((tag) => (
              <span key={tag} className="rounded-full border px-3 py-1 text-xs">
                {tag}
              </span>
            ))}
            <a
              href={post.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`Watch the reel for ${post.title} on Instagram`}
              className="relative z-10 ml-auto inline-flex items-center gap-1.5 rounded-full bg-linear-to-tr from-amber-400 via-pink-500 to-violet-600 px-3 py-1.5 text-xs font-medium text-white transition-transform hover:scale-105"
            >
              <Play className="size-3 fill-current" /> Reel
              <ArrowUpRight className="size-3" />
            </a>
          </div>
        </div>
      </div>
    </SpotlightCard>
  )
}