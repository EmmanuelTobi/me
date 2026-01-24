export default function Header() {
  return (
    <div className="flex items-center justify-between w-full px-6 py-4">
      <a href="#" className="text-white font-semibold tracking-wide">COSMICAL</a>
      <nav className="flex items-center gap-6 text-white/80">
        <a href="#projects" className="hover:text-white hover:underline underline-offset-8 decoration-2">Projects</a>
        <a href="#events" className="hover:text-white hover:underline underline-offset-8 decoration-2">Events</a>
        <a href="#contact" className="hover:text-white hover:underline underline-offset-8 decoration-2">Contact</a>
      </nav>
    </div>
  )
}
