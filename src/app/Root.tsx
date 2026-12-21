import { useEffect, useRef } from 'react'
import { Outlet, useLocation } from 'react-router'
import { ConsentBanner } from '../components/ConsentBanner'

/** Wraps every page, including full-screen lessons, so the consent banner can show anywhere. */
export function Root() {
  useFocusOnNavigation()
  return (
    <>
      <Outlet />
      <ConsentBanner />
    </>
  )
}

/**
 * After moving to another page, focus goes to its main heading, so screen readers announce
 * the new page instead of staying on a link that no longer exists. Not on the first load:
 * then the browser starts at the top as usual.
 */
function useFocusOnNavigation() {
  const { pathname } = useLocation()
  const first = useRef(true)
  useEffect(() => {
    if (first.current) {
      first.current = false
      return
    }
    const heading = document.querySelector<HTMLElement>('main h1')
    if (!heading) return
    if (!heading.hasAttribute('tabindex')) heading.setAttribute('tabindex', '-1')
    heading.focus({ preventScroll: true })
  }, [pathname])
}
