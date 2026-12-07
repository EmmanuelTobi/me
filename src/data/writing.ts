export type Post = {
  /** Used in the address: /writing/<slug> */
  slug: string
  title: string
  /** ISO date, e.g. '2026-12-07' */
  date: string
  summary: string
  tags?: string[]
  /**
   * The post itself, one string per paragraph. A paragraph starting with '## ' becomes a subheading.
   * Leave out and set `link` instead to point to a post published elsewhere (Medium, dev.to, …).
   */
  body?: string[]
  link?: string
}

export const writingPage = {
  title: 'Writing',
  intro: 'Notes on building mobile apps, backend services and shipping products.',
  /** How many of the newest posts appear on the front page. */
  homeLimit: 3,
  viewAll: 'All writing',
  back: 'Back home',
  backToWriting: 'All writing',
  empty: 'Nothing published yet — the first posts are on their way.',
  notFound: 'That post doesn’t exist (yet).',
}

// Add posts here. Order doesn't matter: they are sorted newest first.
//
// Example:
// {
//   slug: 'shipping-flutter-apps',
//   title: 'Shipping Flutter apps without the stress',
//   date: '2026-12-07',
//   summary: 'What I’ve learned releasing to both stores every two weeks.',
//   tags: ['Flutter', 'Release'],
//   body: ['First paragraph…', '## A subheading', 'Another paragraph…'],
// },
export const posts: Post[] = []

export const sortedPosts = [...posts].sort((a, b) => b.date.localeCompare(a.date))
export const latestPosts = sortedPosts.slice(0, writingPage.homeLimit)

export const formatPostDate = (iso: string) =>
  new Date(`${iso}T00:00:00`).toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' })
