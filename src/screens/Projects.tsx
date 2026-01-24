import GradientBackground from '@components/GradientBackground'
import Header from '@components/Header'
import ProjectItem from '@components/ProjectItem'
import { projects } from '@data/projects'

export default function Projects() {
  return (
    <GradientBackground>
      <div className="absolute top-4 inset-x-0">
        <Header />
      </div>
      <div className="px-6 py-24 max-w-4xl mx-auto">
        <div className="mb-6 text-left">
          <h1 className="text-white text-2xl font-semibold">My projects</h1>
          <p className="text-white/80 mt-2">Here are some of the projects I have worked on.</p>
        </div>
        { projects.map((p) => (
          <ProjectItem key={p.id} 
          title={p.title} 
          image={p.image} 
          description={p.description} 
          tools={p.tools} 
          link={p.link} />
        )) }
      </div>
    </GradientBackground>
  )
}