export type NavLink = { label: string; href: string }

/** Hashes for the standalone pages. Section links (#about, …) point at the front page. */
export const PROJECTS_ROUTE = '#/projects'
export const EXPERIENCE_ROUTE = '#/experience'

export const navLinks: NavLink[] = [
  { label: 'About', href: '#about' },
  { label: 'Experience', href: EXPERIENCE_ROUTE },
  { label: 'Skills', href: '#skills' },
  { label: 'Projects', href: PROJECTS_ROUTE },
  { label: 'Contact', href: '#contact' },
]

export const sectionTitles = {
  about: 'About',
  experience: 'Experience',
  skills: 'Skills',
  projects: 'Selected projects',
  contact: 'Contact',
}
