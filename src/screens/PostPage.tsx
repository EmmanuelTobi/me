import { FiArrowLeft } from 'react-icons/fi'
import GradientBackground from '@components/GradientBackground'
import Header from '@components/Header'
import { Link } from '@components/router'
import { posts, writingPage, formatPostDate } from '@data/writing'
import { WRITING_ROUTE } from '@data/navigation'
import { profile } from '@data/profile'

export default function PostPage({ slug }: { slug: string }) {
  const post = posts.find((p) => p.slug === slug)

  return (
    <GradientBackground>
      <div className="sticky top-0 z-10 backdrop-blur-sm bg-black/10">
        <Header />
      </div>

      <main className="max-w-2xl mx-auto px-6 py-16 text-white/90">
        <Link href={WRITING_ROUTE} className="inline-flex items-center gap-2 text-sm text-white/70 hover:text-white">
          <FiArrowLeft /> {writingPage.backToWriting}
        </Link>

        {post ? (
          <article className="mt-8">
            <time dateTime={post.date} className="text-white/50 text-sm">
              {formatPostDate(post.date)}
            </time>
            <h1 className="text-white text-3xl md:text-4xl font-semibold mt-2 leading-tight">{post.title}</h1>
            {post.tags?.length ? <p className="text-white/50 text-xs mt-3">{post.tags.join(' · ')}</p> : null}
            <div className="mt-8 space-y-5 leading-relaxed">
              {(post.body ?? [post.summary]).map((para, i) =>
                para.startsWith('## ') ? (
                  <h2 key={i} className="text-white text-xl font-semibold pt-4">
                    {para.slice(3)}
                  </h2>
                ) : (
                  <p key={i}>{para}</p>
                ),
              )}
            </div>
            {!post.body && post.link ? (
              <a href={post.link} target="_blank" rel="noreferrer" className="mt-8 inline-block underline underline-offset-4">
                Read the full post
              </a>
            ) : null}
          </article>
        ) : (
          <p className="mt-8 text-white/70">{writingPage.notFound}</p>
        )}
      </main>

      <footer className="max-w-4xl mx-auto px-6 py-10 text-white/50 text-sm border-t border-white/10">
        © {new Date().getFullYear()} {profile.name}
      </footer>
    </GradientBackground>
  )
}
