import { Outlet, createRootRoute } from '@tanstack/react-router'
import { MarketingShell } from '../components/layout/MarketingShell'
import { SiteFooter } from '../components/marketing/SiteFooter'

export const Route = createRootRoute({
  component: RootComponent,
})

function RootComponent() {
  return (
    <MarketingShell>
      <Outlet />
      <SiteFooter />
    </MarketingShell>
  )
}
