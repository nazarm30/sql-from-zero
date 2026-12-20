import { Outlet } from 'react-router'
import { ConsentBanner } from '../components/ConsentBanner'

/** Wraps every page, including full-screen lessons, so the consent banner can show anywhere. */
export function Root() {
  return (
    <>
      <Outlet />
      <ConsentBanner />
    </>
  )
}
