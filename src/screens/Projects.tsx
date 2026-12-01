import { motion } from 'framer-motion'
import { FiArrowLeft, FiArrowUpRight } from 'react-icons/fi'
import GradientBackground from '@components/GradientBackground'
import Header from '@components/Header'
import ProjectItem from '@components/ProjectItem'
import { projects, projectsPage } from '@data/projects'
import { profile } from '@data/profile'
import { Link } from '@components/router'

export default function Projects() {
  return (
    <GradientBackground>
      <div className="sticky top-0 z-10 backdrop-blur-sm bg-black/10">
        <Header />
      </div>

      <main className="max-w-4xl mx-auto px-6 py-16 text-white/90">
        <Link href="/" className="inline-flex items-center gap-2 text-sm text-white/70 hover:text-white">
          <FiArrowLeft /> {projectsPage.back}
        </Link>

        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
          className="mt-8 mb-10"
        >
          <h1 className="text-white text-4xl font-semibold">{projectsPage.title}</h1>
          <p className="text-white/70 mt-3 max-w-2xl">{projectsPage.intro}</p>
        </motion.div>

        <div className="border-t border-white/10">
          {projects.map((p) => (
            <ProjectItem key={p.id} title={p.title} description={p.description} tools={p.tools} link={p.link} />
          ))}
        </div>

        <a
          href={projectsPage.githubUrl}
          target="_blank"
          rel="noreferrer"
          className="mt-8 inline-flex items-center gap-2 text-sm text-white/80 hover:text-white underline underline-offset-4"
        >
          {projectsPage.githubLabel} <FiArrowUpRight />
        </a>
      </main>

      <footer className="max-w-4xl mx-auto px-6 py-10 text-white/50 text-sm border-t border-white/10">
        © {new Date().getFullYear()} {profile.name}
      </footer>
    </GradientBackground>
  )
}
