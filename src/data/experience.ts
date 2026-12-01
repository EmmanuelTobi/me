export type ExperienceItemData = {
  id: string
  role: string
  company: string
  companyUrl?: string
  location?: string
  /** e.g. 'Full-time', 'Contract', 'Remote' */
  type?: string
  /** Free text, e.g. 'Jan 2023' */
  start: string
  /** Leave out for a current role; shows as 'Present'. */
  end?: string
  summary: string
  highlights?: string[]
  tools?: string[]
}

export const experiencePage = {
  title: 'Experience',
  intro: 'Where I’ve worked and what I’ve built along the way.',
  /** The first N entries below are shown on the front page, so keep the list newest first. */
  homeLimit: 3,
  viewAll: 'View full experience',
  back: 'Back home',
  linkedinLabel: 'Full profile on LinkedIn',
  linkedinUrl: 'https://www.linkedin.com/in/emmanuel-afolabi-5b4119125/',
  present: 'Present',
}

// Newest first — the first `homeLimit` entries appear on the front page.
export const experience: ExperienceItemData[] = [
  {
    id: 'cyberpay',
    role: 'Software Engineer (Mobile)',
    company: 'CyberPay Limited',
    location: 'Lagos State, Nigeria',
    type: 'Full-time',
    start: 'Jul 2025',
    summary: 'Revamping, building and managing the cross-platform mobile application.',
    tools: ['Flutter', 'Cross-platform development'],
  },
  {
    id: 'lucred',
    role: 'Product Owner / Developer',
    company: 'Lucred',
    location: 'Lagos State, Nigeria · Remote',
    type: 'Full-time',
    start: 'Oct 2023',
    summary: 'Overseeing the lifecycle of Lucred’s digital products, cloud and backend services.',
  },
  {
    id: 'ajocard',
    role: 'Software Engineer (Android Mobile)',
    company: 'AjoCard',
    type: 'Contract',
    start: 'Aug 2024',
    end: 'May 2025',
    summary: 'Improved and revamped the Android app and built a POS application for merchants.',
    highlights: [
      'Improved and revamped the existing Kotlin Android application to meet Google’s latest policy requirements and the company’s needs.',
      'Built a POS application for faster, smoother merchant payments.',
    ],
    tools: ['Kotlin', 'Mobile applications'],
  },
  {
    id: 'busha',
    role: 'Software Engineer (Mobile)',
    company: 'Busha',
    location: 'Lagos State, Nigeria',
    type: 'Full-time',
    start: 'Jan 2021',
    end: 'May 2024',
    summary: 'Built new features and fixed bugs in the Busha mobile application to give users the best experience.',
    highlights: [
      'Implemented new features and fixed existing bugs across the mobile app.',
      'Wrote unit tests around core functionality before new releases were published to the app stores.',
    ],
    tools: ['Flutter', 'Android development'],
  },
  {
    id: 'heyfood',
    role: 'Software Engineer (Mobile)',
    company: 'Heyfood',
    location: 'Ibadan, Oyo State, Nigeria · Remote',
    type: 'Contract',
    start: 'Sep 2022',
    end: 'Dec 2022',
    summary: 'Helped revamp the food ordering application, getting it ready for mass usage.',
    highlights: [
      'Fixed bugs, added new features, and introduced better implementation approaches into the app.',
    ],
    tools: ['Flutter', 'Software development'],
  },
  {
    id: 'fcmb',
    role: 'Mobile Developer Consultant',
    company: 'First City Monument Bank Limited',
    location: 'Lagos State, Nigeria',
    type: 'Contract',
    start: 'May 2021',
    end: 'Jul 2021',
    summary: 'Fixed bugs and implemented new user interfaces in product apps under development by the FCMB team.',
    tools: ['Flutter', 'Android development'],
  },
  {
    id: 'acm-futa',
    role: 'Vice Chair',
    company: 'ACM (Association for Computing Machinery), FUTA Chapter',
    location: 'Nigeria',
    start: 'Feb 2018',
    end: 'Feb 2019',
    summary: 'Helped oversee the chapter’s tech and computing activities and organised workshop sessions for students in the community.',
    tools: ['Arduino', 'Mentoring'],
  },
]

export const featuredExperience = experience.slice(0, experiencePage.homeLimit)
