import { motion, useScroll, useSpring } from 'motion/react'
import { ArrowLeft, ArrowRight, Play } from 'lucide-react'
import { Link, useParams } from 'react-router'
import Placeholder from '@/components/ui/Placeholder'
import SocialIcon from '@/components/ui/SocialIcon'
import { blogs, getBlog } from '@/data/blogs'
import { instagramProfile } from '@/data/highlight'
import { easeOutExpo, formatDate, spring } from '@/lib/utils'
import NotFound from './NotFound'

export default function BlogPost() {
  const { slug } = useParams()
  const post = getBlog(slug)
  if (!post) return <NotFound />
  // The key remounts the article so entrance animations replay between posts.
  return <BlogArticle key={post.slug} post={post} />
}

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  show: { opacity: 1, y: 0, transition: { duration: 0.8, ease: easeOutExpo } },
}

function BlogArticle({ post }) {
  const { scrollYProgress } = useScroll()
  const progress = useSpring(scrollYProgress, { stiffness: 200, damping: 30, restDelta: 0.001 })
  const index = blogs.findIndex((b) => b.slug === post.slug)
  const nextPost = blogs[(index + 1) % blogs.length]
  const words = post.title.split(' ')

  return (
    <article className="pb-24">
      <motion.div
        aria-hidden="true"
        style={{ scaleX: progress }}
        className="fixed inset-x-0 top-0 z-[60] h-1 origin-left bg-linear-to-r from-primary via-accent to-accent-2"
      />

      <header className="mx-auto max-w-3xl px-5 pt-28 sm:px-8 sm:pt-36">
        <motion.div
          initial={{ opacity: 0, x: -16 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6, ease: easeOutExpo }}
        >
          <Link
            to="/#blog"
            viewTransition
            className="group inline-flex items-center gap-2 text-sm text-muted-foreground transition-colors hover:text-foreground"
          >
            <ArrowLeft className="size-4 transition-transform group-hover:-translate-x-1" />
            All posts
          </Link>
        </motion.div>

        <motion.div initial="hidden" animate="show" variants={{ show: { transition: { staggerChildren: 0.08, delayChildren: 0.1 } } }}>
          <motion.div variants={fadeUp} className="mt-8 flex flex-wrap items-center gap-2 text-sm text-muted-foreground">
            {post.tags.map((tag) => (
              <span key={tag} className="rounded-full border px-3 py-1 text-xs text-foreground">
                {tag}
              </span>
            ))}
            <time dateTime={post.date} className="ml-1">
              {formatDate(post.date)}
            </time>
            <span aria-hidden="true">·</span>
            <span>{post.readTime}</span>
          </motion.div>

          <h1
            aria-label={post.title}
            className="mt-5 font-display text-4xl leading-[1.05] font-bold tracking-tight text-balance sm:text-6xl"
          >
            {words.map((word, i) => (
              <span key={i} aria-hidden="true" className="mr-[0.25em] inline-block overflow-hidden pb-[0.1em] align-bottom">
                <motion.span
                  className="inline-block"
                  initial={{ y: '110%' }}
                  animate={{ y: '0%' }}
                  transition={{ ...spring, delay: 0.15 + i * 0.05 }}
                >
                  {word}
                </motion.span>
              </span>
            ))}
          </h1>

          <motion.p variants={fadeUp} className="mt-5 text-lg text-pretty text-muted-foreground sm:text-xl">
            {post.excerpt}
          </motion.p>
        </motion.div>
      </header>

      <div
        style={{ viewTransitionName: `blog-cover-${post.slug}` }}
        className="mx-auto mt-10 aspect-[16/10] max-w-5xl overflow-hidden sm:mt-14 sm:aspect-[21/9] sm:rounded-3xl"
      >
        <Placeholder src={post.cover} alt={post.title} gradient={post.gradient} emoji={post.emoji} />
      </div>

      <div className="mx-auto max-w-3xl px-5 sm:px-8">
        <div className="mt-12 space-y-6 text-lg leading-relaxed sm:mt-16">
          {post.content.map((block, i) => (
            <Block key={i} block={block} />
          ))}
        </div>

        <p className="mt-12 rounded-2xl border bg-muted/50 p-4 text-sm text-muted-foreground">
          This post is general information, not medical advice. Talk to a qualified doctor before starting any herb or
          remedy, especially if you are pregnant, take other medicines, or have a health condition.
        </p>

        <ReelCard post={post} />

        <Link
          to={`/blog/${nextPost.slug}`}
          viewTransition
          data-cursor-text="Next"
          className="group mt-16 block rounded-3xl border p-6 transition-colors hover:bg-muted/50 sm:p-8"
        >
          <span className="text-sm text-muted-foreground">Next post</span>
          <span className="mt-2 flex items-center justify-between gap-4 font-display text-2xl font-bold sm:text-3xl">
            {nextPost.title}
            <ArrowRight className="size-6 shrink-0 transition-transform group-hover:translate-x-2" />
          </span>
        </Link>
      </div>
    </article>
  )
}

function Block({ block }) {
  const motionProps = {
    initial: { opacity: 0, y: 24 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true, margin: '-40px' },
    transition: { duration: 0.7, ease: easeOutExpo },
  }

  if (block.type === 'h2') {
    return (
      <motion.h2 {...motionProps} className="pt-6 font-display text-2xl font-bold tracking-tight sm:text-3xl">
        {block.text}
      </motion.h2>
    )
  }

  if (block.type === 'quote') {
    return (
      <motion.blockquote
        {...motionProps}
        className="my-10 border-l-4 border-primary pl-6 font-display text-2xl font-medium text-balance italic sm:text-3xl"
      >
        {block.text}
      </motion.blockquote>
    )
  }

  return (
    <motion.p {...motionProps} className="text-pretty text-muted-foreground">
      {block.text}
    </motion.p>
  )
}

function ReelCard({ post }) {
  return (
    <motion.a
      href={post.instagramUrl}
      target="_blank"
      rel="noopener noreferrer"
      data-cursor-text="Watch"
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.9, ease: easeOutExpo }}
      className="group mt-16 flex flex-col items-center gap-8 rounded-3xl border bg-card p-6 sm:flex-row sm:p-8"
    >
      <div className="relative aspect-[9/16] w-40 shrink-0 overflow-hidden rounded-[1.75rem] border-4 border-foreground/90 shadow-2xl transition-transform duration-500 group-hover:-rotate-3 sm:w-44">
        <Placeholder gradient={post.gradient} emoji={post.emoji} alt="" />
        <span className="absolute inset-0 grid place-items-center">
          <span className="absolute inset-0 animate-ping rounded-full bg-white/50 text-black" />
          <Play className="relative size-6 translate-x-0.5 fill-current" />
        </span>
      </div>
      <div className="text-center sm:text-left">
        <p className="text-sm font-semibold tracking-[0.2em] text-primary uppercase">Watch the reel</p>
        <p className="mt-2 font-display text-2xl font-bold sm:text-3xl">See this story on Instagram</p>
        <p className="mt-3 text-muted-foreground">
          The full video for this post lives on {instagramProfile.handle}.
        </p>
        <span className="mt-5 inline-flex items-center gap-2 rounded-full bg-linear-to-tr from-amber-400 via-pink-500 to-violet-600 px-5 py-2.5 text-sm font-medium text-white">
          <SocialIcon id="instagram" className="size-4" /> Open on Instagram
        </span>
      </div>
    </motion.a>
  )
}