import { motion } from 'framer-motion'
import { FiArrowLeft, FiArrowUpRight } from 'react-icons/fi'
import GradientBackground from '@components/GradientBackground'
import Header from '@components/Header'
import ExperienceItem from '@components/ExperienceItem'
import { experience, experiencePage } from '@data/experience'
import { profile } from '@data/profile'
import { Link } from '@components/router'

export default function Experience() {
  return (
    <GradientBackground>
      <div className="sticky top-0 z-10 backdrop-blur-sm bg-black/10">
        <Header />
      </div>

      <main className="max-w-4xl mx-auto px-6 py-16 text-white/90">
        <Link href="/" className="inline-flex items-center gap-2 text-sm text-white/70 hover:text-white">
          <FiArrowLeft /> {experiencePage.back}
        </Link>

        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
          className="mt-8 mb-10"
        >
          <h1 className="text-white text-4xl font-semibold">{experiencePage.title}</h1>
          <p className="text-white/70 mt-3 max-w-2xl">{experiencePage.intro}</p>
        </motion.div>

        <div className="border-t border-white/10">
          {experience.map((e) => (
            <ExperienceItem key={e.id} item={e} detailed />
          ))}
        </div>

        <a
          href={experiencePage.linkedinUrl}
          target="_blank"
          rel="noreferrer"
          className="mt-8 inline-flex items-center gap-2 text-sm text-white/80 hover:text-white underline underline-offset-4"
        >
          {experiencePage.linkedinLabel} <FiArrowUpRight />
        </a>
      </main>

      <footer className="max-w-4xl mx-auto px-6 py-10 text-white/50 text-sm border-t border-white/10">
        © {new Date().getFullYear()} {profile.name}
      </footer>
    </GradientBackground>
  )
}
