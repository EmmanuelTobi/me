import { motion } from 'framer-motion'
import { FiArrowLeft } from 'react-icons/fi'
import GradientBackground from '@components/GradientBackground'
import Header from '@components/Header'
import PostItem from '@components/PostItem'
import { Link } from '@components/router'
import { sortedPosts, writingPage } from '@data/writing'
import { profile } from '@data/profile'

export default function Writing() {
  return (
    <GradientBackground>
      <div className="sticky top-0 z-10 backdrop-blur-sm bg-black/10">
        <Header />
      </div>

      <main className="max-w-4xl mx-auto px-6 py-16 text-white/90">
        <Link href="/" className="inline-flex items-center gap-2 text-sm text-white/70 hover:text-white">
          <FiArrowLeft /> {writingPage.back}
        </Link>

        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
          className="mt-8 mb-10"
        >
          <h1 className="text-white text-4xl font-semibold">{writingPage.title}</h1>
          <p className="text-white/70 mt-3 max-w-2xl">{writingPage.intro}</p>
        </motion.div>

        {sortedPosts.length ? (
          <div className="border-t border-white/10">
            {sortedPosts.map((p) => (
              <PostItem key={p.slug} post={p} />
            ))}
          </div>
        ) : (
          <p className="border border-dashed border-white/20 bg-black/10 px-5 py-8 text-center text-white/60">
            {writingPage.empty}
          </p>
        )}
      </main>

      <footer className="max-w-4xl mx-auto px-6 py-10 text-white/50 text-sm border-t border-white/10">
        © {new Date().getFullYear()} {profile.name}
      </footer>
    </GradientBackground>
  )
}
