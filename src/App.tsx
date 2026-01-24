import { useEffect, useState } from 'react'
import Home from '@screens/Home'
import Projects from '@screens/Projects'
import Contact from '@screens/Contact'
import Events from '@screens/Events'

export default function App() {
  const [hash, setHash] = useState<string>(window.location.hash)
  useEffect(() => {
    const onHash = () => setHash(window.location.hash)
    window.addEventListener('hashchange', onHash)
    return () => window.removeEventListener('hashchange', onHash)
  }, [])
  if (hash === '#projects') return <Projects />
  if (hash === '#events') return <Events />
  if (hash === '#contact') return <Contact />
  return <Home />
}
