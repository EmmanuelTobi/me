export type ProjectItemData = {
  id: string
  title: string
  image: string
  description: string
  tools: string[]
  link?: string
}

export const projects: ProjectItemData[] = [
  {
    id: 'portfolio',
    title: 'Personal Portfolio',
    image: 'https://images.unsplash.com/photo-1515378791036-0648a3ef77b2?w=1200&q=80&auto=format&fit=crop',
    description: 'Responsive portfolio showcasing selected work, case studies, and contact with smooth micro-interactions.',
    tools: [
      'React + Vite + Tailwind',
    ],
    link: 'https://example.com/portfolio'
  },
  {
    id: 'ui-lib',
    title: 'UI Components Library',
    image: 'https://images.unsplash.com/photo-1545239351-1141bd82e8a6?w=1200&q=80&auto=format&fit=crop',
    description: 'Reusable component kit with tokens, utilities, and patterns for rapid prototyping.',
    tools: [
      'Typescript',
      'Tailwind',
      'Docs'
    ],
    link: 'https://example.com/ui-library'
  },
  {
    id: 'starter',
    title: 'Open Source Starter',
    image: 'https://images.unsplash.com/photo-1515879218367-8466d910aaa4?w=1200&q=80&auto=format&fit=crop',
    description: 'Modern project starter with sensible defaults and DX-first tooling.',
    tools: [
      'Github',
      'Typescript',
      'VS Code'
    ],
    link: 'https://example.com/starter'
  }
]