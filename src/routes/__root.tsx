import { Outlet, createRootRoute } from '@tanstack/react-router'
import { MarketingShell } from '../components/layout/MarketingShell'

export const Route = createRootRoute({
  component: RootComponent,
})

function RootComponent() {
  return (
    <MarketingShell>
      <Outlet />
    </MarketingShell>
  )
}
