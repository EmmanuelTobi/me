import { FiArrowRight, FiArrowUpRight } from 'react-icons/fi'
import { Link } from '@components/router'
import { formatPostDate, type Post } from '@data/writing'
import { WRITING_ROUTE } from '@data/navigation'

export default function PostItem({ post }: { post: Post }) {
  const external = !post.body && !!post.link
  const href = external ? post.link! : `${WRITING_ROUTE}/${post.slug}`
  const Arrow = external ? FiArrowUpRight : FiArrowRight

  return (
    <Link
      href={href}
      {...(external ? { target: '_blank', rel: 'noreferrer' } : {})}
      className="group grid md:grid-cols-4 gap-1 md:gap-6 py-4 border-b border-white/10 text-left"
    >
      <time dateTime={post.date} className="text-white/50 text-sm md:pt-0.5">
        {formatPostDate(post.date)}
      </time>
      <div className="md:col-span-3 flex items-baseline justify-between gap-4">
        <div className="min-w-0">
          <h3 className="text-white font-medium group-hover:underline underline-offset-4">{post.title}</h3>
          <p className="text-white/70 text-sm mt-1">{post.summary}</p>
          {post.tags?.length ? <p className="text-white/50 text-xs mt-1">{post.tags.join(' · ')}</p> : null}
        </div>
        <Arrow className="shrink-0 text-white/60 group-hover:text-white" />
      </div>
    </Link>
  )
}
