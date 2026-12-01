import { profile } from '@data/profile'
import { navLinks } from '@data/navigation'
import { Link } from '@components/router'

export default function Header() {
  return (
    <div className="flex items-center justify-between gap-4 w-full max-w-4xl mx-auto px-6 py-4">
      <Link href="/" className="text-white font-semibold tracking-wide">{profile.brand}</Link>
      <nav className="flex flex-wrap items-center justify-end gap-x-5 gap-y-1 text-white/80 text-sm">
        {navLinks.map((l) => (
          <Link key={l.href} href={l.href} className="hover:text-white hover:underline underline-offset-8 decoration-2">
            {l.label}
          </Link>
        ))}
      </nav>
    </div>
  )
}
