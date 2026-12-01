import { FiGithub, FiLinkedin, FiMail } from 'react-icons/fi'
import type { IconType } from 'react-icons'
import { socials, type SocialType } from '@data/contact'

const icons: Record<SocialType, IconType> = {
  email: FiMail,
  github: FiGithub,
  linkedin: FiLinkedin,
}

type Props = {
  /** 'inline' = icon + name as text links (top section); 'buttons' = bordered buttons (contact section). */
  variant?: 'inline' | 'buttons'
}

export default function SocialLinks({ variant = 'inline' }: Props) {
  const buttons = variant === 'buttons'
  return (
    <ul className={`flex flex-wrap items-center ${buttons ? 'gap-3' : 'gap-x-5 gap-y-2'}`}>
      {socials.map((s) => {
        const Icon = icons[s.type]
        const external = s.href.startsWith('http')
        return (
          <li key={s.type}>
            <a
              href={s.href}
              {...(external ? { target: '_blank', rel: 'noreferrer' } : {})}
              className={
                buttons
                  ? 'inline-flex items-center gap-2 border border-white/20 bg-black/20 px-4 py-2 text-white/80 hover:text-white hover:bg-white/10'
                  : 'inline-flex items-center gap-2 text-sm text-white/70 hover:text-white hover:underline underline-offset-4'
              }
            >
              <Icon size={buttons ? 20 : 16} />
              {s.label}
            </a>
          </li>
        )
      })}
    </ul>
  )
}
