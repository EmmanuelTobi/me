import { useEffect } from 'react'
import Home from '@screens/Home'
import Projects from '@screens/Projects'
import Experience from '@screens/Experience'
import { usePath } from '@components/router'
import { PROJECTS_ROUTE, EXPERIENCE_ROUTE, sectionRoutes } from '@data/navigation'

const pages: Record<string, () => JSX.Element> = {
  [PROJECTS_ROUTE]: Projects,
  [EXPERIENCE_ROUTE]: Experience,
}

export default function App() {
  const { path, tick } = usePath()
  const route = path.replace(/\/+$/, '') || '/'
  const Page = pages[route]

  // After navigating, scroll to the requested front-page section, or to the top.
  useEffect(() => {
    const id = sectionRoutes[route]
    const el = id ? document.getElementById(id) : null
    if (el) el.scrollIntoView({ behavior: 'smooth' })
    else window.scrollTo(0, 0)
  }, [route, tick])

  return Page ? <Page /> : <Home />
}
