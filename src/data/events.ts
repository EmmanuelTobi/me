export type TechEvent = {
  id: string
  name: string
  date: string
  place: string
  image: string
  link?: string
}

export const events: TechEvent[] = [
  {
    id: 'jsconf',
    name: 'JSConf EU',
    date: '2026-06-12',
    place: 'Berlin, Germany',
    image:
      'https://images.unsplash.com/photo-1512428559087-560fa5ceab42?w=1200&q=80&auto=format&fit=crop',
    link: 'https://jsconf.com/',
  },
  {
    id: 'react-summit',
    name: 'React Summit',
    date: '2026-07-20',
    place: 'Amsterdam, Netherlands',
    image:
      'https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=1200&q=80&auto=format&fit=crop',
    link: 'https://reactsummit.com/',
  },
  {
    id: 'web-exp',
    name: 'Web Experience Forum',
    date: '2026-09-05',
    place: 'Vienna, Austria',
    image:
      'https://images.unsplash.com/photo-1485219236423-3e0f51b6f231?w=1200&q=80&auto=format&fit=crop',
    link: 'https://example.com/webexp',
  },
]
