export type SkillGroup = { group: string; items: string[] }

export const skills: SkillGroup[] = [
  { group: 'Mobile', items: ['Kotlin', 'Jetpack Compose', 'Java', 'Flutter', 'Dart'] },
  { group: 'Backend', items: ['TypeScript', 'Node.js', 'Express', 'FastAPI', 'Spring Boot', 'Python'] },
  { group: 'Web', items: ['React', 'Vite', 'Tailwind CSS', 'Framer Motion'] },
  { group: 'Data & ML', items: ['Python', 'Jupyter', 'Web scraping', 'Machine learning', 'Data structures & algorithms'] },
  { group: 'Tooling', items: ['Git', 'GitHub', 'CI/CD'] },
]