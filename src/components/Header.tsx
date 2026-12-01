import { profile } from '@data/profile'
import { navLinks } from '@data/navigation'

export default function Header() {
  return (
    <div className="flex items-center justify-between gap-4 w-full max-w-4xl mx-auto px-6 py-4">
      <a href="#top" className="text-white font-semibold tracking-wide">{profile.brand}</a>
      <nav className="flex flex-wrap items-center justify-end gap-x-5 gap-y-1 text-white/80 text-sm">
        {navLinks.map((l) => (
          <a key={l.href} href={l.href} className="hover:text-white hover:underline underline-offset-8 decoration-2">
            {l.label}
          </a>
        ))}
      </nav>
    </div>
  )
}
