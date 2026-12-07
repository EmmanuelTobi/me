export type NavLink = { label: string; href: string }

/** Standalone pages. */
export const PROJECTS_ROUTE = '/projects'
export const EXPERIENCE_ROUTE = '/experience'
export const WRITING_ROUTE = '/writing'

/** Paths that scroll to a section on the front page (path → element id). */
export const sectionRoutes: Record<string, string> = {
  '/about': 'about',
  '/skills': 'skills',
  '/contact': 'contact',
}

export const navLinks: NavLink[] = [
  { label: 'About', href: '/about' },
  { label: 'Experience', href: EXPERIENCE_ROUTE },
  { label: 'Skills', href: '/skills' },
  { label: 'Projects', href: PROJECTS_ROUTE },
  { label: 'Writing', href: WRITING_ROUTE },
  { label: 'Contact', href: '/contact' },
]

export const sectionTitles = {
  about: 'About',
  experience: 'Experience',
  skills: 'Skills',
  projects: 'Selected projects',
  writing: 'Writing',
  contact: 'Contact',
}
