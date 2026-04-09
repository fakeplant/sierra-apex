import { Outlet, createRootRoute, useLocation } from '@tanstack/react-router'
import { MarketingShell } from '../components/layout/MarketingShell'
import { SiteFooter } from '../components/marketing/SiteFooter'
import { SiteMeta } from '../components/SiteMeta'

export const Route = createRootRoute({
  component: RootComponent,
})

function RootComponent() {
  const { pathname } = useLocation()

  return (
    <MarketingShell>
      <SiteMeta />
      <Outlet />
      <SiteFooter hideCta={pathname === '/contact'} />
    </MarketingShell>
  )
}
