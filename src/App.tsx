import { useEffect, useState } from 'react'
import Home from '@screens/Home'
import Projects from '@screens/Projects'
import Experience from '@screens/Experience'
import { PROJECTS_ROUTE, EXPERIENCE_ROUTE } from '@data/navigation'

const pages: Record<string, () => JSX.Element> = {
  [PROJECTS_ROUTE]: Projects,
  [EXPERIENCE_ROUTE]: Experience,
}

export default function App() {
  const [hash, setHash] = useState(window.location.hash)

  useEffect(() => {
    const onHash = () => setHash(window.location.hash)
    window.addEventListener('hashchange', onHash)
    return () => window.removeEventListener('hashchange', onHash)
  }, [])

  const Page = pages[hash]

  // After switching pages, jump to the requested section (or the top).
  useEffect(() => {
    const id = !Page && hash.length > 1 ? hash.slice(1) : null
    const el = id ? document.getElementById(id) : null
    if (el) el.scrollIntoView()
    else window.scrollTo(0, 0)
  }, [hash, Page])

  return Page ? <Page /> : <Home />
}
