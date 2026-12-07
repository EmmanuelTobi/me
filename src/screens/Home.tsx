import { motion } from 'framer-motion'
import { FiArrowRight, FiMapPin } from 'react-icons/fi'
import GradientBackground from '@components/GradientBackground'
import Header from '@components/Header'
import ProjectItem from '@components/ProjectItem'
import SocialLinks from '@components/SocialLinks'
import AustriaFlag from '@components/AustriaFlag'
import ExperienceItem from '@components/ExperienceItem'
import PostItem from '@components/PostItem'
import { profile, stats, services } from '@data/profile'
import { skills } from '@data/skills'
import { featuredExperience, experiencePage } from '@data/experience'
import { featuredProjects, projectsPage } from '@data/projects'
import { contact } from '@data/contact'
import { latestPosts, writingPage } from '@data/writing'
import { sectionTitles, PROJECTS_ROUTE, EXPERIENCE_ROUTE, WRITING_ROUTE } from '@data/navigation'
import { Link } from '@components/router'

const fadeUp = {
  initial: { opacity: 0, y: 10 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true },
  transition: { duration: 0.4 },
}

function SectionTitle({ children }: { children: React.ReactNode }) {
  return <h2 className="text-white/60 text-xs uppercase tracking-[0.2em] mb-6">{children}</h2>
}

