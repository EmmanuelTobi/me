import profileImage from '../public/profile-img-look.png'

export type Stat = { value: string; label: string }
export type Service = { title: string; body: string }

export const profile = {
  name: 'Emmanuel Afolabi',
  /** Nickname shown in smaller text after the name. Set to '' to hide. */
  aka: 'Cosmic',
  brand: 'Emmanuel',
  image: profileImage,
  imageAlt: 'Portrait of Emmanuel Afolabi',
  headline: 'Mobile and backend developer.',
  intro:
    'Innovative and passionate mobile developer with 5+ years of experience building mobile products and 2+ years crafting backend services and APIs. Complex problem-solver with an analytical, driven mindset.',
  about: [
    'I collaborate with founders and teams to build working products that people love, and I stay close to users and delivery pipelines to ensure quality. I’m dedicated to hitting demanding development objectives on tight schedules while producing clean, maintainable code.',
    'I’m skilled across Android, iOS, web front-end, backend, CI/CD and server management, so I’m comfortable shipping features end to end — from the first sketch to monitoring in production.',
  ],
  cta: {
    primary: { label: 'Get in touch', href: '/contact' },
    secondary: { label: 'See projects', href: '/projects' },
  },
}

export const stats: Stat[] = [
  { value: '5+', label: 'years building mobile products' },
  { value: '7+', label: 'startups and product teams' },
  { value: '50+', label: 'production releases shipped' },
  { value: '500k+', label: 'users on shipped features' },
]

export const services: Service[] = [
  {
    title: 'Mobile',
    body: 'Android and cross-platform apps in Kotlin, Compose Multiplatform and Flutter, from first prototype to store release.',
  },
  {
    title: 'Backend & APIs',
    body: 'Services, data models and APIs designed to be reliable, documented and easy to build on.',
  },
  {
    title: 'Web front-end',
    body: 'Fast, accessible interfaces with smooth interactions and a clean component system.',
  },
  {
    title: 'Delivery',
    body: 'CI/CD pipelines, server management and release practices that keep shipping predictable.',
  },
]
