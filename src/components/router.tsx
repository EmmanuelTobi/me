import { useEffect, useState, type AnchorHTMLAttributes, type MouseEvent } from 'react'

const NAVIGATE_EVENT = 'app:navigate'

/** Change the URL without reloading the page. */
export function navigate(path: string) {
  if (path === window.location.pathname) {
    window.dispatchEvent(new Event(NAVIGATE_EVENT)) // same path: still re-scroll
    return
  }
  window.history.pushState(null, '', path)
  window.dispatchEvent(new Event(NAVIGATE_EVENT))
}

/** Current pathname, updated on navigate() and browser back/forward. */
export function usePath() {
  const [path, setPath] = useState(window.location.pathname)
  const [tick, setTick] = useState(0)
  useEffect(() => {
    const update = () => {
      setPath(window.location.pathname)
      setTick((t) => t + 1)
    }
    window.addEventListener('popstate', update)
    window.addEventListener(NAVIGATE_EVENT, update)
    return () => {
      window.removeEventListener('popstate', update)
      window.removeEventListener(NAVIGATE_EVENT, update)
    }
  }, [])
  return { path, tick }
}

/** <a> that navigates in-app for internal paths ("/…") and behaves normally otherwise. */
export function Link({ href = '/', onClick, ...rest }: AnchorHTMLAttributes<HTMLAnchorElement>) {
  const internal = href.startsWith('/')
  function handleClick(e: MouseEvent<HTMLAnchorElement>) {
    onClick?.(e)
    if (!internal || e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return
    e.preventDefault()
    navigate(href)
  }
  return <a href={href} onClick={handleClick} {...rest} />
}