export default function Home() {
  return (
    <GradientBackground>
      <div id="top" className="sticky top-0 z-10 backdrop-blur-sm bg-black/10">
        <Header />
      </div>

      <main className="max-w-4xl mx-auto px-6 text-white/90">
        {/* Intro */}
        <section className="min-h-[80vh] flex flex-col justify-center py-16">
          <div className="flex flex-col-reverse md:flex-row md:items-center gap-10">
            <motion.div {...fadeUp} className="space-y-5 max-w-2xl">
              <h1 className="text-white font-semibold leading-tight">
                <span className="block text-2xl md:text-3xl">
                  Hello, I&apos;m {profile.name}.
                  {profile.aka ? (
                    <span className="ml-2 align-middle text-sm md:text-base font-normal italic text-white/60">
                      aka {profile.aka}
                    </span>
                  ) : null}
                </span>
                <span className="block mt-5 text-xl md:text-5xl text-white/70">{profile.headline}</span>
              </h1>
              <p className="leading-relaxed">{profile.intro}</p>
              <div className="flex flex-wrap gap-3 pt-2">
                <Link href={profile.cta.primary.href} className="bg-white text-black px-4 py-2 hover:bg-white/90">
                  {profile.cta.primary.label}
                </Link>
                <Link href={profile.cta.secondary.href} className="border border-white/30 px-4 py-2 hover:bg-white/10">
                  {profile.cta.secondary.label}
                </Link>
              </div>
              <div className="pt-2 flex flex-wrap items-center gap-x-6 gap-y-3">
                <SocialLinks />
                <span className="inline-flex items-center gap-2 text-sm text-white/70">
                  <FiMapPin /> {contact.location} <AustriaFlag />
                </span>
              </div>
            </motion.div>
            <motion.img
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5 }}
              src={profile.image}
              alt={profile.imageAlt}
              className="shrink-0 w-32 h-32 md:w-56 md:h-56 rounded-full object-cover object-[50%_45%] border-2 border-white/20 shadow-2xl shadow-black/40"
            />
          </div>

          <motion.dl {...fadeUp} className="grid grid-cols-2 md:grid-cols-4 gap-6 mt-16">
            {stats.map((s) => (
              <div key={s.label}>
                <dt className="text-white text-2xl font-semibold">{s.value}</dt>
                <dd className="text-white/60 text-sm mt-1">{s.label}</dd>
              </div>
            ))}
          </motion.dl>
        </section>

        {/* About */}
        <section id="about" className="py-16 scroll-mt-16">
          <SectionTitle>{sectionTitles.about}</SectionTitle>
          <motion.div {...fadeUp} className="grid md:grid-cols-2 gap-8 leading-relaxed">
            {profile.about.map((para) => (
              <p key={para}>{para}</p>
            ))}
          </motion.div>
          <div className="grid sm:grid-cols-2 gap-px bg-white/10 mt-10 border border-white/10">
            {services.map((s) => (
              <motion.div key={s.title} {...fadeUp} className="bg-black/30 p-5">
                <h3 className="text-white font-medium">{s.title}</h3>
                <p className="text-white/70 text-sm mt-2">{s.body}</p>
              </motion.div>
            ))}
          </div>
        </section>

        {/* Experience */}
        <section id="experience" className="py-16 scroll-mt-16">
          <SectionTitle>{sectionTitles.experience}</SectionTitle>
          <div className="border-t border-white/10">
            {featuredExperience.map((e) => (
              <ExperienceItem key={e.id} item={e} />
            ))}
          </div>
          <Link
            href={EXPERIENCE_ROUTE}
            className="mt-6 inline-flex items-center gap-2 text-sm text-white/80 hover:text-white underline underline-offset-4"
          >
            {experiencePage.viewAll} <FiArrowRight />
          </Link>
        </section>

        {/* Skills */}
        <section id="skills" className="py-16 scroll-mt-16">
          <SectionTitle>{sectionTitles.skills}</SectionTitle>
          <div className="divide-y divide-white/10 border-y border-white/10">
            {skills.map((s) => (
              <motion.div key={s.group} {...fadeUp} className="grid md:grid-cols-4 gap-3 py-4">
                <h3 className="text-white font-medium">{s.group}</h3>
                <ul className="md:col-span-3 flex flex-wrap gap-2">
                  {s.items.map((item) => (
                    <li key={item} className="border border-white/15 bg-black/20 px-2.5 py-1 text-sm text-white/80">
                      {item}
                    </li>
                  ))}
                </ul>
              </motion.div>
            ))}
          </div>
        </section>

        {/* Projects */}
        <section id="projects" className="py-16 scroll-mt-16">
          <SectionTitle>{sectionTitles.projects}</SectionTitle>
          <div className="border-t border-white/10">
            {featuredProjects.map((p) => (
              <ProjectItem key={p.id} title={p.title} description={p.description} tools={p.tools} link={p.link} />
            ))}
          </div>
          <Link
            href={PROJECTS_ROUTE}
            className="mt-6 inline-flex items-center gap-2 text-sm text-white/80 hover:text-white underline underline-offset-4"
          >
            {projectsPage.viewAll} <FiArrowRight />
          </Link>
        </section>

        {/* Writing */}
        <section id="writing" className="py-16 scroll-mt-16">
          <SectionTitle>{sectionTitles.writing}</SectionTitle>
          {latestPosts.length ? (
            <>
              <div className="border-t border-white/10">
                {latestPosts.map((p) => (
                  <PostItem key={p.slug} post={p} />
                ))}
              </div>
              <Link
                href={WRITING_ROUTE}
                className="mt-6 inline-flex items-center gap-2 text-sm text-white/80 hover:text-white underline underline-offset-4"
              >
                {writingPage.viewAll} <FiArrowRight />
              </Link>
            </>
          ) : (
            <p className="border border-dashed border-white/20 bg-black/10 px-5 py-6 text-white/60">{writingPage.empty}</p>
          )}
        </section>

        {/* Contact */}
        <section id="contact" className="py-16 scroll-mt-16">
          <SectionTitle>{sectionTitles.contact}</SectionTitle>
          <motion.div {...fadeUp} className="space-y-5 max-w-2xl">
            <h3 className="text-white text-2xl font-semibold">{contact.heading}</h3>
            <p className="text-white/80">{contact.blurb}</p>
            <p className="inline-flex items-center gap-2 text-white/70">
              <FiMapPin /> Based in {contact.location} <AustriaFlag />
            </p>
            <SocialLinks variant="buttons" />
          </motion.div>
        </section>
      </main>

      <footer className="max-w-4xl mx-auto px-6 py-10 text-white/50 text-sm border-t border-white/10">
        © {new Date().getFullYear()} {profile.name}
      </footer>
    </GradientBackground>
  )
}
