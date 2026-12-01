import { FiGithub, FiLinkedin, FiTwitter, FiMail } from 'react-icons/fi'
import type { IconType } from 'react-icons'
import { socials, type SocialType } from '@data/contact'

const icons: Record<SocialType, IconType> = {
  email: FiMail,
  github: FiGithub,
  linkedin: FiLinkedin,
  twitter: FiTwitter,
}

type Props = {
  /** Show the label next to each icon. */
  withLabels?: boolean
}

export default function SocialLinks({ withLabels = false }: Props) {
  return (
    <ul className={`flex flex-wrap items-center ${withLabels ? 'gap-3' : 'gap-4'}`}>
      {socials.map((s) => {
        const Icon = icons[s.type]
        const external = s.href.startsWith('http')
        return (
          <li key={s.type}>
            <a
              href={s.href}
              {...(external ? { target: '_blank', rel: 'noreferrer' } : {})}
              aria-label={withLabels ? undefined : s.label}
              className={
                withLabels
                  ? 'inline-flex items-center gap-2 border border-white/20 bg-black/20 px-4 py-2 text-white/80 hover:text-white hover:bg-white/10'
                  : 'text-white/70 hover:text-white'
              }
            >
              <Icon size={20} />
              {withLabels ? s.label : null}
            </a>
          </li>
        )
      })}
    </ul>
  )
}
