export type SkillGroup = { group: string; items: string[] }

export const skills: SkillGroup[] = [
  { group: 'Mobile', items: ['Kotlin', 'Jetpack Compose', 'Java', 'Flutter', 'Dart'] },
  { group: 'Backend & Cloud', items: ['TypeScript', 'Node.js', 'Express', 'FastAPI', 'Spring Boot', 'Python', 'AWS', 'Google Cloud', 'Firebase', 'Docker', 'Kubernetes', 'PostgreSQL', 'MongoDB', 'MySQL', 'Redis', 'Kafka'] },
  { group: 'Web', items: ['React', 'Vite', 'Tailwind CSS', 'Framer Motion'] },
  { group: 'Data & ML', items: ['Python', 'Jupyter', 'Web scraping', 'Machine learning'] },
  { group: 'Tooling', items: ['Git', 'GitHub', 'CI/CD'] },
]