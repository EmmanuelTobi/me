import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { FiMenu, FiX } from 'react-icons/fi'
import { profile } from '@data/profile'
import { navLinks } from '@data/navigation'
import { Link } from '@components/router'

export default function Header() {
  const [open, setOpen] = useState(false)

  // Close the mobile menu with Escape, or when the screen grows to desktop width.
  useEffect(() => {
    if (!open) return
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false)
    const desktop = window.matchMedia('(min-width: 768px)')
    const onResize = () => desktop.matches && setOpen(false)
    window.addEventListener('keydown', onKey)
    desktop.addEventListener('change', onResize)
    return () => {
      window.removeEventListener('keydown', onKey)
      desktop.removeEventListener('change', onResize)
    }
  }, [open])

  return (
    <div className="relative">
      <div className="flex items-center justify-between gap-4 w-full max-w-4xl mx-auto px-6 py-4">
        <Link href="/" className="text-white font-semibold tracking-wide" onClick={() => setOpen(false)}>
          {profile.brand}
        </Link>

        {/* Desktop */}
        <nav className="hidden md:flex items-center gap-x-5 text-white/80 text-sm">
          {navLinks.map((l) => (
            <Link key={l.href} href={l.href} className="hover:text-white hover:underline underline-offset-8 decoration-2">
              {l.label}
            </Link>
          ))}
        </nav>

        {/* Mobile toggle */}
        <button
          type="button"
          onClick={() => setOpen((o) => !o)}
          aria-label={open ? 'Close menu' : 'Open menu'}
          aria-expanded={open}
          aria-controls="mobile-menu"
          className="md:hidden -mr-2 p-2 text-white/90 hover:text-white"
        >
          {open ? <FiX size={22} /> : <FiMenu size={22} />}
        </button>
      </div>

      {/* Mobile menu */}
      <AnimatePresence>
        {open ? (
          <motion.nav
            id="mobile-menu"
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.2 }}
            className="md:hidden absolute inset-x-0 top-full border-y border-white/10 bg-indigo-950/95 backdrop-blur-md"
          >
            <ul className="px-6 py-2">
              {navLinks.map((l) => (
                <li key={l.href} className="border-b border-white/10 last:border-none">
                  <Link
                    href={l.href}
                    onClick={() => setOpen(false)}
                    className="block py-3 text-white/85 hover:text-white"
                  >
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </motion.nav>
        ) : null}
      </AnimatePresence>
    </div>
  )
}
