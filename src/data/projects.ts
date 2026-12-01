export type ProjectItemData = {
  id: string
  title: string
  description: string
  tools: string[]
  link?: string
  /** Shown on the front page (the first three featured projects are used). */
  featured?: boolean
}

export const projectsPage = {
  title: 'Projects',
  intro: 'Apps, libraries and experiments I’ve built across mobile, backend and data.',
  homeLimit: 3,
  viewAll: 'View all projects',
  back: 'Back home',
  githubLabel: 'More on GitHub',
  githubUrl: 'https://github.com/EmmanuelTobi?tab=repositories',
}

const gh = (repo: string) => `https://github.com/EmmanuelTobi/${repo}`

export const projects: ProjectItemData[] = [
  {
    id: 'iamreading',
    featured: true,
    title: 'iamreading',
    description: 'Making reading fun and social — one shared codebase for Android and iOS.',
    tools: ['Kotlin Multiplatform', 'Compose Multiplatform', 'Android', 'iOS'],
    link: gh('iamreading'),
  },
  {
    id: 'errorfactory',
    featured: true,
    title: 'errorfactory',
    description:
      'Error handling for Node.js backends: standard error shapes, error codes mapped to HTTP status, request IDs and Express middleware.',
    tools: ['TypeScript', 'Node.js', 'Express'],
    link: gh('errorfactory'),
  },
  {
    id: 'nytnews',
    featured: true,
    title: 'NYTNews',
    description: 'Android news reader for the New York Times most-popular API, filtered by day, week or month.',
    tools: ['Kotlin', 'Jetpack Compose', 'REST API'],
    link: gh('NYTNews'),
  },
  {
    id: 'product-marketplace',
    title: 'Product Marketplace',
    description: 'E-commerce app with sign-up, login, product listings and details, built around Riverpod view models.',
    tools: ['Flutter', 'Dart', 'Riverpod'],
    link: gh('product-marketplace'),
  },
  {
    id: 'countries',
    title: 'Countries',
    description: 'Every country in the world with search, filtering and theming; large JSON parsed off the main thread in isolates.',
    tools: ['Flutter', 'Dart', 'Stacked'],
    link: gh('countries'),
  },
  {
    id: 'sabi-data-scraping',
    title: 'Sabi data scraping',
    description: 'Notebook for scraping article text from many links at once, currently aimed at the BBC website.',
    tools: ['Python', 'Jupyter'],
    link: gh('sabi_data_scraping'),
  },
]

export const featuredProjects = (() => {
  const featured = projects.filter((p) => p.featured)
  return (featured.length ? featured : projects).slice(0, projectsPage.homeLimit)
})()
