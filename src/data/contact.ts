export type SocialType = 'email' | 'github' | 'linkedin' | 'twitter'
export type Social = { type: SocialType; label: string; href: string }

export const contact = {
  heading: 'Let’s work together',
  blurb: 'Exploring an idea or looking to scale? Reach out on any of these and I’ll reply as soon as I can.',
  email: 'hello@example.com',
}

export const socials: Social[] = [
  { type: 'email', label: 'Email', href: `mailto:${contact.email}` },
  { type: 'github', label: 'GitHub', href: 'https://github.com/EmmanuelTobi' },
  { type: 'linkedin', label: 'LinkedIn', href: 'https://www.linkedin.com/in/emmanuel-afolabi-5b4119125/' },
  { type: 'twitter', label: 'Twitter', href: 'https://twitter.com/yourhandle' },
]
